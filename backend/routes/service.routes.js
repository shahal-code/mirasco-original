import express from 'express';
import { getServices, createService, updateService, deleteService } from '../controllers/service.controller.js';
import { protectRoute } from '../middleware/auth.middleware.js';

const router = express.Router();

router.route('/')
  .get(getServices)
  .post(protectRoute, createService);

router.route('/:id')
  .put(protectRoute, updateService)
  .delete(protectRoute, deleteService);

export default router;
