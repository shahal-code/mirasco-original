import Admin from '../models/Admin.model.js';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: '30d',
  });
};

export const loginAdmin = async (req, res) => {
  try {
    const { email, password } = req.body;
    console.log(`Login attempt for email: ${email}`);

    // Check if admin exists
    const admin = await Admin.findOne({ email });

    if (!admin) {
      console.log(`Login failed: No admin found with email ${email}`);
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    const isMatch = await admin.matchPassword(password);
    if (isMatch) {
      console.log(`Login successful for: ${email}`);
      res.json({
        _id: admin._id,
        email: admin.email,
        token: generateToken(admin._id),
      });
    } else {
      console.log(`Login failed: Incorrect password for ${email}`);
      res.status(401).json({ message: 'Invalid email or password' });
    }
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Optional: script to create the first admin since there is no signup page.
// In production, you would run this once or use a secure CLI tool.
export const createInitialAdmin = async (req, res) => {
  try {
    const adminExists = await Admin.countDocuments();
    if (adminExists > 0) {
      return res.status(400).json({ message: 'Admin already exists' });
    }

    const { email, password } = req.body;
    
    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password required' });
    }

    const admin = await Admin.create({
      email,
      password
    });

    res.status(201).json({
      _id: admin._id,
      email: admin.email,
      message: 'Initial admin created successfully. Please delete this route in production.'
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};
// Update Admin Profile (Email & Password)
export const updateAdminProfile = async (req, res) => {
  try {
    const { currentPassword, newEmail, newPassword } = req.body;
    const admin = await Admin.findById(req.admin._id);

    if (!admin) {
      return res.status(404).json({ message: 'Admin not found' });
    }

    // Verify current password
    const isMatch = await admin.matchPassword(currentPassword);
    if (!isMatch) {
      return res.status(401).json({ message: 'Current password incorrect' });
    }

    // Update fields
    if (newEmail) admin.email = newEmail;
    if (newPassword) admin.password = newPassword;

    await admin.save();

    res.json({
      message: 'Profile updated successfully',
      email: admin.email
    });

  } catch (error) {
    console.error('Update profile error:', error);
    res.status(500).json({ message: 'Server error during profile update' });
  }
};
