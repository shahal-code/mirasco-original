import express from 'express';
import { protectRoute } from '../middleware/auth.middleware.js';
import { uploadMedia } from '../config/cloudinary.js';
import { uploadWithFailover, deleteFromCloudinary } from '../utils/cloudinary.js';

const router = express.Router();

// POST /api/media/upload — admin only, strict file validation
router.post('/upload', protectRoute, (req, res) => {
  // Use the hardened multer instance (type + size validation)
  uploadMedia.single('file')(req, res, async (err) => {
    if (err) {
      // Multer errors (file type, size) — return 400 not 500
      const status = err.code === 'LIMIT_FILE_SIZE' ? 413 : 400;
      return res.status(status).json({ message: err.message || 'File upload error' });
    }

    if (!req.file) {
      return res.status(400).json({ message: 'No file provided' });
    }

    try {
      const result = await uploadWithFailover(req.file);
      return res.status(200).json({
        url: result.url,
        public_id: result.public_id,
        resource_type: result.resource_type,
      });
    } catch (uploadError) {
      console.error('[MEDIA] Cloudinary upload error:', uploadError.message);
      return res.status(500).json({ message: 'Failed to upload file' });
    }
  });
});

// DELETE /api/media/delete — admin only
router.delete('/delete', protectRoute, async (req, res) => {
  const { url } = req.body;

  if (!url || typeof url !== 'string' || url.trim() === '') {
    return res.status(400).json({ message: 'A valid URL is required' });
  }

  // Only allow deleting from known Cloudinary domain — prevents SSRF-style abuse
  if (!url.startsWith('https://res.cloudinary.com/')) {
    return res.status(400).json({ message: 'URL must be a Cloudinary URL' });
  }

  try {
    await deleteFromCloudinary(url);
    return res.status(200).json({ message: 'Media deleted successfully' });
  } catch (error) {
    console.error('[MEDIA] Cloudinary delete error:', error.message);
    return res.status(500).json({ message: 'Failed to delete media' });
  }
});

export default router;
