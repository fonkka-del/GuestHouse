import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Send, Mail, Phone, MapPin, CheckCircle2 } from 'lucide-react';

export default function Contact() {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    setTimeout(() => {
      setStatus('success');
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-6 py-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-[10px] font-bold uppercase tracking-[0.5em] text-[#5A5A40] mb-4 block">Get in Touch</span>
            <h1 className="text-8xl font-serif font-light mb-12 tracking-tighter leading-tight">
              We're here for <br /> your comfort.
            </h1>
            
            <div className="space-y-12">
              <div className="flex gap-8 items-start">
                <div className="w-16 h-16 bg-[#1a1a1a] rounded-3xl flex items-center justify-center text-white shrink-0 shadow-2xl">
                  <Mail size={24} strokeWidth={1.5} />
                </div>
                <div>
                  <p className="text-[10px] font-extrabold uppercase tracking-widest text-gray-400 mb-1">Email Support</p>
                  <p className="text-2xl font-serif">stay@zicsguesthouse.com</p>
                </div>
              </div>

              <div className="flex gap-8 items-start">
                <div className="w-16 h-16 bg-[#1a1a1a] rounded-3xl flex items-center justify-center text-white shrink-0 shadow-2xl">
                  <Phone size={24} strokeWidth={1.5} />
                </div>
                <div>
                  <p className="text-[10px] font-extrabold uppercase tracking-widest text-gray-400 mb-1">Direct Line</p>
                  <p className="text-2xl font-serif">+1 (212) 555-0198</p>
                </div>
              </div>

              <div className="flex gap-8 items-start">
                <div className="w-16 h-16 bg-[#1a1a1a] rounded-3xl flex items-center justify-center text-white shrink-0 shadow-2xl">
                  <MapPin size={24} strokeWidth={1.5} />
                </div>
                <div>
                  <p className="text-[10px] font-extrabold uppercase tracking-widest text-gray-400 mb-1">Location</p>
                  <p className="text-2xl font-serif italic">127 Skyline Ave, Manhattan, NY</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-gray-50/50 p-12 rounded-[3.5rem] border border-gray-100 shadow-xl"
          >
            {status === 'success' ? (
              <div className="py-24 text-center space-y-8">
                <div className="w-24 h-24 bg-emerald-50 text-emerald-500 rounded-full flex items-center justify-center mx-auto shadow-inner">
                  <CheckCircle2 size={48} />
                </div>
                <div>
                  <h2 className="text-4xl font-serif mb-4">Message Received</h2>
                  <p className="text-gray-500 font-serif italic text-lg">Our concierge will reach out to you shortly.</p>
                </div>
                <button 
                  onClick={() => setStatus('idle')}
                  className="px-12 py-5 bg-[#1a1a1a] text-white rounded-2xl text-[10px] font-bold uppercase tracking-widest hover:scale-105 transition-transform"
                >
                  Send Another
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 px-1">Your Name</label>
                    <input 
                      required 
                      className="w-full bg-white border border-gray-200 p-6 rounded-2xl outline-none focus:ring-2 focus:ring-[#1a1a1a] transition-all font-serif" 
                      placeholder="Jane Smith"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 px-1">Email Address</label>
                    <input 
                      required 
                      type="email"
                      className="w-full bg-white border border-gray-200 p-6 rounded-2xl outline-none focus:ring-2 focus:ring-[#1a1a1a] transition-all font-serif" 
                      placeholder="jane@example.com"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 px-1">Subject</label>
                  <select className="w-full bg-white border border-gray-200 p-6 rounded-2xl outline-none focus:ring-2 focus:ring-[#1a1a1a] transition-all font-serif appearance-none">
                    <option>General Inquiry</option>
                    <option>Booking Modification</option>
                    <option>Private Events</option>
                    <option>Complaints</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 px-1">How can we assist you?</label>
                  <textarea 
                    required 
                    rows={6} 
                    className="w-full bg-white border border-gray-200 p-6 rounded-2xl outline-none focus:ring-2 focus:ring-[#1a1a1a] transition-all font-serif resize-none" 
                    placeholder="Tell us about your requirements..."
                  />
                </div>

                <button 
                  disabled={status === 'submitting'}
                  className="w-full py-8 bg-[#1a1a1a] text-white rounded-3xl font-bold uppercase tracking-[0.5em] text-[10px] hover:bg-black transition-all flex items-center justify-center gap-4 group"
                >
                  {status === 'submitting' ? (
                    <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <>
                      <Send size={16} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                      Forward to Concierge
                    </>
                  )}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
