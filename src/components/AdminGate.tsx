import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { signInWithPopup, GoogleAuthProvider } from 'firebase/auth';
import { auth } from '../lib/firebase';
import { motion } from 'motion/react';
import { Shield, ChevronRight } from 'lucide-react';

export default function AdminGate() {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async () => {
    setLoading(true);
    const provider = new GoogleAuthProvider();
    try {
      await signInWithPopup(auth, provider);
      navigate('/admin/dashboard');
    } catch (err) {
      console.error(err);
      alert("Authentication failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#1a1a1a] flex items-center justify-center p-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md bg-white rounded-[2.5rem] p-12 text-center shadow-2xl relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-32 h-32 bg-[#5A5A40]/10 rounded-full -mr-16 -mt-16"></div>
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-[#1a1a1a]/5 rounded-full -ml-12 -mb-12"></div>
        
        <div className="w-20 h-20 bg-[#1a1a1a] text-white rounded-3xl mx-auto flex items-center justify-center mb-8 rotate-12">
          <Shield size={32} />
        </div>
        
        <h2 className="text-4xl font-serif font-light mb-4 text-[#1a1a1a]">Secure Access</h2>
        <p className="text-gray-400 mb-12 text-sm leading-relaxed max-w-[240px] mx-auto italic font-light">
          This portal is reserved for authorized personnel only. 
        </p>

        <button
          onClick={handleLogin}
          disabled={loading}
          className="w-full group bg-[#1a1a1a] hover:bg-black text-white py-5 rounded-2xl flex items-center justify-center gap-3 transition-all active:scale-95 disabled:opacity-50"
        >
          {loading ? (
            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
          ) : (
            <>
              <span className="font-bold uppercase tracking-[0.3em] text-xs">Verify Identity</span>
              <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </>
          )}
        </button>

        <div className="mt-12 text-[10px] uppercase font-bold tracking-[0.3em] text-gray-300">
          Encrypted Session
        </div>
      </motion.div>
    </div>
  );
}
