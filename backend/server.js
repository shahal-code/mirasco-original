import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import cors from 'cors';
import helmet from 'helmet';
import axios from 'axios';
import rateLimit from 'express-rate-limit';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// 1. CORS Setup (Top priority for cross-domain requests)
app.use(cors({
  origin: [
    'https://mirasco.in',
    'https://www.mirasco.in',
    'https://adminpanel.mirasco.in',
    'https://mirasco-original.onrender.com',
    'https://mirasco-original.vercel.app',
    'http://localhost:8080',
    'http://localhost:5173',
  ],
  credentials: true,
}));

// 2. Security Shields
app.use(helmet({
  contentSecurityPolicy: false, // Disable CSP for now as it can be too strict for cross-domain auth
  crossOriginResourcePolicy: { policy: "cross-origin" }
})); // Sets security headers

// Rate Limiting (Prevents Brute-Force trials on login)
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // Relaxed to 100 attempts to prevent accidental lockouts during testing
  message: { message: 'Too many login attempts, please try again later.' },
  standardHeaders: true,
  legacyHeaders: false,
});
app.use('/api/auth/login', loginLimiter);

// Middleware
app.use((req, res, next) => {
  console.log(`Incoming Request: ${req.method} ${req.url} from Origin: ${req.get('origin')}`);
  next();
});

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Cache-Control Middleware to prevent browser caching of dynamic API data
app.use((req, res, next) => {
  res.set('Cache-Control', 'no-store, no-cache, must-revalidate, private');
  res.set('Pragma', 'no-cache');
  res.set('Expires', '0');
  next();
});
import Admin from './models/Admin.model.js';
import Setting from './models/Setting.model.js';
const seedAdmin = async () => {
  try {
    const adminCount = await Admin.countDocuments();
    if (adminCount === 0) {
      console.log('No admin found, creating default admin...');
      await Admin.create({
        email: process.env.ADMIN_EMAIL || 'admin@mirasco.com',
        password: process.env.ADMIN_PASSWORD || 'admin'
      });
      console.log('Default admin created.');
    }
  } catch (err) {
    console.error('Error seeding admin:', err);
  }
};

const seedSettings = async () => {
  try {
    const settingsCount = await Setting.countDocuments();
    if (settingsCount === 0) {
      console.log('No settings found, initializing default WhatsApp configuration...');
      await Setting.create({
        whatsappNumber: '8848739685',
        whatsappCountryCode: '91',
        whatsappMessageTemplate: 'Hello Mirasco Events, I am interested in your services for my event.'
      });
      console.log('Default settings seeded.');
    }
  } catch (err) {
    console.error('Error seeding settings:', err);
  }
};

const connectDB = async () => {
  try {
    if (!process.env.MONGODB_URI) {
      console.warn("MONGODB_URI is not set in environment variables.");
      return;
    }
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('MongoDB connected');
    await seedAdmin();
    await seedSettings();
  } catch (error) {
    console.error('MongoDB connection error:', error);
    process.exit(1);
  }
};

connectDB();

// Basic route
app.get('/', (req, res) => {
  res.send('Mirasco Event Canvas API is running');
});

// Health check route for UptimeRobot
app.get('/health', (req, res) => {
  res.status(200).send('OK');
});

// Import Routes
import authRoutes from './routes/auth.routes.js';
import eventRoutes from './routes/event.routes.js';
import bookingRoutes from './routes/booking.routes.js';
import settingRoutes from './routes/setting.routes.js';
import mediaRoutes from './routes/media.routes.js';

app.use('/api/auth', authRoutes);
app.use('/api/events', eventRoutes);
app.use('/api/bookings', bookingRoutes);
app.use('/api/settings', settingRoutes);
app.use('/api/media', mediaRoutes);

// Global Error Handler
app.use((err, req, res, next) => {
  console.error("GLOBAL ERROR CATCH:", err);
  res.status(500).json({
    message: err.message || "An unexpected error occurred",
    error: err
  });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  
  // self-pinging to keep Render free tier awake
  const url = `https://mirasco-original.onrender.com/health`;
  setInterval(async () => {
    try {
      await axios.get(url);
      console.log('Self-ping successful: Server is awake');
    } catch (err) {
      console.error('Self-ping failed:', err.message);
    }
  }, 10 * 60 * 1000); // Ping every 10 minutes
});
