import express from 'express';
import { getSettings, updateSettings } from '../controllers/setting.controller.js';
import { protectRoute } from '../middleware/auth.middleware.js';

const router = express.Router();

router.route('/')
  .get(getSettings) // public for frontend to use
  .put(protectRoute, updateSettings);

export default router;
