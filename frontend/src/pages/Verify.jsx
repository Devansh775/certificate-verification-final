import React, { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldCheck, ShieldAlert, FileSearch, Search } from 'lucide-react';
import { toast } from 'react-toastify';
import { Card } from '../components/ui/Card';

const Verify = () => {
  const [file, setFile] = useState(null);
  const [hash, setHash] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);
  const [result, setResult] = useState(null);

  const generateHash = async (fileBuffer) => {
    const hashBuffer = await crypto.subtle.digest('SHA-256', fileBuffer);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
  };

  const processFile = async (selectedFile) => {
    if (selectedFile?.type !== 'application/pdf') {
       toast.error("Please upload a valid PDF document.");
       return;
    }
    setFile(selectedFile);
    setResult(null);
    try {
      const buffer = await selectedFile.arrayBuffer();
      const fileHash = await generateHash(buffer);
      setHash(fileHash);
    } catch (err) {
      toast.error("Error processing document hash.");
    }
  };

  const verifyOnBlockchain = async () => {
    if (!hash) return;
    setIsVerifying(true);
    try {
      const res = await fetch('http://localhost:5000/api/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ certificateHash: hash })
      });
      const data = await res.json();
      setResult(data);
      if (data.valid) {
         toast.success("Certificate is Authentic!");
      } else {
         toast.error("Verification Failed!");
      }
    } catch (error) {
       toast.error("Server connection failed.");
    } finally {
       setIsVerifying(false);
    }
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-4xl mx-auto w-full pt-10 grid grid-cols-1 md:grid-cols-2 gap-8">
      <div>
        <h2 className="text-3xl font-bold mb-2">Verify Certificate</h2>
        <p className="text-gray-400 mb-8">Upload a document to check its authenticity against our immutable blockchain records.</p>
        
        <Card className="mb-6">
          <label className="flex flex-col items-center justify-center w-full h-48 border-2 border-dashed border-border hover:border-blue-500/50 hover:bg-white/5 rounded-xl cursor-pointer transition-colors">
            <div className="flex flex-col items-center justify-center pt-5 pb-6">
              <FileSearch className="w-10 h-10 mb-4 text-gray-400" />
              <p className="mb-2 text-sm text-gray-400"><span className="font-semibold text-white">Select PDF to verify</span></p>
            </div>
            <input type="file" className="hidden" accept=".pdf" onChange={(e) => processFile(e.target.files[0])} />
          </label>
        </Card>

        {file && (
          <button 
            onClick={verifyOnBlockchain} 
            disabled={isVerifying}
            className="btn-primary w-full flex justify-center items-center gap-2"
          >
            {isVerifying ? <span className="animate-pulse">Verifying...</span> : <><Search className="w-5 h-5"/> Verify Integrity</>}
          </button>
        )}
      </div>

      <div>
        <AnimatePresence mode="wait">
          {!result && hash && (
             <motion.div key="hash" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
               <Card className="h-full flex flex-col justify-center border-blue-500/20">
                 <h3 className="text-lg font-semibold mb-2">Document Ready</h3>
                 <p className="text-sm text-gray-400 mb-4">Click verify to check this signature</p>
                 <div className="p-3 bg-black/50 rounded-lg border border-white/5">
                   <p className="text-xs text-gray-400 mb-1">Generated Hash:</p>
                   <p className="font-mono text-xs text-blue-300 break-all">{hash}</p>
                 </div>
               </Card>
             </motion.div>
          )}

          {result && (
            <motion.div key="result" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}>
              <Card className={`h-full border-2 ${result.valid ? 'border-green-500/50 bg-green-500/5' : 'border-red-500/50 bg-red-500/5'}`}>
                <div className="flex flex-col items-center text-center p-4">
                  {result.valid ? (
                    <ShieldCheck className="w-16 h-16 text-green-400 mb-4" />
                  ) : (
                    <ShieldAlert className="w-16 h-16 text-red-500 mb-4 animate-pulse" />
                  )}
                  
                  <h3 className={`text-2xl font-bold mb-2 ${result.valid ? 'text-green-400' : 'text-red-500'}`}>
                    {result.valid ? 'Authentic Certificate' : 'Tampered / Not Found'}
                  </h3>
                  <p className="text-sm text-gray-300 mb-6">{result.message}</p>
                  
                  <div className="w-full text-left p-4 bg-black/50 rounded-lg">
                    <p className="text-xs text-gray-400 mb-1">Scanned Document Hash:</p>
                    <p className="font-mono text-xs text-gray-300 break-all mb-4">{hash}</p>
                    
                    {result.valid && result.data && (
                       <>
                         <p className="text-xs text-green-400/80 mb-1">Blockchain Record Match:</p>
                         <p className="font-mono text-xs text-green-300 break-all">{result.data.certificateHash}</p>
                         <p className="text-xs text-gray-400 mt-4">Timestamp: {new Date(result.data.timestamp).toLocaleString()}</p>
                         <p className="text-xs text-gray-400">Block Index: {result.data.index}</p>
                       </>
                    )}
                  </div>
                </div>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};

export default Verify;
