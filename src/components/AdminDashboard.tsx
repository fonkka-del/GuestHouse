import { useState, useEffect } from 'react';
import { collection, onSnapshot, query, orderBy, doc, updateDoc, writeBatch } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { useAdmin } from '../hooks/useAdmin';
import { House, Booking } from '../types';
import { INITIAL_HOUSES } from '../data';
import { motion } from 'motion/react';
import { Settings, Home, CalendarCheck, CheckCircle, XCircle, LogOut } from 'lucide-react';
import { signOut } from 'firebase/auth';
import { auth } from '../lib/firebase';

export default function AdminDashboard() {
  const { isAdmin, loading: adminLoading } = useAdmin();
  const [apartments, setApartments] = useState<House[]>([]);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [view, setView] = useState<'apartments' | 'bookings'>('apartments');

  useEffect(() => {
    if (!isAdmin) return;

    const qH = query(collection(db, 'houses'), orderBy('name'));
    const qB = query(collection(db, 'bookings'), orderBy('createdAt', 'desc'));

    const unsubH = onSnapshot(qH, (snap) => {
      setApartments(snap.docs.map(d => ({ id: d.id, ...d.data() })) as House[]);
    });

    const unsubB = onSnapshot(qB, (snap) => {
      setBookings(snap.docs.map(d => ({ id: d.id, ...d.data() })) as Booking[]);
    });

    return () => { unsubH(); unsubB(); };
  }, [isAdmin]);

  const toggleAvailability = async (apt: House) => {
    try {
      await updateDoc(doc(db, 'houses', apt.id), {
        isAvailable: !apt.isAvailable
      });
    } catch (err) {
      console.error(err);
    }
  };

  const seedData = async () => {
    try {
      const batch = writeBatch(db);
      INITIAL_HOUSES.forEach(apt => {
        const docRef = doc(collection(db, 'houses'), apt.id);
        batch.set(docRef, apt);
      });
      await batch.commit();
      alert("Suites seeded successfully!");
    } catch (err) {
      console.error(err);
      alert("Failed to seed data.");
    }
  };
// ... rest of component updated below

  const updateBookingStatus = async (bookingId: string, status: 'confirmed' | 'cancelled') => {
    try {
      await updateDoc(doc(db, 'bookings', bookingId), { status });
    } catch (err) {
      console.error(err);
    }
  };

  if (adminLoading) return <div className="p-12 text-center italic">Verifying credentials...</div>;
  if (!isAdmin) return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center p-6 bg-red-50">
      <XCircle size={64} className="text-red-500 mb-6" />
      <h1 className="text-4xl font-serif mb-4 text-red-900">Access Denied</h1>
      <p className="text-red-700 max-w-md mb-8">
        Your account does not have administrative privileges. Please use the terminal script to promote your account if you are the system owner.
      </p>
      <button onClick={() => signOut(auth)} className="bg-red-900 text-white px-8 py-3 rounded-full font-bold uppercase tracking-widest text-xs">
        Sign Out
      </button>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#fcfcfc] flex">
      {/* Sidebar */}
      <div className="w-72 bg-[#1a1a1a] text-white p-8 flex flex-col">
        <div className="mb-12">
          <h2 className="font-serif text-3xl font-light">LuxeAdmin</h2>
          <p className="text-[10px] uppercase tracking-[0.4em] text-white/30 mt-2 font-bold font-sans">Control Center</p>
        </div>

        <div className="space-y-4 flex-1">
          <button
            onClick={() => setView('apartments')}
            className={`w-full flex items-center gap-4 px-6 py-4 rounded-2xl text-sm font-medium transition-all ${view === 'apartments' ? 'bg-white/10 text-white shadow-xl' : 'text-white/40 hover:text-white'}`}
          >
            <Home size={18} />
            Inventory
          </button>
          <button
            onClick={() => setView('bookings')}
            className={`w-full flex items-center gap-4 px-6 py-4 rounded-2xl text-sm font-medium transition-all ${view === 'bookings' ? 'bg-white/10 text-white shadow-xl' : 'text-white/40 hover:text-white'}`}
          >
            <CalendarCheck size={18} />
            Bookings
          </button>
        </div>

        <div className="space-y-4">
          <button
            onClick={seedData}
            className="w-full flex items-center gap-4 px-6 py-4 rounded-2xl text-[10px] uppercase tracking-widest font-bold text-[#5A5A40] border border-[#5A5A40]/30 hover:bg-[#5A5A40]/10 transition-all font-sans"
          >
            <Settings size={14} />
            Seed Suites
          </button>
          <button
            onClick={() => signOut(auth)}
            className="w-full flex items-center gap-4 px-6 py-4 rounded-2xl text-xs font-medium text-red-400 hover:bg-red-400/10 transition-all"
          >
            <LogOut size={14} />
            Terminate Session
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 p-12 overflow-y-auto">
        <motion.div
          key={view}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-6xl"
        >
          <div className="flex items-center justify-between mb-12">
            <h1 className="text-5xl font-serif font-light text-[#1a1a1a]">
              {view === 'apartments' ? 'Suite Management' : 'Recent Bookings'}
            </h1>
            <div className="text-right">
              <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Environment</p>
              <p className="text-sm font-medium text-[#5A5A40]">Production / Enterprise</p>
            </div>
          </div>

          {view === 'apartments' ? (
            <div className="grid grid-cols-1 gap-6">
              {apartments.length > 0 ? (
                apartments.map((apt) => (
                  <div key={apt.id} className="bg-white p-6 rounded-3xl border border-gray-100 flex items-center gap-8 shadow-sm group hover:shadow-md transition-shadow">
                    <img src={apt.imageUrl} className="w-24 h-24 rounded-2xl object-cover" referrerPolicy="no-referrer" />
                    <div className="flex-1">
                      <h3 className="font-serif text-xl mb-1">{apt.name}</h3>
                      <p className="text-xs text-gray-400 uppercase tracking-wider">{apt.location}</p>
                    </div>
                    <div className="text-right mr-8">
                      <p className="text-sm font-medium">${apt.price} / night</p>
                      <p className="text-xs text-gray-400">Dynamic Pricing Active</p>
                    </div>
                    <button
                      onClick={() => toggleAvailability(apt)}
                      className={`px-6 py-3 rounded-xl text-[10px] font-bold uppercase tracking-[0.2em] transition-all hover:scale-105 active:scale-95 ${apt.isAvailable ? 'bg-emerald-50 text-emerald-600 border border-emerald-100' : 'bg-red-50 text-red-600 border border-red-100'}`}
                    >
                      {apt.isAvailable ? 'Available' : 'Reserved'}
                    </button>
                  </div>
                ))
              ) : (
                <div className="p-24 text-center border-2 border-dashed border-gray-100 rounded-3xl">
                  <p className="text-gray-400 font-serif italic text-xl mb-6">Inventory is currently empty.</p>
                  <p className="text-xs uppercase tracking-widest text-gray-300">Seed data to begin</p>
                </div>
              )}
            </div>
          ) : (
            <div className="bg-white rounded-3xl border border-gray-100 overflow-hidden shadow-sm">
              <table className="w-full text-left">
                <thead className="bg-gray-50 border-b border-gray-100">
                  <tr>
                    <th className="px-8 py-4 text-[10px] font-bold uppercase tracking-widest text-gray-400">Guest</th>
                    <th className="px-8 py-4 text-[10px] font-bold uppercase tracking-widest text-gray-400">Property</th>
                    <th className="px-8 py-4 text-[10px] font-bold uppercase tracking-widest text-gray-400">Price</th>
                    <th className="px-8 py-4 text-[10px] font-bold uppercase tracking-widest text-gray-400">Status</th>
                    <th className="px-8 py-4 text-[10px] font-bold uppercase tracking-widest text-gray-400 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {bookings.map((booking) => (
                    <tr key={booking.id} className="group hover:bg-gray-50/50 transition-colors">
                      <td className="px-8 py-6">
                        <p className="font-medium">{booking.userName}</p>
                        <p className="text-xs text-gray-400 italic">{booking.userEmail}</p>
                      </td>
                      <td className="px-8 py-6">
                        <p className="text-sm">{(booking as any).houseName || "Unknown Property"}</p>
                      </td>
                      <td className="px-8 py-6 text-sm font-mono tracking-tighter">${booking.totalPrice}</td>
                      <td className="px-8 py-6">
                        <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-[0.1em] ${booking.status === 'confirmed' ? 'bg-emerald-50 text-emerald-600' : booking.status === 'cancelled' ? 'bg-red-50 text-red-600' : 'bg-amber-50 text-amber-600'}`}>
                          {booking.status}
                        </span>
                      </td>
                      <td className="px-8 py-6 text-right">
                        <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button onClick={() => updateBookingStatus(booking.id, 'confirmed')} className="p-2 text-emerald-600 hover:bg-emerald-50 rounded-lg" title="Confirm">
                            <CheckCircle size={14} />
                          </button>
                          <button onClick={() => updateBookingStatus(booking.id, 'cancelled')} className="p-2 text-red-600 hover:bg-red-50 rounded-lg" title="Cancel">
                            <XCircle size={14} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {bookings.length === 0 && (
                <div className="p-24 text-center">
                  <p className="text-gray-400 font-serif italic text-xl">No booking requests found.</p>
                </div>
              )}
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
