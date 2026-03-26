import React from 'react';
import { motion } from 'framer-motion';
import { Card } from '../components/ui/Card';
import { FileDigit, Hash, Link as LinkIcon, ShieldCheck } from 'lucide-react';

const HowItWorks = () => {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-4xl mx-auto w-full pt-10 pb-20">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold mb-4">How It Works</h2>
        <p className="text-gray-400 text-lg">Understanding the cryptographic foundation of our certificate verification system.</p>
      </div>

      <div className="space-y-12">
        <ConceptSection 
          icon={<FileDigit className="w-8 h-8 text-blue-400" />}
          title="1. What is Hashing?"
          content="Hashing is the process of converting a given key or string of characters into another value. In our system, when you upload a PDF, your browser generates a unique fixed-length string (SHA-256 hash) based on the exact bytes of the file. Changing even a single comma in the document completely changes this hash."
        />
        
        <ConceptSection 
          icon={<LinkIcon className="w-8 h-8 text-purple-400" />}
          title="2. What is a Blockchain?"
          content="A blockchain is a decentralized distributed ledger where data is grouped into linked blocks. Each block contains a cryptographic hash of the previous block, a timestamp, and transaction data (in our case, the certificate's hash). This links them together securely."
        />
        
        <ConceptSection 
          icon={<ShieldCheck className="w-8 h-8 text-green-400" />}
          title="3. Why is it Secure?"
          content="Because each block contains the hash of the previous block, tampering with a single block changes its hash. This would immediately break the link to the next block, invalidating the entire chain. This makes blockchain data immutable and tamper-evident."
        />
      </div>
    </motion.div>
  );
};

const ConceptSection = ({ icon, title, content }) => (
  <Card className="flex flex-col md:flex-row gap-6 items-start border-l-4 border-l-blue-500">
    <div className="flex-shrink-0 p-4 bg-white/5 rounded-2xl">
      {icon}
    </div>
    <div>
      <h3 className="text-2xl font-bold mb-3">{title}</h3>
      <p className="text-gray-300 leading-relaxed text-lg">{content}</p>
    </div>
  </Card>
);

export default HowItWorks;
