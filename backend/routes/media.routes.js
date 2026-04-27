import express from 'express';
import multer from 'multer';
import { protectRoute } from '../middleware/auth.middleware.js';
import { uploadWithFailover, deleteFromCloudinary } from '../utils/cloudinary.js';

const router = express.Router();
const upload = multer({ storage: multer.memoryStorage() });

router.post('/upload', protectRoute, (req, res) => {
  upload.single('file')(req, res, async function (err) {
    if (err) {
      console.error('MULTA ERR:', err);
      return res.status(500).json({ message: 'Multer error' });
    }

    try {
      if (!req.file) {
        return res.status(400).json({ message: 'No file uploaded' });
      }

      console.log("Uploading file of type:", req.file.mimetype);

      const result = await uploadWithFailover(req.file);
      
      console.log("CLOUDINARY SUCCESS:", result.url);
      res.status(200).json({
        url: result.url,
        public_id: result.public_id,
        resource_type: result.resource_type,
      });

    } catch (error) {
      console.error('UPLOAD FAILOVER ERR:', error);
      return res.status(500).json({ message: error.message || 'Error uploading to Cloudinary' });
    }
  });
});

router.delete('/delete', protectRoute, async (req, res) => {
  try {
    const { url } = req.body;
    if (!url) {
      return res.status(400).json({ message: 'URL is required' });
    }

    await deleteFromCloudinary(url);
    res.status(200).json({ message: 'Media deleted successfully' });
  } catch (error) {
    console.error('Delete Media Error:', error);
    res.status(500).json({ message: 'Failed to delete media' });
  }
});

export default router;
