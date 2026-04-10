import { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { UploadCloud, CheckCircle, XCircle, Loader2 } from 'lucide-react';
import api from '../../lib/api';
import { toast } from 'sonner';

export default function MediaUpload() {
  const [uploading, setUploading] = useState(false);
  const [uploadedUrl, setUploadedUrl] = useState('');

  const onDrop = useCallback(async (acceptedFiles: File[]) => {
    if (acceptedFiles.length === 0) return;
    const file = acceptedFiles[0];
    
    setUploading(true);
    setUploadedUrl('');
    
    const formData = new FormData();
    formData.append('file', file);
    
    try {
      const res = await api.post('/media/upload', formData);
      setUploadedUrl(res.data.url);
      toast.success('Media uploaded successfully!');
    } catch (error) {
      toast.error('Upload failed');
      console.error(error);
    } finally {
      setUploading(false);
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.jpeg', '.jpg', '.png', '.webp'],
      'video/*': ['.mp4', '.mov']
    },
    maxFiles: 1
  });

  return (
    <div className="max-w-3xl mx-auto">
      <h2 className="text-2xl font-bold mb-6">Upload Media</h2>
      
      <div 
        {...getRootProps()} 
        className={`border-2 border-dashed rounded-2xl p-16 text-center cursor-pointer transition-colors
          ${isDragActive ? 'border-teal-500 bg-teal-500/10' : 'border-gray-700 hover:border-gray-500 bg-gray-900'}
          ${uploading ? 'pointer-events-none opacity-50' : ''}`}
      >
        <input {...getInputProps()} />
        <div className="mx-auto w-16 h-16 bg-gray-800 rounded-full flex items-center justify-center mb-4">
          {uploading ? (
             <Loader2 className="animate-spin text-teal-400" size={32} />
          ) : (
             <UploadCloud className="text-gray-400" size={32} />
          )}
        </div>
        <p className="text-lg font-medium text-gray-300">
          {isDragActive ? 'Drop media here' : 'Drag & drop media here'}
        </p>
        <p className="text-sm text-gray-500 mt-2">
          Supports JPG, PNG, WEBP, MP4, MOV (Max 100MB per file in local test)
        </p>
      </div>

      {uploadedUrl && (
        <div className="mt-8 p-6 bg-gray-900 border border-emerald-500/30 rounded-2xl">
          <div className="flex items-center space-x-3 mb-4 text-emerald-400">
            <CheckCircle size={24} />
            <span className="font-medium text-lg">Upload Complete!</span>
          </div>
          <div className="mt-4">
            <p className="text-sm text-gray-400 mb-2">Media URL (You can use this when creating events):</p>
            <div className="flex items-center space-x-2">
              <input 
                type="text" 
                readOnly 
                value={uploadedUrl} 
                className="flex-1 bg-gray-950 border border-gray-800 rounded p-2 text-sm text-gray-300"
              />
              <button 
                onClick={() => {
                  navigator.clipboard.writeText(uploadedUrl);
                  toast.info('URL Copied to clipboard');
                }}
                className="px-4 py-2 bg-gray-800 hover:bg-gray-700 rounded text-sm text-white transition-colors"
                >
                Copy URL
              </button>
            </div>
          </div>
          {uploadedUrl.includes('.mp4') || uploadedUrl.includes('.mov') ? (
            <video src={uploadedUrl} controls className="mt-6 rounded-lg w-full max-h-[400px] object-contain bg-black/20" />
          ) : (
            <img src={uploadedUrl} alt="Preview" className="mt-6 rounded-lg w-full max-h-[400px] object-contain bg-black/20" />
          )}
        </div>
      )}
    </div>
  );
}
