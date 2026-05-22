import express from 'express';
import {
  getBookings,
  createBooking,
  updateBookingStatus,
  deleteBooking,
} from '../controllers/booking.controller.js';
import { protectRoute } from '../middleware/auth.middleware.js';
import {
  validateCreateBooking,
  validateMongoId,
  validateStatusUpdate,
} from '../middleware/validate.middleware.js';

const router = express.Router();

router.route('/')
  .get(protectRoute, getBookings)
  .post(validateCreateBooking, createBooking); // Public — but fully validated

router.route('/:id')
  .put(protectRoute, validateMongoId, validateStatusUpdate, updateBookingStatus)
  .delete(protectRoute, validateMongoId, deleteBooking);

export default router;
