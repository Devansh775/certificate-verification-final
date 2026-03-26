import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck } from 'lucide-react';

const Navbar = () => {
  return (
    <nav className="w-full relative z-50 pt-6 pb-4 px-6 mb-8 flex items-center justify-between border-b border-white/5">
      <Link to="/" className="flex items-center gap-3 decoration-transparent group">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-purple-600 flex items-center justify-center shadow-[0_0_20px_rgba(59,130,246,0.5)] group-hover:scale-105 transition-transform">
          <ShieldCheck className="w-6 h-6 text-white" />
        </div>
        <div>
          <h1 className="text-xl font-bold tracking-tight text-white m-0">LedgerVerify</h1>
          <p className="text-xs text-blue-300/80 m-0">Blockchain Certificate System</p>
        </div>
      </Link>
      
      <div className="flex gap-6 items-center">
        <Link to="/upload" className="text-sm text-gray-300 hover:text-white transition-colors">Upload</Link>
        <Link to="/verify" className="text-sm text-gray-300 hover:text-white transition-colors">Verify</Link>
        <Link to="/chain" className="text-sm text-gray-300 hover:text-white transition-colors">Chain View</Link>
        <Link to="/how-it-works" className="text-sm text-gray-300 hover:text-white transition-colors">How it Works</Link>
      </div>
    </nav>
  );
};

export default Navbar;
