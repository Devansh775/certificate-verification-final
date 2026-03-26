import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShieldCheck, ArrowRight, Upload, Search } from 'lucide-react';
import { Card } from '../components/ui/Card';

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] text-center w-full">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-3xl"
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm mb-6">
          <ShieldCheck className="w-4 h-4" />
          <span>Blockchain Powered Security</span>
        </div>
        
        <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight mb-6 leading-tight">
          Secure Certificate Verification using <span className="text-gradient">Blockchain</span>
        </h1>
        
        <p className="text-lg text-gray-400 mb-10 max-w-2xl mx-auto">
          Prevent tampering and ensure authenticity by immutably logging digital certificates on a decentralized ledger. Upload, hash, and verify in seconds.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button 
            onClick={() => navigate('/upload')}
            className="btn-primary flex items-center justify-center gap-2 w-full sm:w-auto"
          >
            <Upload className="w-5 h-5" />
            Upload Certificate
          </button>
          
          <button 
            onClick={() => navigate('/verify')}
            className="px-6 py-3 rounded-lg font-medium text-white bg-white/5 border border-white/10 hover:bg-white/10 transition-colors flex items-center justify-center gap-2 w-full sm:w-auto"
          >
            <Search className="w-5 h-5" />
            Verify Certificate
          </button>
        </div>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.8 }}
        className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-20 w-full"
      >
        <FeatureCard 
          icon={<Upload className="w-6 h-6 text-blue-400" />}
          title="1. Upload & Hash"
          description="Your document is hashed locally using SHA-256 before leaving your browser."
        />
        <FeatureCard 
          icon={<div className="font-bold font-mono text-purple-400">0x</div>}
          title="2. Immutable Storage"
          description="The exact hash is perpetually written to our secure blockchain."
        />
        <FeatureCard 
          icon={<ShieldCheck className="w-6 h-6 text-green-400" />}
          title="3. Instant Verification"
          description="Compare future uploads against the blockchain to detect tampering."
        />
      </motion.div>
    </div>
  );
};

const FeatureCard = ({ icon, title, description }) => (
  <Card className="flex flex-col items-center text-center hover:-translate-y-1 transition-transform">
    <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center mb-4">
      {icon}
    </div>
    <h3 className="text-lg font-semibold mb-2">{title}</h3>
    <p className="text-sm text-gray-400">{description}</p>
  </Card>
);

export default Home;
