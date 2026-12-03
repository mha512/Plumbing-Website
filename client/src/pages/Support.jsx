import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, PhoneCall, ShieldCheck, ChevronDown, Truck, Headphones } from 'lucide-react';
import api from '../api/client';
import { useBooking } from '../context/BookingContext';

const faqs = [
  {
    q: 'How fast can an emergency plumber arrive?',
    a: 'Our GPS-dispatched rapid response vans arrive within 20 to 30 minutes across all 8 international metro hubs.',
  },
  {
    q: 'Do you charge hidden callout or weekend fees?',
    a: 'Never. You receive a transparent upfront estimate before any wrench turns, backed by our fixed-rate digital invoice.',
  },
  {
    q: 'Are your pipe repairs and installations insured?',
    a: 'Yes! Every job is covered by $5M international liability insurance and a 2-to-25 year workmanship & parts warranty.',
  },
  {
    q: 'How does non-invasive acoustic leak detection work?',
    a: 'We use ultrasonic sensors and infrared thermal cameras to pinpoint slab or wall leaks to the exact centimeter without breaking tiles.',
  },
];

export default function Support() {
  const { openBooking } = useBooking();
  const [trackingCode, setTrackingCode] = useState('RIK-8842');
  const [bookingResult, setBookingResult] = useState(null);
  const [trackError, setTrackError] = useState('');
  const [openFaq, setOpenFaq] = useState(0);

  const handleTrack = async (e) => {
    e.preventDefault();
    setTrackError('');
    setBookingResult(null);
    if (!trackingCode.trim()) return;
    try {
      const res = await api.get(`/bookings/${encodeURIComponent(trackingCode.trim())}`);
      setBookingResult(res.data.data);
    } catch (err) {
      setTrackError(err.response?.data?.message || 'Booking code not found.');
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      className="py-12 blueprint-grid-bg min-h-[80vh]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#E0F2FE] text-[#0369A1] text-xs font-bold uppercase tracking-wider">
            <Headphones className="w-3.5 h-3.5" /> 24/7 Dispatch &amp; Care
          </span>
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-[#0F172A]">
            Support &amp; <span className="text-[#1D63B8]">Live Tracker</span>
          </h1>
          <p className="text-slate-600 text-sm sm:text-base">
            Track your active plumber dispatch in real time or reach our 24/7 emergency command center.
          </p>
        </div>

        {/* Live Booking Tracker */}
        <div className="bg-white rounded-3xl p-7 sm:p-9 shadow-card border border-slate-200 max-w-3xl mx-auto">
          <h2 className="font-display text-2xl font-bold text-[#0F172A] mb-1.5">
            Track Live Dispatch
          </h2>
          <p className="text-xs text-slate-500 mb-5">
            Enter your booking code (try sample <code className="font-bold text-[#1D63B8]">RIK-8842</code> or any code you just booked).
          </p>

          <form onSubmit={handleTrack} className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={trackingCode}
                onChange={(e) => setTrackingCode(e.target.value)}
                placeholder="Enter Booking Code (e.g. RIK-8842)"
                className="w-full pl-11 pr-4 py-3 rounded-xl bg-slate-50 text-sm font-semibold uppercase outline-none border border-slate-200 focus:border-[#1D63B8]"
              />
            </div>
            <button
              type="submit"
              className="vfx-sheen px-6 py-3 rounded-xl bg-[#F48C25] hover:bg-[#DF7814] text-white font-bold text-sm shadow-orange"
            >
              Track Status
            </button>
          </form>

          {trackError && (
            <div className="mt-4 p-4 rounded-xl bg-red-50 text-red-700 text-sm">{trackError}</div>
          )}

          {bookingResult && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-6 p-6 rounded-2xl bg-[#EFF6FF] border border-[#BFDBFE] space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="text-xs font-bold uppercase text-slate-500">Booking Code</span>
                  <div className="font-display text-2xl font-extrabold text-[#0F172A]">
                    {bookingResult.bookingCode}
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#1D63B8] text-white text-xs font-bold">
                  <Truck className="w-4 h-4" /> {bookingResult.status}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs text-slate-700 pt-2 border-t border-blue-200">
                <div>
                  <span className="text-slate-500 block">Service</span>
                  <strong>{bookingResult.serviceTitle}</strong>
                </div>
                <div>
                  <span className="text-slate-500 block">Assigned Engineer</span>
                  <strong>{bookingResult.plumberName}</strong>
                </div>
                <div>
                  <span className="text-slate-500 block">Location &amp; Quote</span>
                  <strong>
                    {bookingResult.city} · ${bookingResult.estimatedPrice}
                  </strong>
                </div>
              </div>
            </motion.div>
          )}
        </div>

        {/* Emergency Cards + FAQ */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-5">
            <div className="bg-[#132B4C] text-white rounded-3xl p-7 space-y-4 shadow-card">
              <div className="w-11 h-11 rounded-xl bg-[#C82828] flex items-center justify-center">
                <PhoneCall className="w-5 h-5" />
              </div>
              <h3 className="font-display text-2xl font-bold">24/7 Emergency Hotline</h3>
              <p className="text-sm text-slate-300">
                Burst pipe, gas-water boiler fault, or flooding? Our live master engineers answer in under 15 seconds.
              </p>
              <div className="font-display text-2xl font-extrabold text-[#F48C25]">
                +1 (800) 745-3377
              </div>
              <button
                onClick={() =>
                  openBooking({ serviceTitle: '24/7 Emergency Burst Pipe Repair', price: 119 })
                }
                className="vfx-sheen w-full py-3 rounded-xl bg-[#F48C25] hover:bg-[#DF7814] text-white font-bold text-sm"
              >
                Trigger Emergency Dispatch
              </button>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-soft border border-slate-200 flex items-center gap-4">
              <ShieldCheck className="w-10 h-10 text-[#0D9488] shrink-0" />
              <div>
                <h4 className="font-display font-bold text-[#0F172A]">100% Satisfaction Guarantee</h4>
                <p className="text-xs text-slate-500">
                  If any issue recurs within warranty, we re-dispatch at zero cost.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-3">
            <h3 className="font-display text-2xl font-bold text-[#0F172A] mb-4">
              Frequently Asked Questions
            </h3>
            {faqs.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="w-full px-6 py-4 flex items-center justify-between text-left font-display font-bold text-sm sm:text-base text-[#0F172A]"
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#1D63B8] transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="px-6 pb-4 text-sm text-slate-600 leading-relaxed"
                      >
                        {item.a}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
