import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { House } from '../types';
import { MapPin, Bed, Bath, Maximize } from 'lucide-react';

interface ApartmentCardProps {
  apartment: House; // Keeping the 'House' type for now as it's defined in types.ts
}

export default function ApartmentCard({ apartment }: ApartmentCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="group relative overflow-hidden bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-xl transition-all duration-500"
      id={`apt-${apartment.id}`}
    >
      <Link to={`/apartment/${apartment.id}`}>
        <div className="relative aspect-[16/10] overflow-hidden">
          <img
            src={apartment.imageUrl}
            alt={apartment.name}
            className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-110"
            referrerPolicy="no-referrer"
          />
          <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest text-[#1a1a1a]">
            ${apartment.price} <span className="font-normal opacity-60">/ NIGHT</span>
          </div>
          {!apartment.isAvailable && (
            <div className="absolute inset-0 bg-black/40 flex items-center justify-center backdrop-blur-[2px]">
              <span className="bg-white text-black px-6 py-2 rounded-full font-bold uppercase tracking-tighter text-sm">
                Booked Out
              </span>
            </div>
          )}
        </div>
        
        <div className="p-6">
          <div className="flex items-center gap-1 text-[#5A5A40] mb-2">
            <MapPin size={14} />
            <span className="text-[11px] font-medium uppercase tracking-wider">{apartment.location}</span>
          </div>
          <h3 className="font-serif text-2xl font-light mb-4 text-[#1a1a1a] group-hover:text-[#5A5A40] transition-colors">
            {apartment.name}
          </h3>
          
          <div className="flex gap-12 border-t border-gray-50 pt-4">
            <div className="flex items-center gap-2 text-gray-500">
              <Bed size={16} strokeWidth={1.5} />
              <span className="text-xs font-medium uppercase tracking-widest">{apartment.bedrooms} Bedrooms</span>
            </div>
            <div className="flex items-center gap-2 text-gray-500">
              <Bath size={16} strokeWidth={1.5} />
              <span className="text-xs font-medium uppercase tracking-widest">{apartment.bathrooms} Bathrooms</span>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
