import express from 'express';
import { getContent, updateContent, getSectionContent } from '../controllers/siteContent.controller.js';
import { protectRoute } from '../middleware/auth.middleware.js';

const router = express.Router();

router.route('/')
  .get(getContent)
  .post(protectRoute, updateContent);

router.route('/:section')
  .get(getSectionContent);

export default router;
