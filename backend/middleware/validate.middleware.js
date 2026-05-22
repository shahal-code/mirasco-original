/**
 * validate.middleware.js
 * Centralized input validation using express-validator.
 * Attach rule sets per route to protect against bad/malicious inputs.
 */

import { body, param, validationResult } from 'express-validator';

/**
 * Runs after a validation chain — returns 422 with errors if any field fails.
 */
export const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(422).json({
      message: 'Validation failed',
      errors: errors.array().map((e) => ({ field: e.path, message: e.msg })),
    });
  }
  next();
};

// ─── Auth Rules ────────────────────────────────────────────────────────────────

export const validateLogin = [
  body('email')
    .isEmail().withMessage('A valid email is required')
    .normalizeEmail()
    .isLength({ max: 254 }).withMessage('Email too long'),

  body('password')
    .isString().withMessage('Password must be a string')
    .notEmpty().withMessage('Password is required')
    .isLength({ min: 4, max: 128 }).withMessage('Password must be between 4 and 128 characters'),

  handleValidationErrors,
];

export const validateProfileUpdate = [
  body('currentPassword')
    .isString().notEmpty().withMessage('Current password is required'),

  body('newEmail')
    .optional()
    .isEmail().withMessage('New email must be a valid email address')
    .normalizeEmail()
    .isLength({ max: 254 }),

  body('newPassword')
    .optional()
    .isLength({ min: 12, max: 128 })
    .withMessage('New password must be at least 12 characters')
    .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])/)
    .withMessage('New password must contain uppercase, lowercase, number, and special character'),

  handleValidationErrors,
];

// ─── Booking Rules ─────────────────────────────────────────────────────────────

export const validateCreateBooking = [
  body('name')
    .isString().withMessage('Name must be a string')
    .trim()
    .isLength({ min: 2, max: 100 }).withMessage('Name must be between 2 and 100 characters')
    .matches(/^[a-zA-Z\s.\-']+$/).withMessage('Name contains invalid characters'),

  body('phone')
    .isString().withMessage('Phone must be a string')
    .trim()
    .matches(/^[+]?[\d\s\-().]{10,20}$/).withMessage('Phone must be a valid number (10–20 digits)'),

  body('eventType')
    .isString().withMessage('Event type must be a string')
    .trim()
    .isIn(['Wedding', 'Corporate', 'Birthday', 'Anniversary', 'Concert', 'Conference', 'Other'])
    .withMessage('Invalid event type'),

  body('date')
    .isISO8601().withMessage('Date must be a valid ISO 8601 date')
    .custom((val) => {
      if (new Date(val) < new Date()) throw new Error('Booking date must be in the future');
      return true;
    }),

  body('message')
    .optional()
    .isString()
    .trim()
    .isLength({ max: 1000 }).withMessage('Message cannot exceed 1000 characters'),

  handleValidationErrors,
];

// ─── Generic Mongo ID param ────────────────────────────────────────────────────

export const validateMongoId = [
  param('id')
    .isMongoId().withMessage('Invalid resource ID format'),
  handleValidationErrors,
];

// ─── Status Update ─────────────────────────────────────────────────────────────

export const validateStatusUpdate = [
  body('status')
    .isIn(['pending', 'contacted', 'completed']).withMessage('Invalid status value'),
  handleValidationErrors,
];
