import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import compression from 'compression';
import mongoSanitize from 'express-mongo-sanitize';
import hpp from 'hpp';
import sanitizeHtml from 'sanitize-html';

import { validateEnv } from './utils/validateEnv.js';

// ─── Load & validate env BEFORE anything else ─────────────────────────────────
dotenv.config();
validateEnv();

const app = express();
const PORT = process.env.PORT || 5000;
const IS_PROD = process.env.NODE_ENV === 'production';

// ─── 1. Trust proxy (needed on Railway/Vercel/any reverse proxy) ──────────────
app.set('trust proxy', 1);

// ─── 2. CORS — whitelist only, env-aware ──────────────────────────────────────
const PROD_ORIGINS = [
  'https://mirasco.in',
  'https://www.mirasco.in',
  'https://adminpanel.mirasco.in',
  'https://mirasco-original.vercel.app',
];
const DEV_ORIGINS = [
  ...PROD_ORIGINS,
  'http://localhost:8080',
  'http://localhost:5173',
];
const allowedOrigins = IS_PROD ? PROD_ORIGINS : DEV_ORIGINS;

app.use(cors({
  origin: (origin, callback) => {
    // Allow requests with no origin (like mobile apps, curl, or Render health checks)
    if (!origin) return callback(null, true);
    if (allowedOrigins.includes(origin)) return callback(null, true);
    return callback(new Error(`CORS policy: origin '${origin}' not allowed`));
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  maxAge: 600, // Preflight cache: 10 min
}));

// ─── 3. Helmet — all security headers enabled ─────────────────────────────────
const cspDirectives = {
  defaultSrc:     ["'self'"],
  scriptSrc:      ["'self'", "https://www.instagram.com"],
  styleSrc:       ["'self'", "'unsafe-inline'"],
  imgSrc:         ["'self'", 'data:', 'https://res.cloudinary.com', 'https://www.mirasco.in'],
  mediaSrc:       ["'self'", 'https://res.cloudinary.com'],
  connectSrc:     ["'self'", 'https://api.mirasco.in'],
  fontSrc:        ["'self'", 'https://fonts.gstatic.com'],
  frameSrc:       ["'self'", "https://www.instagram.com"],
  objectSrc:      ["'none'"],
  baseUri:        ["'self'"],
  formAction:     ["'self'"],
};

if (IS_PROD) {
  cspDirectives.upgradeInsecureRequests = [];
}

app.use(helmet({
  contentSecurityPolicy: {
    directives: cspDirectives,
  },
  crossOriginEmbedderPolicy: false,        // Required for Cloudinary media
  crossOriginResourcePolicy: { policy: 'cross-origin' },
  hsts: {
    maxAge: 31536000,                       // 1 year
    includeSubDomains: true,
    preload: true,
  },
  referrerPolicy: { policy: 'strict-origin-when-cross-origin' },
  permittedCrossDomainPolicies: { permittedPolicies: 'none' },
  noSniff: true,
  xssFilter: true,
  frameguard: { action: 'deny' },
  hidePoweredBy: true,
}));

// ─── 4. Compression ───────────────────────────────────────────────────────────
app.use(compression());

// ─── 5. Global rate limiter — all /api/ routes ────────────────────────────────
const globalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 min
  max: 300,
  standardHeaders: true,
  legacyHeaders: false,
  message: { message: 'Too many requests from this IP. Please try again later.' },
  skip: (req) => !req.path.startsWith('/api'), // only limit API routes
});
app.use(globalLimiter);

// Auth-specific strict limiter
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,                                  // 10 attempts per 15 min
  standardHeaders: true,
  legacyHeaders: false,
  message: { message: 'Too many login attempts. Please try again in 15 minutes.' },
});
app.use('/api/auth/login', loginLimiter);

// Booking submission limiter — prevent form spam
const bookingLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,                // 1 hour
  max: 5,                                   // 5 bookings/IP/hour
  standardHeaders: true,
  legacyHeaders: false,
  message: { message: 'Too many booking requests from this IP. Please try again later.' },
});
app.use('/api/bookings', bookingLimiter);

// ─── 6. Body parsers with size limits ─────────────────────────────────────────
app.use(express.json({ limit: '10kb' }));
app.use(express.urlencoded({ extended: true, limit: '10kb' }));

// ─── 7. NoSQL injection sanitization ─────────────────────────────────────────
// Express 5 makes req.query a read-only getter. We redefine it as a writable property 
// so express-mongo-sanitize can mutate it without throwing a TypeError.
app.use((req, res, next) => {
  if (req.query) {
    Object.defineProperty(req, 'query', {
      value: { ...req.query },
      writable: true,
      configurable: true,
      enumerable: true,
    });
  }
  next();
});

// Strips $ and . from req.body, req.query, req.params
app.use(mongoSanitize({
  allowDots: false,
  replaceWith: '_',
}));

// ─── 8. XSS sanitization — strip HTML from all string fields in body ─────────
app.use((req, res, next) => {
  if (req.body && typeof req.body === 'object') {
    const sanitizeObject = (obj) => {
      for (const key of Object.keys(obj)) {
        if (typeof obj[key] === 'string') {
          obj[key] = sanitizeHtml(obj[key], { allowedTags: [], allowedAttributes: {} });
        } else if (typeof obj[key] === 'object' && obj[key] !== null) {
          sanitizeObject(obj[key]);
        }
      }
    };
    sanitizeObject(req.body);
  }
  next();
});

// ─── 9. HTTP Parameter Pollution protection ───────────────────────────────────
app.use(hpp({
  whitelist: ['status', 'eventType'], // Allow these to have multiple values if needed
}));

// ─── 10. Cache-Control for all API responses ──────────────────────────────────
app.use('/api', (req, res, next) => {
  res.set('Cache-Control', 'no-store, no-cache, must-revalidate, private');
  res.set('Pragma', 'no-cache');
  res.set('Expires', '0');
  next();
});

// ─── 11. Request logger (sanitized — no sensitive data) ──────────────────────
app.use((req, _res, next) => {
  if (!IS_PROD) {
    // Only log in dev — never log auth headers or body in prod
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.path}`);
  }
  next();
});

// ─── 12. MongoDB connection + safe admin seeding ─────────────────────────────
import Admin from './models/Admin.model.js';

const seedAdmin = async () => {
  try {
    const email    = process.env.ADMIN_EMAIL;
    const password = process.env.ADMIN_PASSWORD;

    const adminExists = await Admin.findOne({ email });
    if (!adminExists) {
      // validateEnv() already caught missing/weak values above
      await Admin.create({ email, password });
      console.log(`✅ Admin account (${email}) created/seeded successfully.`);
    }
  } catch (err) {
    console.error('❌ Error seeding admin:', err.message);
  }
};

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI, {
      serverSelectionTimeoutMS: 5000,
    });
    console.log('✅ MongoDB connected');
    await seedAdmin();
  } catch (error) {
    console.error('❌ MongoDB connection error:', error.message);
    process.exit(1);
  }
};

connectDB();

// ─── 13. Routes ───────────────────────────────────────────────────────────────
import authRoutes        from './routes/auth.routes.js';
import eventRoutes       from './routes/event.routes.js';
import bookingRoutes     from './routes/booking.routes.js';
import settingRoutes     from './routes/setting.routes.js';
import mediaRoutes       from './routes/media.routes.js';
import serviceRoutes     from './routes/service.routes.js';
import testimonialRoutes from './routes/testimonial.routes.js';
import siteContentRoutes from './routes/siteContent.routes.js';
import reelRoutes        from './routes/reel.routes.js';
import errorHandler      from './middleware/errorMiddleware.js';

// Health check — no auth, no rate limit
app.get('/health', (_req, res) => res.status(200).json({ status: 'ok' }));

// Root — minimal disclosure
app.get('/', (_req, res) => res.status(200).json({ message: 'API is running' }));

app.use('/api/auth',         authRoutes);
app.use('/api/events',       eventRoutes);
app.use('/api/bookings',     bookingRoutes);
app.use('/api/settings',     settingRoutes);
app.use('/api/media',        mediaRoutes);
app.use('/api/services',     serviceRoutes);
app.use('/api/testimonials', testimonialRoutes);
app.use('/api/content',      siteContentRoutes);
app.use('/api/reels',        reelRoutes);

// ─── 14. 404 handler ─────────────────────────────────────────────────────────
app.use((_req, res) => {
  res.status(404).json({ message: 'Resource not found' });
});

// ─── 15. Global error handler ─────────────────────────────────────────────────
app.use(errorHandler);

// ─── 16. Start server ─────────────────────────────────────────────────────────
app.listen(PORT, '0.0.0.0', () => {
  console.log(`🚀 Server running on port ${PORT} [${IS_PROD ? 'production' : 'development'}]`);
});
