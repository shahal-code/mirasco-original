import express from 'express';
import rateLimit from 'express-rate-limit';
import { loginAdmin, createInitialAdmin, updateAdminProfile } from '../controllers/auth.controller.js';
import { protectRoute } from '../middleware/auth.middleware.js';
import { validateLogin, validateProfileUpdate } from '../middleware/validate.middleware.js';

const router = express.Router();

// Extra-strict limiter for profile update (password change)
const profileUpdateLimiter = rateLimit({
  windowMs: 60 * 60 * 1000, // 1 hour
  max: 5,
  message: { message: 'Too many profile update attempts. Try again in 1 hour.' },
  standardHeaders: true,
  legacyHeaders: false,
});

// POST /api/auth/login — rate limited in server.js + validated here
router.post('/login', validateLogin, loginAdmin);

// POST /api/auth/init — dev-only, hard-blocked in production by controller
router.post('/init', createInitialAdmin);

// PUT /api/auth/profile — protected, validated, rate-limited
router.put('/profile', profileUpdateLimiter, protectRoute, validateProfileUpdate, updateAdminProfile);

export default router;
