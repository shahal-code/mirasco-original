import express from 'express';
import { getReels, createReel, updateReel, deleteReel } from '../controllers/reel.controller.js';
import { protectRoute } from '../middleware/auth.middleware.js';

const router = express.Router();

router.route('/')
  .get(getReels)
  .post(protectRoute, createReel);

router.route('/:id')
  .put(protectRoute, updateReel)
  .delete(protectRoute, deleteReel);

export default router;
