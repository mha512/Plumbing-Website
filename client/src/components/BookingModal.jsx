import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle2, Sparkles, Clock, ShieldCheck, Copy } from 'lucide-react';
import { useBooking } from '../context/BookingContext';
import api from '../api/client';

const serviceOptions = [
  '24/7 Emergency Burst Pipe Repair',
  'Hydro-Jetting & Main Drain Clearing',
  'Smart Leak & Acoustic Pipe Diagnostics',
  'Tankless Water Heater & Boiler Pro',
  'Smart Home Auto-Shutoff Valve Setup',
  'Whole-Home Copper & PEX Repiping',
  'Luxury Bathroom & Fixture Remodel',
];

const cities = ['London', 'New York', 'Dubai', 'Toronto', 'Singapore', 'Berlin', 'Sydney', 'Lahore'];

export default function BookingModal() {
  const { isOpen, closeBooking, selectedService, selectedPlumber, estimatedPrice } = useBooking();

  const [form, setForm] = useState({
    customerName: '',
    customerPhone: '',
    customerEmail: '',
    address: '',
    city: 'London',
    serviceTitle: selectedService,
    plumberName: selectedPlumber,
    urgency: 'Standard',
    scheduledDate: new Date().toISOString().split('T')[0],
    notes: '',
  });

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [confirmed, setConfirmed] = useState(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setForm((prev) => ({
      ...prev,
      serviceTitle: selectedService || prev.serviceTitle,
      plumberName: selectedPlumber || prev.plumberName,
    }));
  }, [selectedService, selectedPlumber, isOpen]);

  const finalPrice =
    form.urgency === 'Emergency 30-Min'
      ? Math.round(estimatedPrice * 1.35)
      : form.urgency === 'Same-Day'
      ? Math.round(estimatedPrice * 1.15)
      : estimatedPrice;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      const res = await api.post('/bookings', {
        ...form,
        estimatedPrice: finalPrice,
      });
      setConfirmed(res.data.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to confirm booking. Please check your details.');
    } finally {
      setSubmitting(false);
    }
  };

  const resetAndClose = () => {
    setConfirmed(null);
    setError('');
    closeBooking();
  };

  const copyCode = () => {
    if (!confirmed?.bookingCode) return;
    navigator.clipboard.writeText(confirmed.bookingCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0F2342]/65 backdrop-blur-sm"
          onClick={resetAndClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 20 }}
            transition={{ type: 'spring', stiffness: 320, damping: 26 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl bg-white rounded-3xl shadow-card overflow-hidden border border-slate-200"
          >
            {/* Navy Header */}
            <div className="bg-[#132B4C] px-6 py-5 flex items-center justify-between text-white">
              <div>
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#F48C25]">
                  <Sparkles className="w-3.5 h-3.5" /> Instant International Dispatch
                </div>
                <h3 className="font-display text-xl font-bold mt-0.5">
                  {confirmed ? 'Dispatch Confirmed!' : 'Book Certified Plumber'}
                </h3>
              </div>
              <button
                onClick={resetAndClose}
                className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {confirmed ? (
              <div className="p-7 text-center space-y-5">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 18 }}
                  className="w-16 h-16 mx-auto rounded-full bg-blue-50 flex items-center justify-center text-[#1D63B8]"
                >
                  <CheckCircle2 className="w-10 h-10" />
                </motion.div>
                <div>
                  <h4 className="font-display text-2xl font-bold text-[#0F172A]">
                    Your Master Plumber is Locked In!
                  </h4>
                  <p className="text-sm text-slate-600 mt-1">
                    Assigned: <span className="font-semibold text-[#0F172A]">{confirmed.plumberName}</span>
                  </p>
                </div>

                <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 flex items-center justify-between">
                  <div className="text-left">
                    <span className="text-xs uppercase tracking-wider text-slate-500 font-semibold">
                      Live Tracking Code
                    </span>
                    <div className="font-display text-2xl font-extrabold text-[#1D63B8]">
                      {confirmed.bookingCode}
                    </div>
                  </div>
                  <button
                    onClick={copyCode}
                    className="px-3.5 py-2 rounded-xl bg-white border border-slate-200 text-xs font-semibold text-[#0F172A] hover:bg-slate-100 flex items-center gap-1.5"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    {copied ? 'Copied!' : 'Copy'}
                  </button>
                </div>

                <p className="text-xs text-slate-500">
                  Use this code anytime on the <strong>Support &amp; Tracker</strong> page to track live dispatch status.
                </p>

                <button
                  onClick={resetAndClose}
                  className="w-full py-3 rounded-xl bg-[#F48C25] hover:bg-[#DF7814] text-white font-bold transition-colors"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[78vh] overflow-y-auto">
                {error && (
                  <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm">
                    {error}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Full Name *</label>
                    <input
                      required
                      type="text"
                      placeholder="Johnathan Vance"
                      value={form.customerName}
                      onChange={(e) => setForm({ ...form, customerName: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-[#1D63B8] focus:ring-2 focus:ring-[#1D63B8]/20 outline-none text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Phone Number *</label>
                    <input
                      required
                      type="tel"
                      placeholder="+44 7700 900123"
                      value={form.customerPhone}
                      onChange={(e) => setForm({ ...form, customerPhone: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-[#1D63B8] focus:ring-2 focus:ring-[#1D63B8]/20 outline-none text-sm"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Service *</label>
                    <select
                      value={form.serviceTitle}
                      onChange={(e) => setForm({ ...form, serviceTitle: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-[#1D63B8] outline-none text-sm bg-white"
                    >
                      {serviceOptions.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Metro Hub *</label>
                    <select
                      value={form.city}
                      onChange={(e) => setForm({ ...form, city: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-[#1D63B8] outline-none text-sm bg-white"
                    >
                      {cities.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Street Address *</label>
                  <input
                    required
                    type="text"
                    placeholder="221B Baker Street, Suite 4"
                    value={form.address}
                    onChange={(e) => setForm({ ...form, address: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-[#1D63B8] focus:ring-2 focus:ring-[#1D63B8]/20 outline-none text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">Urgency &amp; SLA</label>
                  <div className="grid grid-cols-3 gap-2.5">
                    {['Standard', 'Same-Day', 'Emergency 30-Min'].map((u) => (
                      <button
                        type="button"
                        key={u}
                        onClick={() => setForm({ ...form, urgency: u })}
                        className={`py-2 px-2 rounded-xl text-xs font-semibold border transition-all ${
                          form.urgency === u
                            ? 'bg-[#1D63B8] text-white border-[#1D63B8] shadow-sm'
                            : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-[#1D63B8]'
                        }`}
                      >
                        {u}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Preferred Date</label>
                    <input
                      type="date"
                      value={form.scheduledDate}
                      onChange={(e) => setForm({ ...form, scheduledDate: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-[#1D63B8] outline-none text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Preferred Plumber</label>
                    <input
                      type="text"
                      value={form.plumberName}
                      onChange={(e) => setForm({ ...form, plumberName: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-sm text-slate-700"
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between bg-slate-50 rounded-2xl p-4 border border-slate-200">
                  <div className="flex items-center gap-2 text-xs text-slate-600">
                    <Clock className="w-4 h-4 text-[#1D63B8]" />
                    <span>Upfront Estimate</span>
                  </div>
                  <div className="font-display text-2xl font-extrabold text-[#0F172A]">
                    ${finalPrice}
                  </div>
                </div>

                <button
                  disabled={submitting}
                  type="submit"
                  className="vfx-sheen w-full py-3.5 rounded-xl bg-[#F48C25] hover:bg-[#DF7814] text-white font-bold text-sm shadow-orange transition-all disabled:opacity-60 flex items-center justify-center gap-2"
                >
                  <ShieldCheck className="w-4 h-4" />
                  {submitting ? 'Dispatching...' : 'Confirm & Dispatch Plumber'}
                </button>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
