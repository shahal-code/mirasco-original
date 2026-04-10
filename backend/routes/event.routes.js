import express from 'express';
import {
  getEvents,
  getEventById,
  createEvent,
  updateEvent,
  deleteEvent,
  reorderEvents
} from '../controllers/event.controller.js';
import { protectRoute } from '../middleware/auth.middleware.js';

const router = express.Router();

router.route('/')
  .get(getEvents)
  .post(protectRoute, createEvent);

router.route('/reorder')
  .put(protectRoute, reorderEvents);

router.route('/:id')
  .get(getEventById)
  .put(protectRoute, updateEvent)
  .delete(protectRoute, deleteEvent);

export default router;
