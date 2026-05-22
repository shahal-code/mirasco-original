import jwt from 'jsonwebtoken';
import Admin from '../models/Admin.model.js';

export const protectRoute = async (req, res, next) => {
  // Ensure we only respond once — track if a response was sent
  let responded = false;
  const sendError = (status, message) => {
    if (!responded) {
      responded = true;
      return res.status(status).json({ message });
    }
  };

  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return sendError(401, 'Not authorized — no token provided');
  }

  const token = authHeader.split(' ')[1];

  if (!token || token.trim() === '') {
    return sendError(401, 'Not authorized — malformed token');
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET, {
      algorithms: ['HS256'],   // Enforce only HS256 — blocks alg:none attacks
    });

    // Guard: decoded payload must have an id field
    if (!decoded || !decoded.id) {
      return sendError(401, 'Not authorized — invalid token payload');
    }

    const admin = await Admin.findById(decoded.id).select('-password');

    // Guard: admin must exist in DB (handles deleted/revoked accounts)
    if (!admin) {
      return sendError(401, 'Not authorized — account not found');
    }

    req.admin = admin;
    next();
  } catch (error) {
    // Never leak internal error details to the client
    if (error.name === 'TokenExpiredError') {
      return sendError(401, 'Not authorized — token has expired');
    }
    if (error.name === 'JsonWebTokenError') {
      return sendError(401, 'Not authorized — token is invalid');
    }
    return sendError(401, 'Not authorized');
  }
};
