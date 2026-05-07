/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import ApartmentList from './components/ApartmentList';
import ApartmentDetail from './components/ApartmentDetail';
import Contact from './components/Contact';
import Reviews from './components/Reviews';
import AdminGate from './components/AdminGate';
import AdminDashboard from './components/AdminDashboard';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-[#fcfcfc] font-sans selection:bg-[#5A5A40] selection:text-white">
        <Navbar />
        
        <main className="pt-24 min-h-[calc(100vh-6rem)]">
          <AnimatePresence mode="wait">
            <Routes>
              <Route path="/" element={<ApartmentList />} />
              <Route path="/apartment/:id" element={<ApartmentDetail />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/reviews" element={<Reviews />} />
              <Route path="/auth/gate" element={<AdminGate />} />
              <Route path="/admin/dashboard" element={<AdminDashboard />} />
            </Routes>
          </AnimatePresence>
        </main>
        
        <footer className="bg-white border-t border-gray-100 py-16">
          <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-12">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-[#1a1a1a] rounded-full flex items-center justify-center text-white font-serif text-sm">Z</div>
              <span className="font-serif text-xl tracking-tight font-medium">Zic's Guest House</span>
            </div>
            
            <p className="text-[10px] text-gray-400 font-bold uppercase tracking-[0.2em] text-center md:text-right">
              &copy; 2024 Zic's Guest House. Every detail designed with your comfort in mind.
            </p>
          </div>
        </footer>
      </div>
    </Router>
  );
}

