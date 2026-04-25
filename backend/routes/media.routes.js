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

router.delete('/delete', protectRoute, async (req, res) => {
  try {
    const { url } = req.body;
    if (!url) {
      return res.status(400).json({ message: 'URL is required' });
    }

    // Only attempt to delete if it's a Cloudinary URL
    if (url.includes('cloudinary.com')) {
      // Extract public ID from Cloudinary URL
      // Example: https://res.cloudinary.com/demo/video/upload/v1573556754/folder/video.mp4
      // We want: folder/video
      const urlParts = url.split('/');
      const fileNameWithExt = urlParts[urlParts.length - 1];
      const folder = urlParts[urlParts.length - 2];
      const fileName = fileNameWithExt.split('.')[0];
      const publicId = folder !== 'upload' ? `${folder}/${fileName}` : fileName;

      // Determine resource type (usually video for mp4/webm/mov)
      const isVideo = url.match(/\.(mp4|webm|mov|mkv)$/i);
      
      const result = await cloudinary.uploader.destroy(publicId, {
        resource_type: isVideo ? 'video' : 'image'
      });
      
      console.log('CLOUDINARY DELETE RESULT:', result);
    }

    res.status(200).json({ message: 'Media deleted successfully' });
  } catch (error) {
    console.error('Delete Media Error:', error);
    res.status(500).json({ message: 'Failed to delete media' });
  }
});

export default router;
