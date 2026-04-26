import express from 'express';
import {
  getBookings,
  createBooking,
  updateBookingStatus,
  deleteBooking
} from '../controllers/booking.controller.js';
import { protectRoute } from '../middleware/auth.middleware.js';

const router = express.Router();

router.route('/')
  .get(protectRoute, getBookings)
  .post(createBooking); // Public route for users to submit

router.route('/:id')
  .put(protectRoute, updateBookingStatus)
  .delete(protectRoute, deleteBooking);

export default router;
