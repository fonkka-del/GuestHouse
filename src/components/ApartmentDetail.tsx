import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { doc, getDoc, addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { db, auth } from '../lib/firebase';
import { House } from '../types';
import { INITIAL_HOUSES } from '../data';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, Check, Calendar, Users, MapPin, Bed, Bath, Maximize, Star } from 'lucide-react';

export default function ApartmentDetail() {
  const { id } = useParams();
  const [apartment, setApartment] = useState<House | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [bookingStatus, setBookingStatus] = useState<'idle' | 'booking' | 'success'>('idle');

  useEffect(() => {
    async function fetchApartment() {
      if (!id) return;
      try {
        const docRef = doc(db, 'houses', id);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          setApartment({ id: docSnap.id, ...docSnap.data() } as House);
        } else {
          const mock = INITIAL_HOUSES.find(h => h.id === id);
          if (mock) setApartment(mock);
        }
      } catch (err) {
        const mock = INITIAL_HOUSES.find(h => h.id === id);
        if (mock) setApartment(mock);
      }
      setLoading(false);
    }
    fetchApartment();
  }, [id]);

  const images = apartment?.images || (apartment?.imageUrl ? [apartment.imageUrl] : []);

  const handleBook = async () => {
    if (!apartment || !auth.currentUser) {
      alert("Please sign in to book!");
      return;
    }
    
    setBookingStatus('booking');
    try {
      await addDoc(collection(db, 'bookings'), {
        houseId: apartment.id,
        houseName: apartment.name,
        userUid: auth.currentUser.uid,
        userEmail: auth.currentUser.email,
        userName: auth.currentUser.displayName || auth.currentUser.email?.split('@')[0],
        startDate: new Date().toISOString(),
        endDate: new Date(Date.now() + 86400000 * 3).toISOString(),
        status: 'pending',
        totalPrice: apartment.price * 3,
        createdAt: serverTimestamp()
      });
      setBookingStatus('success');
      setTimeout(() => setBookingStatus('idle'), 5000);
    } catch (err) {
      console.error(err);
      alert("Error booking.");
      setBookingStatus('idle');
    }
  };

  if (loading) return <div className="min-h-screen pt-32 text-center font-serif text-2xl italic">Curating your experience...</div>;
  if (!apartment) return <div className="min-h-screen pt-32 text-center text-red-500 font-serif">Apartment not found.</div>;

  return (
    <div className="min-h-screen bg-white pb-24">
      {/* Immersive Gallery - No Overlap */}
      <div className="h-[90vh] md:h-screen relative overflow-hidden group bg-black">
        <AnimatePresence mode="wait">
          <motion.img
            key={activeImageIndex}
            src={images[activeImageIndex]}
            alt={apartment.name}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </AnimatePresence>
        
        {/* Minimal Persistent UI */}
        <div className="absolute top-8 left-8 z-50 flex items-center gap-4">
          <Link 
            to="/"
            className="p-3 bg-white/20 backdrop-blur-xl rounded-full text-white hover:bg-white hover:text-black transition-all shadow-2xl border border-white/20"
          >
            <ChevronLeft size={24} />
          </Link>
          <div className="px-5 py-2 bg-black/40 backdrop-blur-xl rounded-full text-white text-[10px] font-bold uppercase tracking-[0.4em] font-sans border border-white/10">
            {activeImageIndex + 1} / {images.length}
          </div>
        </div>

        {/* Large Navigation Arrows */}
        <div className="absolute inset-y-0 left-0 w-32 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
          <button 
            onClick={() => setActiveImageIndex((prev) => (prev - 1 + images.length) % images.length)}
            className="p-6 bg-black/20 backdrop-blur-xl rounded-full text-white hover:bg-white hover:text-black transition-all duration-500 -translate-x-4 group-hover:translate-x-0"
          >
            <ChevronLeft size={32} strokeWidth={1} />
          </button>
        </div>
        <div className="absolute inset-y-0 right-0 w-32 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
          <button 
            onClick={() => setActiveImageIndex((prev) => (prev + 1) % images.length)}
            className="p-6 bg-black/20 backdrop-blur-xl rounded-full text-white hover:bg-white hover:text-black transition-all duration-500 translate-x-4 group-hover:translate-x-0"
          >
            <ChevronLeft size={32} strokeWidth={1} className="rotate-180" />
          </button>
        </div>

        {/* Cinematic Thumbnail Bar */}
        <div className="absolute bottom-12 inset-x-0 z-50">
          <div className="max-w-4xl mx-auto px-8">
            <div className="flex gap-4 overflow-x-auto pb-6 no-scrollbar justify-center">
              {images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImageIndex(idx)}
                  className={`flex-shrink-0 w-28 h-20 rounded-2xl overflow-hidden border-2 transition-all duration-700 shadow-2xl ${
                    activeImageIndex === idx 
                      ? 'border-white scale-110 ring-4 ring-white/10' 
                      : 'border-transparent opacity-40 hover:opacity-100 hover:scale-105'
                  }`}
                >
                  <img src={img} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none"></div>
      </div>

      {/* Details Section - No Negative Margin for Clarity */}
      <div className="max-w-7xl mx-auto px-6 py-24">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-24">
          <div className="lg:col-span-2 space-y-16">
            <div>
              <div className="flex items-center gap-3 text-[#5A5A40] mb-8">
                <MapPin size={20} />
                <span className="text-sm font-bold uppercase tracking-[0.5em] font-sans">{apartment.location}</span>
              </div>
              <h1 className="text-8xl font-serif font-light mb-12 leading-[0.9] tracking-tighter text-[#1a1a1a]">
                {apartment.name}
              </h1>

              <div className="flex gap-24 py-12 border-y border-gray-100 mb-16">
                <div className="space-y-2">
                  <p className="text-5xl font-light font-serif">{apartment.bedrooms}</p>
                  <p className="text-[10px] text-gray-400 uppercase tracking-widest font-extrabold font-sans">Bedrooms</p>
                </div>
                <div className="space-y-2">
                  <p className="text-5xl font-light font-serif">{apartment.bathrooms}</p>
                  <p className="text-[10px] text-gray-400 uppercase tracking-widest font-extrabold font-sans">Bathrooms</p>
                </div>
              </div>

              <div className="space-y-16">
                <section>
                  <h3 className="text-2xl font-serif text-[#1a1a1a] mb-8 italic">The Space</h3>
                  <p className="text-2xl text-gray-500 font-serif leading-relaxed font-light">
                    {apartment.description}
                  </p>
                </section>

                <section>
                  <h3 className="text-2xl font-serif text-[#1a1a1a] mb-8 italic">Curated Features</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
                    {apartment.amenities.map(amenity => (
                      <div key={amenity} className="flex items-center gap-6 p-6 rounded-3xl bg-gray-50/50 border border-gray-100 group hover:bg-white hover:border-gray-200 hover:shadow-xl transition-all duration-500">
                        <div className="w-2 h-2 rounded-full bg-[#5A5A40] group-hover:scale-150 transition-transform"></div>
                        <span className="text-sm font-bold uppercase tracking-widest text-[#1a1a1a]">{amenity}</span>
                      </div>
                    ))}
                  </div>
                </section>
              </div>
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="sticky top-12 bg-[#1a1a1a] text-white p-12 rounded-[3rem] shadow-[0_50px_100px_-20px_rgba(0,0,0,0.4)]">
              <div className="mb-12 text-center">
                <p className="text-[10px] text-white/30 font-bold uppercase tracking-[0.5em] mb-4">Starting From</p>
                <div className="flex items-baseline justify-center gap-2">
                  <span className="text-7xl font-light font-serif">${apartment.price}</span>
                  <span className="text-white/20 text-xs tracking-[0.2em] uppercase font-sans">/ Night</span>
                </div>
              </div>

              <div className="space-y-6 mb-12">
                <div className="p-8 bg-white/5 rounded-[2rem] border border-white/10 text-center">
                   <p className="text-[10px] text-white/30 font-bold uppercase tracking-[0.3em] mb-2 text-emerald-400">Status</p>
                   <p className="text-2xl font-serif italic">{apartment.isAvailable ? 'Ready for Check-in' : 'Occupied'}</p>
                </div>
                <div className="p-8 bg-white/5 rounded-[2rem] border border-white/10 text-center">
                   <p className="text-[10px] text-white/30 font-bold uppercase tracking-[0.3em] mb-2">Estimated Stay</p>
                   <p className="text-2xl font-serif italic text-white/60">3 Nights</p>
                </div>
              </div>

              <button
                disabled={!apartment.isAvailable || bookingStatus !== 'idle'}
                onClick={handleBook}
                className={`w-full py-8 rounded-[2rem] font-bold uppercase tracking-[0.6em] text-[10px] transition-all duration-700 flex items-center justify-center gap-3 relative overflow-hidden group/btn shadow-2xl
                  ${!apartment.isAvailable 
                    ? 'bg-white/5 text-white/20 cursor-not-allowed' 
                    : bookingStatus === 'success'
                      ? 'bg-emerald-500 text-white'
                      : 'bg-white text-black hover:bg-[#E4E3E0] active:scale-95'
                  }`}
              >
                {bookingStatus === 'booking' ? (
                  <div className="w-6 h-6 border-2 border-current border-t-transparent rounded-full animate-spin" />
                ) : bookingStatus === 'success' ? (
                  <>
                    <Check size={20} />
                    Confirmed
                  </>
                ) : (
                  <span className="relative z-10">Check Availability</span>
                )}
              </button>
              
              {!apartment.isAvailable && (
                <p className="text-center text-[9px] text-white/10 mt-8 uppercase tracking-[0.6em] font-sans font-extrabold">
                  Currently Reserved
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
