import { v2 as cloudinary } from 'cloudinary';
import multer from 'multer';
import dotenv from 'dotenv';
dotenv.config();

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key:    process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
  secure:     true, // Always use HTTPS for Cloudinary URLs
});

// ─── Strict file type whitelist ───────────────────────────────────────────────
const ALLOWED_MIME_TYPES = new Set([
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/gif',
  'video/mp4',
  'video/quicktime',
]);

const ALLOWED_EXTENSIONS = new Set([
  'jpg', 'jpeg', 'png', 'webp', 'gif', 'mp4', 'mov',
]);

const MAX_FILE_SIZE_BYTES = 50 * 1024 * 1024; // 50 MB hard limit

// ─── Hardened multer instance — memory storage + strict filters ───────────────
export const uploadMedia = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: MAX_FILE_SIZE_BYTES,
    files: 1,    // Only 1 file per request
    fields: 5,   // Limit extra form fields to prevent pollution
  },
  fileFilter: (_req, file, callback) => {
    // 1. Validate MIME type
    if (!ALLOWED_MIME_TYPES.has(file.mimetype)) {
      return callback(
        Object.assign(new Error(`File type '${file.mimetype}' is not allowed. Only images and videos are accepted.`), { code: 'INVALID_TYPE' }),
        false
      );
    }

    // 2. Validate extension — prevents MIME spoofing (e.g. shell.php renamed to shell.jpg)
    const ext = file.originalname.split('.').pop()?.toLowerCase();
    if (!ext || !ALLOWED_EXTENSIONS.has(ext)) {
      return callback(
        Object.assign(new Error(`File extension '.${ext}' is not allowed.`), { code: 'INVALID_EXT' }),
        false
      );
    }

    callback(null, true);
  },
});

export { cloudinary };
