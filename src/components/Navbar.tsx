import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAdmin } from '../hooks/useAdmin';
import { LayoutGrid, ShieldCheck, LogOut, Search, Mail, MessageSquare } from 'lucide-react';
import { auth } from '../lib/firebase';
import { signOut } from 'firebase/auth';

export default function Navbar() {
  const { isAdmin, user } = useAdmin();
  const location = useLocation();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-xl border-b border-gray-100 px-6 py-4 flex items-center justify-between">
      <Link to="/" className="flex items-center gap-2 group">
        <div className="w-10 h-10 bg-[#1a1a1a] rounded-full flex items-center justify-center text-white font-serif text-xl group-hover:rotate-12 transition-transform">
          Z
        </div>
        <span className="font-serif text-2xl tracking-tight font-medium hidden sm:block">Zic's Guest House</span>
      </Link>

      <div className="flex items-center gap-8">
        <div className="hidden md:flex items-center gap-8 mr-4">
          <Link 
            to="/contact"
            className={`text-[10px] font-bold uppercase tracking-[0.2em] transition-colors flex items-center gap-2 group ${location.pathname === '/contact' ? 'text-black' : 'text-gray-400 hover:text-black'}`}
          >
            <Mail size={14} className={`${location.pathname === '/contact' ? 'text-[#5A5A40]' : 'text-gray-300 group-hover:text-[#5A5A40]'} transition-colors`} />
            Contact
          </Link>
          <Link 
            to="/reviews"
            className={`text-[10px] font-bold uppercase tracking-[0.2em] transition-colors flex items-center gap-2 group ${location.pathname === '/reviews' ? 'text-black' : 'text-gray-400 hover:text-black'}`}
          >
            <MessageSquare size={14} className={`${location.pathname === '/reviews' ? 'text-[#5A5A40]' : 'text-gray-300 group-hover:text-[#5A5A40]'} transition-colors`} />
            Reviews
          </Link>
        </div>

        {user ? (
          <div className="flex items-center gap-4">
            {isAdmin && (
              <Link
                to="/admin/dashboard"
                className="flex items-center gap-2 px-4 py-2 bg-[#5A5A40] text-white rounded-full text-xs font-bold uppercase tracking-wider hover:bg-[#4a4a35] transition-all"
              >
                <ShieldCheck size={14} />
                Admin Panel
              </Link>
            )}
            <button
              onClick={() => signOut(auth)}
              className="p-2 text-gray-400 hover:text-[#1a1a1a] transition-colors"
              title="Sign Out"
            >
              <LogOut size={18} strokeWidth={1.5} />
            </button>
          </div>
        ) : (
          <Link to="/auth/gate" className="p-2 text-gray-300 hover:text-gray-400 opacity-0 pointer-events-none hover:opacity-100 active:opacity-100 transition-opacity">
            {/* Hidden entry to login as per user request */}
            <LayoutGrid size={18} />
          </Link>
        )}
      </div>
    </nav>
  );
}
