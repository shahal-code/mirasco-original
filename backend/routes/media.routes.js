import express from 'express';
import multer from 'multer';
import { v2 as cloudinary } from 'cloudinary';
import { protectRoute } from '../middleware/auth.middleware.js';
import streamifier from 'streamifier';
import dotenv from 'dotenv';

dotenv.config();

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const router = express.Router();
const upload = multer({ storage: multer.memoryStorage() });

router.post('/upload', protectRoute, (req, res) => {
  upload.single('file')(req, res, function (err) {
    if (err) {
      console.error('MULTA ERR:', err);
      return res.status(500).json({ message: 'Multer error' });
    }
    
    try {
      if (!req.file) {
        console.log("No req.file found!");
        return res.status(400).json({ message: 'No file uploaded' });
      }
      
      const isVideo = req.file.mimetype && req.file.mimetype.includes('video');
      console.log("Uploading file of type:", req.file.mimetype);

      let stream = cloudinary.uploader.upload_stream(
        {
          folder: 'mirasco-events',
          resource_type: isVideo ? 'video' : 'image',
        },
        (error, result) => {
          if (error) {
            console.error('CLOUDINARY ERR:', error);
            return res.status(500).json({ message: 'Error uploading to Cloudinary' });
          }
          console.log("CLOUDINARY SUCCESS:", result.secure_url);
          res.status(200).json({
            url: result.secure_url,
            public_id: result.public_id,
            resource_type: result.resource_type,
          });
        }
      );

      streamifier.createReadStream(req.file.buffer).pipe(stream);

    } catch (error) {
      console.error('INLINE ERR:', error);
      return res.status(500).json({ message: 'Server error parsing file' });
    }
  });
});

export default router;
