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
    <div className="max-w-3xl mx-auto space-y-10 animate-in fade-in slide-in-from-bottom-4">
      <div>
        <h2 className="font-display text-4xl font-bold text-black dark:text-white italic">Asset <span className="text-primary">Terminal</span></h2>
        <p className="font-body text-[10px] uppercase tracking-[0.4em] text-black/40 dark:text-white/40 mt-2">Ingest high-fidelity media into the ecosystem</p>
      </div>
      
      <div 
        {...getRootProps()} 
        className={`relative overflow-hidden border border-dashed rounded-[2rem] p-20 text-center cursor-pointer transition-all duration-700
          ${isDragActive ? 'border-primary bg-primary/10 shadow-3xl shadow-primary/10' : 'border-black/10 dark:border-white/10 hover:border-primary/40 bg-white shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:bg-white/5 dark:shadow-none backdrop-blur-xl hover:bg-white/[0.07]'}
          ${uploading ? 'pointer-events-none opacity-50' : ''}`}
      >
        <input {...getInputProps()} />
        <div className="mx-auto w-20 h-20 bg-transparent dark:bg-black/40 rounded-3xl flex items-center justify-center mb-8 shadow-2xl group-hover:scale-110 transition-transform duration-500">
          {uploading ? (
             <Loader2 className="animate-spin text-primary" size={32} />
          ) : (
             <UploadCloud className={`${isDragActive ? 'text-primary' : 'text-black/20 dark:text-white/20'} transition-colors`} size={32} />
          )}
        </div>
        <div className="space-y-4">
          <p className="font-display text-2xl font-bold text-black dark:text-white uppercase tracking-tight">
            {isDragActive ? 'Release to Ingest' : 'Transfer Media Asset'}
          </p>
          <p className="font-body text-[10px] uppercase tracking-[0.4em] text-black/20 dark:text-white/20">
            Supports HEVC, ProRes, RAW, & H.264
          </p>
        </div>
        
        {/* Decorative corner accents */}
        <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-primary/20 rounded-tl-[2rem]" />
        <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-primary/20 rounded-tr-[2rem]" />
        <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-primary/20 rounded-bl-[2rem]" />
        <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-primary/20 rounded-br-[2rem]" />
      </div>

      {uploadedUrl && (
        <div className="mt-12 p-10 bg-background border border-black/10 dark:border-white/10 rounded-[2rem] shadow-3xl animate-in zoom-in-95 duration-500 overflow-hidden relative">
          <div className="absolute top-0 left-0 w-full h-1 bg-primary/20" />
          
          <div className="flex items-center space-x-4 mb-8">
            <div className="p-3 bg-primary/10 rounded-2xl">
              <CheckCircle size={24} className="text-primary" />
            </div>
            <div>
              <span className="font-display text-xl font-bold text-black dark:text-white uppercase tracking-tight">Upload Serialized</span>
              <p className="font-body text-[10px] uppercase tracking-widest text-black/20 dark:text-white/20">Data successfully integrated</p>
            </div>
          </div>
          
          <div className="space-y-6">
            <div className="space-y-3">
              <label className="font-body text-[10px] uppercase tracking-widest text-primary font-black ml-1">Asset URI Identifier</label>
              <div className="flex items-center space-x-4">
                <input 
                  type="text" 
                  readOnly 
                  value={uploadedUrl} 
                  className="flex-1 bg-transparent dark:bg-black/40 border border-black/10 dark:border-white/10 rounded-xl p-4 text-[10px] font-mono text-black/60 dark:text-white/60 outline-none"
                />
                <button 
                  onClick={() => {
                    navigator.clipboard.writeText(uploadedUrl);
                    toast.info('Identifier copied to internal clipboard');
                  }}
                  className="px-8 py-4 bg-primary text-black font-body text-[10px] uppercase tracking-[0.3em] font-black rounded-xl hover:bg-white transition-all active:scale-95 shadow-xl shadow-primary/10"
                  >
                  Clone URI
                </button>
              </div>
            </div>
            
            <div className="pt-4 border-t border-black/5 dark:border-white/5">
              <label className="font-body text-[10px] uppercase tracking-widest text-black/20 dark:text-white/20 font-black ml-1 mb-4 block">Manifest Visualization</label>
              <div className="rounded-[1.5rem] overflow-hidden border border-black/5 dark:border-white/5 bg-black">
                {uploadedUrl.includes('.mp4') || uploadedUrl.includes('.mov') ? (
                  <video src={uploadedUrl} controls className="w-full max-h-[400px] object-contain" />
                ) : (
                  <img src={uploadedUrl} alt="Preview" className="w-full max-h-[400px] object-contain shadow-2xl" />
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
