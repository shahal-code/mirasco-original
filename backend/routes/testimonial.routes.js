import express from 'express';
import { getTestimonials, createTestimonial, updateTestimonial, deleteTestimonial } from '../controllers/testimonial.controller.js';
import { protectRoute } from '../middleware/auth.middleware.js';

const router = express.Router();

router.route('/')
  .get(getTestimonials)
  .post(protectRoute, createTestimonial);

router.route('/:id')
  .put(protectRoute, updateTestimonial)
  .delete(protectRoute, deleteTestimonial);

export default router;
