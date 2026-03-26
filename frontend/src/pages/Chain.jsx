import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Card } from '../components/ui/Card';
import { ArrowRight, Link as LinkIcon, AlertTriangle } from 'lucide-react';
import { toast } from 'react-toastify';

const Chain = () => {
  const [chain, setChain] = useState([]);
  const [isValid, setIsValid] = useState(true);

  const fetchChain = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/chain');
      const data = await res.json();
      setChain(data.chain);
      setIsValid(data.isValid);
    } catch(err) {
      toast.error("Failed to fetch blockchain data");
    }
  };

  useEffect(() => {
    fetchChain();
  }, []);

  const simulateTampering = async () => {
    if(chain.length <= 1) {
       toast.info("Upload a certificate first to tamper with its block.");
       return;
    }
    try {
       // Tamper block 1 (first uploaded certificate)
       const res = await fetch('http://localhost:5000/api/tamper', {
         method: 'POST',
         headers: { 'Content-Type': 'application/json' },
         body: JSON.stringify({ blockIndex: 1, newHash: '0000_TAMPERED_HASH_0000' })
       });
       if(res.ok) {
          toast.warning("Blockchain has been compromised!");
          fetchChain(); // refresh chain data
       }
    } catch(err) {}
  };

  return (
    <div className="w-full max-w-6xl mx-auto pt-10 flex flex-col items-center overflow-hidden">
      <div className="text-center mb-10 w-full px-4">
         <h2 className="text-3xl font-bold mb-4">Live Blockchain Explorer</h2>
         {!isValid && (
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-red-500/20 border border-red-500/50 text-red-400 rounded-lg">
               <AlertTriangle className="w-5 h-5" />
               <span className="font-semibold">Chain Integrity Compromised! Hash mismatch detected.</span>
            </div>
         )}
         {isValid && (
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-500/10 border border-green-500/20 text-green-400 rounded-lg">
               <LinkIcon className="w-5 h-5" />
               <span>Chain Integrity: 100% Secure</span>
            </div>
         )}
      </div>

      <div className="w-full overflow-x-auto pb-8 snap-x scrollbar-thin scrollbar-thumb-white/10 scrollbar-track-transparent">
         <div className="flex items-center gap-4 px-4 min-w-max">
            {chain.map((block, i) => (
                <React.Fragment key={block.hash + i}>
                   <motion.div 
                     initial={{ opacity: 0, scale: 0.8 }} 
                     animate={{ opacity: 1, scale: 1 }} 
                     transition={{ delay: i * 0.1 }}
                     className="snap-center shrink-0"
                   >
                     <Card className={`w-80 border-t-4 ${i === 0 ? 'border-t-purple-500' : (!isValid && i > 0) ? 'border-t-red-500' : 'border-t-blue-500'}`}>
                        <div className="flex justify-between items-center mb-4">
                           <span className="text-sm font-bold text-gray-300">Block #{block.index}</span>
                           <span className="text-xs bg-white/10 px-2 py-1 rounded">
                              {i === 0 ? 'Genesis' : 'Data'}
                           </span>
                        </div>
                        <div className="space-y-3">
                           <div>
                             <p className="text-[10px] text-gray-500 uppercase">Timestamp</p>
                             <p className="text-xs text-gray-300 truncate">{new Date(block.timestamp).toLocaleString()}</p>
                           </div>
                           <div>
                             <p className="text-[10px] text-gray-500 uppercase">Certificate Hash (Data)</p>
                             <p className="text-xs font-mono text-purple-300 truncate" title={block.certificateHash}>{block.certificateHash}</p>
                           </div>
                           <div>
                             <p className="text-[10px] text-gray-500 uppercase">Previous Hash</p>
                             <p className="text-xs font-mono text-blue-300 truncate" title={block.previousHash}>{block.previousHash}</p>
                           </div>
                           <div className="pt-2 border-t border-white/5">
                             <p className="text-[10px] text-gray-500 uppercase">Block Hash</p>
                             <p className="text-xs font-mono text-green-300 truncate bg-black/30 p-1 rounded" title={block.hash}>{block.hash}</p>
                           </div>
                        </div>
                     </Card>
                   </motion.div>
                   {i < chain.length - 1 && (
                     <ArrowRight className={`w-6 h-6 shrink-0 ${isValid ? 'text-gray-500' : 'text-red-500/50'}`} />
                   )}
                </React.Fragment>
            ))}
         </div>
      </div>

      <div className="mt-8 flex gap-4">
         <button onClick={fetchChain} className="px-6 py-2 rounded-lg bg-white/5 hover:bg-white/10 transition border border-white/10 text-sm">
            Refresh Chain
         </button>
         <button onClick={simulateTampering} className="px-6 py-2 rounded-lg bg-red-500/20 hover:bg-red-500/30 transition border border-red-500/30 text-red-200 text-sm flex items-center gap-2 shadow-[0_0_15px_rgba(239,68,68,0.2)]">
            <AlertTriangle className="w-4 h-4" /> Simulate Tampering
         </button>
      </div>
    </div>
  );
};

export default Chain;
