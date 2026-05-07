import { useState, useEffect } from 'react';
import { collection, onSnapshot, query, orderBy } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { House } from '../types';
import ApartmentCard from './ApartmentCard';
import { INITIAL_HOUSES } from '../data';
import { motion, AnimatePresence } from 'motion/react';

export default function ApartmentList() {
  const [apartments, setApartments] = useState<House[]>([]);
  const [loading, setLoading] = useState(true);
  const [bedroomFilter, setBedroomFilter] = useState<number | 'all'>('all');

  useEffect(() => {
    const q = query(collection(db, 'houses'), orderBy('price', 'desc'));
    
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const housesData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })) as House[];
      if (housesData.length > 0) {
        setApartments(housesData);
      } else {
        setApartments(INITIAL_HOUSES);
      }
      setLoading(false);
    }, (error) => {
      console.error("Error fetching apartments:", error);
      setApartments(INITIAL_HOUSES);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const filteredApartments = bedroomFilter === 'all' 
    ? apartments 
    : apartments.filter(apt => apt.bedrooms === bedroomFilter);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="w-12 h-12 border-4 border-[#5A5A40] border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-24">
      <div className="mb-16 flex flex-col lg:flex-row lg:items-end justify-between gap-12">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex-1"
        >
          <div>
            <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-[#5A5A40] mb-3 block">Welcome to Zic's</span>
            <h2 className="text-6xl font-serif font-light tracking-tight text-[#1a1a1a] mb-6">Experience Comfort</h2>
          </div>
          <p className="text-gray-500 max-w-md text-sm leading-relaxed mb-8">
            Our guest house offers a quiet, relaxing environment designed for your peace of mind. Select from our premium single and dual bedroom suites.
          </p>

          {/* Category Filter */}
          <div className="flex gap-4 p-1 bg-gray-50 rounded-2xl w-fit border border-gray-100">
            {[
              { id: 'all', label: 'All Suites' },
              { id: 1, label: '1 Bedroom' },
              { id: 2, label: '2 Bedrooms' }
            ].map((cat) => (
              <button
                key={cat.id}
                onClick={() => setBedroomFilter(cat.id as number | 'all')}
                className={`px-8 py-3 rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all duration-300 ${
                  bedroomFilter === cat.id 
                    ? 'bg-white text-black shadow-lg shadow-black/5 ring-1 ring-black/5' 
                    : 'text-gray-400 hover:text-gray-600'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </motion.div>
      </div>

      <motion.div 
        layout
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16"
      >
        <AnimatePresence>
          {filteredApartments.map((apt) => (
            <div key={apt.id}>
              <ApartmentCard apartment={apt} />
            </div>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
