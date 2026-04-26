import api from './api';
import axios from 'axios';

/**
 * Uploads a file directly to Cloudinary from the browser, bypassing Vercel payload limits.
 * Gets a secure signature from our API first.
 */
export async function uploadMedia(file: File) {
  try {
    // 1. Get signature from our secure backend
    const sigResponse = await api.get('/media/signature');
    const { signature, timestamp, api_key, cloud_name } = sigResponse.data;

    if (!signature || !timestamp || !api_key || !cloud_name) {
      throw new Error("Invalid signature response from server");
    }

    // 2. Prepare FormData for Cloudinary
    const formData = new FormData();
    formData.append("file", file);
    formData.append("signature", signature);
    formData.append("timestamp", timestamp.toString());
    formData.append("api_key", api_key);
    formData.append("folder", "mirasco-events");

    // We let Cloudinary detect the resource type automatically using 'auto'
    const cloudinaryUrl = `https://api.cloudinary.com/v1_1/${cloud_name}/auto/upload`;

    // 3. Upload directly to Cloudinary (bypassing our Next.js API route entirely)
    const uploadRes = await axios.post(cloudinaryUrl, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });

    // 4. Return in the same format our components expect
    return {
      data: {
        url: uploadRes.data.secure_url,
        public_id: uploadRes.data.public_id,
        resource_type: uploadRes.data.resource_type,
      }
    };
  } catch (error) {
    console.error("Direct upload failed:", error);
    throw error;
  }
}
