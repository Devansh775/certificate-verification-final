import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Upload from './pages/Upload';
import Verify from './pages/Verify';
import Chain from './pages/Chain';
import HowItWorks from './pages/HowItWorks';

function App() {
  return (
    <div className="relative min-h-screen bg-background overflow-hidden flex flex-col items-center">
      {/* Background glowing effects */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600/20 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-600/20 blur-[120px] rounded-full pointer-events-none" />
      
      <div className="w-full max-w-6xl flex-grow flex flex-col relative z-10">
        <Navbar />
        <main className="flex-grow px-6 pb-12 w-full flex flex-col">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/upload" element={<Upload />} />
            <Route path="/verify" element={<Verify />} />
            <Route path="/chain" element={<Chain />} />
            <Route path="/how-it-works" element={<HowItWorks />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}

export default App;
