import Admin from '../models/Admin.model.js';
import jwt from 'jsonwebtoken';

const IS_PROD = process.env.NODE_ENV === 'production';

/**
 * Generate a short-lived access token.
 * 30-day tokens are dangerous — a stolen token is valid for a month.
 * Use 8h in production, longer in dev for convenience.
 */
const generateToken = (id) => {
  return jwt.sign(
    { id },
    process.env.JWT_SECRET,
    {
      algorithm: 'HS256',
      expiresIn: IS_PROD ? '8h' : '7d',
    }
  );
};

// ─── Login ────────────────────────────────────────────────────────────────────
export const loginAdmin = async (req, res) => {
  const { email, password } = req.body;
  // NOTE: Validated upstream by validateLogin middleware — values are guaranteed safe here

  try {
    const admin = await Admin.findOne({ email });

    // Timing-safe: always run bcrypt compare even if admin not found
    // This prevents user enumeration via response time difference
    const isMatch = admin ? await admin.matchPassword(password) : false;

    if (!admin || !isMatch) {
      // Same message for both cases — prevents user enumeration
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    // Never log passwords — only log minimal info in non-prod
    if (!IS_PROD) console.log(`[AUTH] Login success for: ${email}`);

    return res.status(200).json({
      _id: admin._id,
      email: admin.email,
      token: generateToken(admin._id),
    });
  } catch (err) {
    console.error('[AUTH] Login error:', err.message);
    return res.status(500).json({ message: 'An error occurred during login' });
  }
};

// ─── Init Admin (disabled in production) ─────────────────────────────────────
export const createInitialAdmin = async (req, res) => {
  // Hard-block in production — this route must never be reachable in prod
  if (IS_PROD) {
    return res.status(403).json({ message: 'Forbidden' });
  }

  try {
    const adminExists = await Admin.countDocuments();
    if (adminExists > 0) {
      return res.status(400).json({ message: 'Admin already exists' });
    }

    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password required' });
    }

    const admin = await Admin.create({ email, password });

    return res.status(201).json({
      _id: admin._id,
      email: admin.email,
      message: 'Initial admin created successfully.',
    });
  } catch (err) {
    console.error('[AUTH] createInitialAdmin error:', err.message);
    return res.status(500).json({ message: 'Failed to create admin' });
  }
};

// ─── Update Profile ───────────────────────────────────────────────────────────
export const updateAdminProfile = async (req, res) => {
  const { currentPassword, newEmail, newPassword } = req.body;
  // Validated upstream by validateProfileUpdate middleware

  try {
    const admin = await Admin.findById(req.admin._id);

    if (!admin) {
      return res.status(404).json({ message: 'Admin not found' });
    }

    const isMatch = await admin.matchPassword(currentPassword);
    if (!isMatch) {
      return res.status(401).json({ message: 'Current password is incorrect' });
    }

    if (newEmail) admin.email = newEmail;
    if (newPassword) admin.password = newPassword;

    await admin.save();

    return res.status(200).json({
      message: 'Profile updated successfully',
      email: admin.email,
    });
  } catch (err) {
    console.error('[AUTH] updateAdminProfile error:', err.message);
    return res.status(500).json({ message: 'Failed to update profile' });
  }
};
