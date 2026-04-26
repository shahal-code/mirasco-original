import api from './api';

/**
 * Uploads a media file through the Express backend to Cloudinary.
 * Returns the secure URL of the uploaded file.
 */
export async function uploadMedia(file: File): Promise<string> {
  const formData = new FormData();
  formData.append('file', file);

  const { data } = await api.post('/media/upload', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });

  if (!data?.url) throw new Error('Upload failed: no URL returned');
  return data.url;
}
