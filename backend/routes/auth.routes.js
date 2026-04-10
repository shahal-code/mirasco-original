import express from 'express';
import { loginAdmin, createInitialAdmin } from '../controllers/auth.controller.js';

const router = express.Router();

router.post('/login', loginAdmin);
router.post('/init', createInitialAdmin); // REMOVE OR SECURE THIS IN PRODUCTION

export default router;
