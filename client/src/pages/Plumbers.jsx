import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Star, Award, Briefcase, CheckCircle2, Search, UserPlus } from 'lucide-react';
import api from '../api/client';
import { useBooking } from '../context/BookingContext';
import VfxTiltCard from '../components/VfxTiltCard';

export default function Plumbers() {
  const { openBooking } = useBooking();
  const [plumbers, setPlumbers] = useState([]);
  const [search, setSearch] = useState('');
  const [appForm, setAppForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    city: 'London',
    experienceYears: 5,
    specialty: 'Master Pipefitter',
    licenseNumber: '',
  });
  const [appSubmitted, setAppSubmitted] = useState(false);

  useEffect(() => {
    const fetchPlumbers = async () => {
      try {
        const res = await api.get('/plumbers', {
          params: { search: search.trim() || undefined },
        });
        setPlumbers(res.data.data || []);
      } catch (err) {
        console.error(err);
      }
    };
    fetchPlumbers();
  }, [search]);

  const handleApply = async (e) => {
    e.preventDefault();
    try {
      await api.post('/applications', appForm);
      setAppSubmitted(true);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      className="py-12 blueprint-grid-bg min-h-[80vh]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#E0F2FE] text-[#0369A1] text-xs font-bold uppercase tracking-wider">
              <Award className="w-3.5 h-3.5" /> Vetted Master Engineers
            </span>
            <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-[#0F172A] mt-3">
              Our Certified <span className="text-[#1D63B8]">Plumbers</span>
            </h1>
          </div>

          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search name, city, specialty..."
              className="w-full pl-11 pr-4 py-3 rounded-xl bg-white text-sm shadow-soft outline-none border border-slate-200 focus:border-[#1D63B8]"
            />
          </div>
        </div>

        {/* Plumbers Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {plumbers.map((p, idx) => (
            <VfxTiltCard
              key={p._id}
              className="bg-white rounded-2xl p-4 shadow-soft border border-slate-200/90 flex flex-col justify-between"
            >
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.04 }}
              >
                <div className="relative h-44 rounded-xl overflow-hidden bg-slate-100 mb-3.5">
                  <img
                    src={p.avatar}
                    alt={p.name}
                    className="w-full h-full object-cover object-top"
                  />
                  <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-full bg-white/95 text-[11px] font-bold text-[#0F172A] flex items-center gap-1 shadow-sm">
                    <Star className="w-3 h-3 fill-[#F48C25] text-[#F48C25]" />
                    {p.reviewsCount}
                  </span>
                  <span className="absolute top-2.5 right-2.5 px-2.5 py-0.5 rounded-full bg-[#EFF6FF]/95 text-[11px] font-bold text-[#1D63B8] shadow-sm">
                    {p.city}
                  </span>
                </div>

                <h3 className="font-display text-base font-extrabold text-[#0F172A]">{p.name}</h3>
                <p className="text-xs font-semibold text-[#1D63B8] mb-2">{p.specialty}</p>
                <p className="text-xs text-slate-600 leading-relaxed mb-3">{p.bio}</p>

                <div className="flex flex-wrap gap-1.5 mb-4">
                  {(p.certifications || []).map((cert) => (
                    <span
                      key={cert}
                      className="px-2 py-0.5 rounded-md bg-slate-100 text-[10px] font-semibold text-slate-700"
                    >
                      {cert}
                    </span>
                  ))}
                </div>
              </motion.div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-slate-500 flex items-center gap-1">
                    <Briefcase className="w-3 h-3 text-[#1D63B8]" /> {p.completedJobs} jobs
                  </span>
                  <div className="font-display text-lg font-extrabold text-[#0F172A]">
                    ${p.startingPrice}
                  </div>
                </div>
                <button
                  onClick={() =>
                    openBooking({
                      plumberName: p.name,
                      serviceTitle: p.specialty,
                      price: p.startingPrice,
                    })
                  }
                  className="vfx-sheen px-4 py-1.5 rounded-lg bg-[#F48C25] hover:bg-[#DF7814] text-white text-xs font-bold shadow-sm"
                >
                  Book
                </button>
              </div>
            </VfxTiltCard>
          ))}
        </div>

        {/* Become A Certified Plumber */}
        <section className="bg-[#132B4C] text-white rounded-3xl p-8 sm:p-10 shadow-card grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 space-y-4">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0D9488] text-white text-[11px] font-bold uppercase tracking-wider">
              <UserPlus className="w-3.5 h-3.5" /> Join Our Global Network
            </span>
            <h2 className="font-display text-3xl font-extrabold">
              Become A Rikder Master Plumber
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              Earn top international rates, receive automated dispatch jobs in your metro zone, and get equipped with acoustic &amp; thermal diagnostic kits.
            </p>
            <ul className="space-y-2 text-xs text-slate-200">
              {[
                'Weekly instant payouts & zero lead fees',
                'Full insurance & branded rapid-response van',
                'Flexible shift scheduling across 8 global hubs',
              ].map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#0D9488]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-7">
            {appSubmitted ? (
              <div className="bg-[#1A365D] border border-white/15 rounded-2xl p-8 text-center space-y-3">
                <CheckCircle2 className="w-12 h-12 text-[#0D9488] mx-auto" />
                <h3 className="font-display text-2xl font-bold">Application Received!</h3>
                <p className="text-sm text-slate-300">
                  Our regional onboarding lead will verify your license and reach out within 24 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleApply} className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <input
                  required
                  type="text"
                  placeholder="Full Name"
                  value={appForm.fullName}
                  onChange={(e) => setAppForm({ ...appForm, fullName: e.target.value })}
                  className="px-4 py-3 rounded-xl bg-white text-[#0F172A] text-sm outline-none"
                />
                <input
                  required
                  type="email"
                  placeholder="Email Address"
                  value={appForm.email}
                  onChange={(e) => setAppForm({ ...appForm, email: e.target.value })}
                  className="px-4 py-3 rounded-xl bg-white text-[#0F172A] text-sm outline-none"
                />
                <input
                  required
                  type="tel"
                  placeholder="Phone Number"
                  value={appForm.phone}
                  onChange={(e) => setAppForm({ ...appForm, phone: e.target.value })}
                  className="px-4 py-3 rounded-xl bg-white text-[#0F172A] text-sm outline-none"
                />
                <input
                  required
                  type="text"
                  placeholder="Plumbing License #"
                  value={appForm.licenseNumber}
                  onChange={(e) => setAppForm({ ...appForm, licenseNumber: e.target.value })}
                  className="px-4 py-3 rounded-xl bg-white text-[#0F172A] text-sm outline-none"
                />
                <input
                  type="text"
                  placeholder="City"
                  value={appForm.city}
                  onChange={(e) => setAppForm({ ...appForm, city: e.target.value })}
                  className="px-4 py-3 rounded-xl bg-white text-[#0F172A] text-sm outline-none"
                />
                <input
                  type="number"
                  min="1"
                  placeholder="Years Experience"
                  value={appForm.experienceYears}
                  onChange={(e) => setAppForm({ ...appForm, experienceYears: e.target.value })}
                  className="px-4 py-3 rounded-xl bg-white text-[#0F172A] text-sm outline-none"
                />
                <button
                  type="submit"
                  className="vfx-sheen sm:col-span-2 py-3.5 rounded-xl bg-[#F48C25] hover:bg-[#DF7814] text-white font-bold text-sm shadow-orange"
                >
                  Submit Master Plumber Application
                </button>
              </form>
            )}
          </div>
        </section>
      </div>
    </motion.div>
  );
}
