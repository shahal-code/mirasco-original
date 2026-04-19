import express from 'express';
import { loginAdmin, createInitialAdmin, updateAdminProfile } from '../controllers/auth.controller.js';
import { protectRoute } from '../middleware/auth.middleware.js';

const router = express.Router();

router.post('/login', loginAdmin);
router.post('/init', createInitialAdmin); 
router.put('/profile', protectRoute, updateAdminProfile);

export default router;
