import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, MessageSquare, CheckCircle2, ChevronDown } from 'lucide-react';
import { INITIAL_HOUSES } from '../data';

export default function Reviews() {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');
  const [rating, setRating] = useState(0);
  const [selectedApt, setSelectedApt] = useState(INITIAL_HOUSES[0].id);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    setTimeout(() => {
      setStatus('success');
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-[#fcfcfc]">
      <div className="max-w-4xl mx-auto px-6 py-32">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-20"
        >
          <span className="text-[10px] font-bold uppercase tracking-[0.6em] text-[#5A5A40] mb-4 block">Share Your Story</span>
          <h1 className="text-7xl font-serif font-light tracking-tighter mb-6">Guest Testimonials</h1>
          <p className="text-gray-400 font-serif italic text-xl max-w-lg mx-auto">
            Your feedback helps us maintain the standard of comfort you expect at Zic's Guest House.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="bg-white p-12 md:p-20 rounded-[4rem] shadow-2xl shadow-gray-100 border border-gray-50"
        >
          <AnimatePresence mode="wait">
            {status === 'success' ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-12 text-center"
              >
                <div className="w-24 h-24 bg-amber-50 text-amber-500 rounded-full flex items-center justify-center mx-auto mb-8">
                  <Star fill="currentColor" size={48} />
                </div>
                <h2 className="text-4xl font-serif mb-4 tracking-tighter">Review Published</h2>
                <p className="text-gray-400 font-serif italic text-lg mb-12">
                  Thank you for contributing to our community of comfort.
                </p>
                <button 
                  onClick={() => {
                    setStatus('idle');
                    setRating(0);
                  }}
                  className="px-12 py-5 border border-gray-200 rounded-2xl text-[10px] font-bold uppercase tracking-widest hover:bg-gray-50 transition-colors"
                >
                  Write Another Review
                </button>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleSubmit}
                className="space-y-12"
              >
                <div className="space-y-6">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 block text-center">
                    Select the room you stayed in
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {INITIAL_HOUSES.map((apt) => (
                      <button
                        key={apt.id}
                        type="button"
                        onClick={() => setSelectedApt(apt.id)}
                        className={`p-6 rounded-3xl border-2 transition-all text-left flex gap-4 items-center group ${
                          selectedApt === apt.id 
                            ? 'border-[#1a1a1a] bg-gray-50 shadow-lg' 
                            : 'border-gray-50 hover:border-gray-200'
                        }`}
                      >
                        <img src={apt.imageUrl} className="w-12 h-12 rounded-xl object-cover grayscale group-hover:grayscale-0 transition-all" referrerPolicy="no-referrer" />
                        <div>
                          <p className={`font-serif text-lg ${selectedApt === apt.id ? 'text-[#1a1a1a]' : 'text-gray-400'}`}>
                            {apt.name}
                          </p>
                          <p className="text-[9px] font-bold uppercase tracking-widest text-[#5A5A40]">
                            {apt.bedrooms} Bed Suite
                          </p>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-6 text-center">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Your Overall Rating</p>
                  <div className="flex justify-center gap-4">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setRating(star)}
                        className={`transition-all duration-500 scale-125 ${star <= rating ? 'text-amber-400 scale-150' : 'text-gray-100 hover:text-gray-200'}`}
                      >
                        <Star size={32} fill={star <= rating ? "currentColor" : "none"} strokeWidth={1} />
                      </button>
                    ))}
                  </div>
                </div>

                <div className="border-t border-gray-50 pt-12">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Guest Name</label>
                    <input required className="w-full border-b border-gray-100 py-4 outline-none focus:border-black transition-colors font-serif text-xl" placeholder="Full Name" />
                  </div>
                </div>

                <div className="space-y-4">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Review Details</label>
                  <textarea 
                    required 
                    rows={4} 
                    className="w-full bg-gray-50/50 p-8 rounded-3xl outline-none focus:bg-white focus:ring-1 focus:ring-gray-100 transition-all font-serif text-xl resize-none italic" 
                    placeholder="Describe your moments at Zic's..."
                  />
                </div>

                <button 
                  disabled={status === 'submitting' || rating === 0}
                  className="w-full py-8 bg-[#1a1a1a] text-white rounded-3xl font-bold uppercase tracking-[0.6em] text-[10px] hover:bg-black transition-all disabled:opacity-30 disabled:cursor-not-allowed flex items-center justify-center gap-4"
                >
                  {status === 'submitting' ? (
                    <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <>
                      <MessageSquare size={16} />
                      Submit to Guestbook
                    </>
                  )}
                </button>
              </motion.form>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
}
