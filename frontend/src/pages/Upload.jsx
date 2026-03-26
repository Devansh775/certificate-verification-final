import React, { useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Upload as UploadIcon, File, CheckCircle } from 'lucide-react';
import { toast } from 'react-toastify';
import { Card } from '../components/ui/Card';

const Upload = () => {
  const [file, setFile] = useState(null);
  const [hash, setHash] = useState('');
  const [isUploading, setIsUploading] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  const generateHash = async (fileBuffer) => {
    const hashBuffer = await crypto.subtle.digest('SHA-256', fileBuffer);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
    return hashHex;
  };

  const processFile = async (selectedFile) => {
    if (selectedFile?.type !== 'application/pdf') {
      toast.error("Please upload a valid PDF document.");
      return;
    }
    setFile(selectedFile);
    try {
      const buffer = await selectedFile.arrayBuffer();
      const fileHash = await generateHash(buffer);
      setHash(fileHash);
      toast.success("Generated SHA-256 hash successfully.");
    } catch (err) {
      toast.error("Error processing document hash.");
    }
  };

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      processFile(e.dataTransfer.files[0]);
    }
  }, []);

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files.length > 0) {
      processFile(e.target.files[0]);
    }
  };

  const uploadToBlockchain = async () => {
    if (!hash) return;
    setIsUploading(true);
    try {
      const res = await fetch('http://localhost:5000/api/upload', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ certificateHash: hash })
      });
      const data = await res.json();
      if (res.ok) {
        toast.success(data.message);
        setFile(null);
        setHash('');
      } else {
         toast.error(data.error || "Failed to log to blockchain");
      }
    } catch (error) {
       toast.error("Server connection failed.");
    } finally {
       setIsUploading(false);
    }
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-3xl mx-auto w-full pt-10">
      <h2 className="text-3xl font-bold mb-2">Upload Certificate</h2>
      <p className="text-gray-400 mb-8">Generate a unique cryptographic hash of your PDF and securely log it to the blockchain.</p>
      
      <Card className="mb-8">
        <label 
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          className={`flex flex-col items-center justify-center w-full h-64 border-2 border-dashed rounded-xl cursor-pointer transition-colors ${
            isDragging ? 'border-blue-500 bg-blue-500/10' : 'border-border hover:border-blue-500/50 hover:bg-white/5'
          }`}
        >
          <div className="flex flex-col items-center justify-center pt-5 pb-6">
            <UploadIcon className={`w-12 h-12 mb-4 ${isDragging ? 'text-blue-400' : 'text-gray-400'}`} />
            <p className="mb-2 text-sm text-gray-400">
              <span className="font-semibold text-white">Click to upload</span> or drag and drop
            </p>
            <p className="text-xs text-gray-500">Only PDF documents are supported</p>
          </div>
          <input type="file" className="hidden" accept=".pdf" onChange={handleFileChange} />
        </label>
      </Card>

      {file && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <Card className="mb-8 border-blue-500/30 bg-blue-500/5">
            <div className="flex items-center gap-4 mb-4">
              <File className="text-blue-400 w-8 h-8" />
              <div>
                <p className="text-sm font-medium text-white">{file.name}</p>
                <p className="text-xs text-gray-400">{(file.size / 1024).toFixed(2)} KB</p>
              </div>
            </div>
            
            {hash && (
              <div className="bg-black/50 p-4 rounded-lg border border-white/5">
                <p className="text-xs text-gray-400 mb-1">Generated SHA-256 Hash:</p>
                <p className="font-mono text-sm text-blue-300 break-all">{hash}</p>
              </div>
            )}
          </Card>

          <button 
            onClick={uploadToBlockchain} 
            disabled={isUploading}
            className="btn-primary w-full flex justify-center items-center gap-2"
          >
            {isUploading ? (
               <span className="animate-pulse">Logging to Blockchain...</span>
            ) : (
              <>
                 <CheckCircle className="w-5 h-5" />
                 Store in Blockchain
              </>
            )}
          </button>
        </motion.div>
      )}
    </motion.div>
  );
};

export default Upload;
