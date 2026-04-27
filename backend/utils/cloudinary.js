import { v2 as cloudinary } from 'cloudinary';
import streamifier from 'streamifier';
import dotenv from 'dotenv';

dotenv.config();

const primaryConfig = {
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
};

const secondaryConfig = {
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME_SECONDARY,
  api_key: process.env.CLOUDINARY_API_KEY_SECONDARY,
  api_secret: process.env.CLOUDINARY_API_SECRET_SECONDARY,
};

/**
 * Uploads a file to Cloudinary with automatic failover to a secondary account
 * if the primary account is full or rate-limited.
 */
export const uploadWithFailover = async (file, folder = 'mirasco-events') => {
  const isVideo = file.mimetype && file.mimetype.includes('video');
  const resourceType = isVideo ? 'video' : 'image';

  try {
    // 1. Try Primary Account
    return await performUpload(file, folder, resourceType, primaryConfig);
  } catch (error) {
    // 2. Check if error is related to limits
    const errorMessage = error.message || '';
    const isLimitError = errorMessage.includes('limit') || 
                        errorMessage.includes('quota') || 
                        errorMessage.includes('Rate limit') ||
                        errorMessage.includes('Account disabled');

    if (isLimitError && secondaryConfig.cloud_name) {
      console.warn('⚠️ Primary Cloudinary account limit reached. Switching to Secondary account...');
      try {
        // 3. Try Secondary Account
        return await performUpload(file, folder, resourceType, secondaryConfig);
      } catch (secondaryError) {
        console.error('❌ Secondary Cloudinary account also failed:', secondaryError);
        throw secondaryError;
      }
    } else {
      // Not a limit error or no secondary config, rethrow
      throw error;
    }
  }
};

const performUpload = (file, folder, resourceType, config) => {
  return new Promise((resolve, reject) => {
    // Configure temporarily for this upload
    cloudinary.config(config);

    const stream = cloudinary.uploader.upload_stream(
      {
        folder,
        resource_type: resourceType,
      },
      (error, result) => {
        if (error) return reject(error);
        resolve({
          url: result.secure_url,
          public_id: result.public_id,
          resource_type: result.resource_type,
          cloud_name: config.cloud_name // Track which cloud it went to for deletion
        });
      }
    );

    streamifier.createReadStream(file.buffer).pipe(stream);
  });
};

/**
 * Deletes media from Cloudinary. 
 * Since we don't know which account it belongs to from just the URL, 
 * we check the URL or try both if necessary.
 */
export const deleteFromCloudinary = async (url) => {
  if (!url.includes('cloudinary.com')) return;

  const urlParts = url.split('/');
  const fileNameWithExt = urlParts[urlParts.length - 1];
  const folder = urlParts[urlParts.length - 2];
  const fileName = fileNameWithExt.split('.')[0];
  const publicId = folder !== 'upload' ? `${folder}/${fileName}` : fileName;
  const isVideo = url.match(/\.(mp4|webm|mov|mkv)$/i);
  const resourceType = isVideo ? 'video' : 'image';

  // Extract cloud name from URL: https://res.cloudinary.com/{cloud_name}/...
  const cloudNameInUrl = urlParts[3];

  const config = (cloudNameInUrl === secondaryConfig.cloud_name) ? secondaryConfig : primaryConfig;
  
  cloudinary.config(config);
  return await cloudinary.uploader.destroy(publicId, { resource_type: resourceType });
};
