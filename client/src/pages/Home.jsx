import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Star,
  ChevronRight,
  ChevronLeft,
  Search,
  PhoneCall,
  AlertCircle,
  Users,
  Award,
  Wrench,
  Droplets,
  Waves,
  Flame,
  Cpu,
  Gauge,
  CheckCircle2,
  ArrowRight,
  Globe,
} from 'lucide-react';
import api from '../api/client';
import { useBooking } from '../context/BookingContext';
import VfxTiltCard from '../components/VfxTiltCard';

export default function Home() {
  const navigate = useNavigate();
  const { openBooking } = useBooking();

  const [searchQuery, setSearchQuery] = useState('');
  const [plumbers, setPlumbers] = useState([]);
  const [slideIdx, setSlideIdx] = useState(0);

  // Instant Quote Estimator state
  const [estForm, setEstForm] = useState({
    basePrice: 89,
    propertyType: 'Residential',
    urgency: 'Standard',
    floors: 1,
  });
  const [estimate, setEstimate] = useState({
    minEstimate: 89,
    maxEstimate: 109,
    sla: 'Scheduled Slot',
  });

  useEffect(() => {
    const fetchPlumbers = async () => {
      try {
        const res = await api.get('/plumbers');
        setPlumbers(res.data.data || []);
      } catch (err) {
        console.error('Failed to load plumbers:', err);
      }
    };
    fetchPlumbers();
  }, []);

  useEffect(() => {
    const runEstimate = async () => {
      try {
        const res = await api.post('/estimate', estForm);
        setEstimate(res.data.data);
      } catch {
        // silent fallback
      }
    };
    runEstimate();
  }, [estForm]);

  const handleHeroSearch = (e) => {
    e.preventDefault();
    navigate(
      `/services${searchQuery.trim() ? `?search=${encodeURIComponent(searchQuery.trim())}` : ''}`
    );
  };

  const visiblePlumbers = plumbers.slice(slideIdx, slideIdx + 4);
  const canPrev = slideIdx > 0;
  const canNext = slideIdx + 4 < plumbers.length;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      {/* 1. HERO SECTION */}
      <section className="hero-clean-bg pt-10 pb-14 lg:pt-14 lg:pb-16 border-b border-slate-100 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Column */}
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.55 }}
              className="lg:col-span-6 space-y-5"
            >
              {/* Review Pill */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-slate-200 shadow-sm">
                <div className="flex items-center gap-0.5 text-[#F48C25]">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-[#F48C25]" />
                  ))}
                </div>
                <span className="text-xs font-bold text-[#0F172A]">(4.9K) Customer Reviews</span>
              </div>

              {/* Headline */}
              <h1 className="font-display text-4xl sm:text-5xl lg:text-[54px] font-extrabold leading-[1.08] tracking-tight text-[#0F172A]">
                <span className="text-[#1D63B8]">Professional</span> Plumbing
                <br />
                Services.
              </h1>

              {/* Subtitle */}
              <p className="text-slate-600 text-sm sm:text-base max-w-lg leading-relaxed">
                Precision ultrasonic leak detection, 4000 PSI hydro-jetting and 24/7 emergency pipe dispatch by certified master engineers.
              </p>

              {/* Search Bar + Discover & Book -> */}
              <form
                onSubmit={handleHeroSearch}
                className="bg-white border border-slate-200 rounded-xl p-1.5 shadow-soft flex flex-col sm:flex-row items-stretch sm:items-center gap-2 max-w-xl"
              >
                <div className="flex items-center gap-2.5 flex-1 pl-3">
                  <Search className="w-4 h-4 text-slate-400 shrink-0" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Enter your service or zip code"
                    className="w-full py-2 text-sm text-[#0F172A] placeholder-slate-400 outline-none bg-transparent"
                  />
                </div>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="vfx-sheen px-5 py-2.5 rounded-lg bg-[#F48C25] hover:bg-[#DF7814] text-white font-bold text-xs shadow-orange flex items-center justify-center gap-2 shrink-0"
                >
                  <span>Discover &amp; Book</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </motion.button>
              </form>

              {/* Emergency Alert Strip */}
              <div className="bg-[#FEF2F2] border border-[#FECACA] rounded-xl px-4 py-2.5 flex flex-wrap items-center justify-between gap-3 max-w-xl">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#991B1B]">
                  <AlertCircle className="w-4 h-4 text-[#C82828] shrink-0" />
                  <span>Burst pipe? 24/7 emergency help in 25 mins</span>
                </div>
                <a
                  href="tel:+18007453377"
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#C82828] hover:bg-[#A61E1E] text-white text-xs font-bold transition-colors"
                >
                  <PhoneCall className="w-3 h-3" />
                  <span>Call Now</span>
                </a>
              </div>
            </motion.div>

            {/* Right Column — Circular Portrait + 3 Floating White Cards */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-6 relative flex justify-center items-center py-6"
            >
              {/* Circular Soft Blue Frame */}
              <div className="relative w-72 h-72 sm:w-[340px] sm:h-[340px] rounded-full bg-gradient-to-b from-[#DBEAFE] to-[#EFF6FF] border-[6px] border-white shadow-card overflow-hidden flex items-center justify-center">
                <img
                  src="/images/hero-plumber.jpg"
                  alt="Rikder Certified Master Plumber"
                  className="w-full h-full object-cover object-top"
                />
              </div>

              {/* Floating Card 1: Top Left 4.9k Rating */}
              <motion.div
                initial={{ opacity: 0, y: -12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="animate-float-slow absolute top-4 left-2 sm:left-10 bg-white rounded-2xl px-3.5 py-2.5 shadow-card border border-slate-100 flex items-center gap-2.5"
              >
                <div className="w-8 h-8 rounded-xl bg-orange-50 text-[#F48C25] flex items-center justify-center">
                  <Star className="w-4 h-4 fill-[#F48C25]" />
                </div>
                <div className="leading-tight">
                  <div className="font-display text-xs font-extrabold text-[#0F172A]">4.9k Rating</div>
                  <div className="text-[10px] text-slate-500">Verified Reviews</div>
                </div>
              </motion.div>

              {/* Floating Card 2: Bottom Left 5.8k Total Clients */}
              <motion.div
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 }}
                className="animate-float-reverse absolute bottom-8 left-0 sm:left-6 bg-white rounded-2xl px-3.5 py-2.5 shadow-card border border-slate-100 flex items-center gap-2.5"
              >
                <div className="w-8 h-8 rounded-xl bg-blue-50 text-[#1D63B8] flex items-center justify-center">
                  <Users className="w-4 h-4" />
                </div>
                <div className="leading-tight">
                  <div className="font-display text-xs font-extrabold text-[#0F172A]">
                    5.8k Total Clients
                  </div>
                  <div className="text-[10px] text-slate-500">Residential &amp; Commercial</div>
                </div>
              </motion.div>

              {/* Floating Card 3: Bottom Right 12+ Master Pros */}
              <motion.div
                initial={{ opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 }}
                className="animate-float-slow absolute bottom-2 right-0 sm:right-6 bg-white rounded-2xl px-3.5 py-2.5 shadow-card border border-slate-100 flex items-center gap-2.5"
              >
                <div className="w-8 h-8 rounded-xl bg-teal-50 text-[#0D9488] flex items-center justify-center">
                  <Award className="w-4 h-4" />
                </div>
                <div className="leading-tight">
                  <div className="font-display text-xs font-extrabold text-[#0F172A]">
                    12+ Master Pros
                  </div>
                  <div className="text-[10px] text-slate-500">Our Service Plumbers</div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. TOP 10 SERVICE PLUMBERS */}
      <section className="py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-widest text-[#1D63B8]">
                01 / DISPATCH READY
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0F172A] mt-1">
                Top 10 Service Plumbers
              </h2>
              <p className="text-xs text-slate-500 mt-1">Vetted master engineers ready to dispatch</p>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => canPrev && setSlideIdx(slideIdx - 1)}
                  disabled={!canPrev}
                  className={`w-8 h-8 rounded-full border flex items-center justify-center transition-all ${
                    canPrev
                      ? 'bg-white border-slate-200 text-[#0F172A] hover:border-[#1D63B8]'
                      : 'bg-slate-50 border-slate-100 text-slate-300 cursor-not-allowed'
                  }`}
                  aria-label="Previous plumbers"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={() => canNext && setSlideIdx(slideIdx + 1)}
                  disabled={!canNext}
                  className={`w-8 h-8 rounded-full border flex items-center justify-center transition-all ${
                    canNext
                      ? 'bg-white border-slate-200 text-[#0F172A] hover:border-[#1D63B8]'
                      : 'bg-slate-50 border-slate-100 text-slate-300 cursor-not-allowed'
                  }`}
                  aria-label="Next plumbers"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
              <button
                onClick={() => navigate('/plumbers')}
                className="inline-flex items-center gap-1 text-xs font-bold text-[#1D63B8] hover:underline"
              >
                View All Engineers <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {visiblePlumbers.map((p, idx) => (
              <VfxTiltCard
                key={p._id}
                className="bg-white rounded-2xl border border-slate-200/90 p-3.5 shadow-soft hover:shadow-card transition-all"
              >
                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.06 }}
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

                  <h3 className="font-display font-bold text-base text-[#0F172A] truncate">
                    {p.name}
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5 mb-3">{p.specialty}</p>

                  <div className="pt-2.5 border-t border-slate-100 flex items-center justify-between">
                    <div>
                      <span className="block text-[9px] font-bold uppercase tracking-wider text-slate-400">
                        STARTING AT
                      </span>
                      <span className="font-display text-lg font-extrabold text-[#0F172A]">
                        ${p.startingPrice}
                      </span>
                    </div>
                    <button
                      onClick={() =>
                        openBooking({
                          plumberName: p.name,
                          serviceTitle: p.specialty,
                          price: p.startingPrice,
                        })
                      }
                      className="vfx-sheen px-4 py-1.5 rounded-lg bg-[#F48C25] hover:bg-[#DF7814] text-white text-xs font-bold shadow-sm transition-colors"
                    >
                      Book
                    </button>
                  </div>
                </motion.div>
              </VfxTiltCard>
            ))}
          </div>
        </div>
      </section>

      {/* 3. PRECISION PLUMBING SOLUTIONS — Bento Grid on Blueprint Background */}
      <section className="blueprint-grid-bg py-16 border-y border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-9">
            <div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E0F2FE] text-[#0369A1] text-[11px] font-bold">
                <Globe className="w-3 h-3" /> International Standards
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0F172A] mt-2.5">
                Precision Plumbing Solutions
              </h2>
            </div>
            <button
              onClick={() => navigate('/services')}
              className="inline-flex items-center gap-1 text-xs font-bold text-[#1D63B8] hover:underline"
            >
              Explore All Services <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Row 1: Featured 2-Col Split Card + 1-Col Card */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {/* Featured Split Card */}
            <VfxTiltCard className="lg:col-span-2 bg-white rounded-2xl border border-slate-200/90 shadow-soft overflow-hidden grid grid-cols-1 sm:grid-cols-2">
              <div className="relative min-h-[220px] bg-slate-200">
                <img
                  src="/images/plumber-2.jpg"
                  alt="24/7 Emergency Burst Pipe Repair"
                  className="w-full h-full object-cover"
                />
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white/95 border border-red-200 text-[#C82828] text-[11px] font-bold shadow-sm">
                  SLA: 25 mins
                </span>
              </div>

              <div className="p-6 flex flex-col justify-between">
                <div>
                  <div className="w-9 h-9 rounded-lg bg-[#EFF6FF] text-[#1D63B8] flex items-center justify-center mb-4">
                    <Wrench className="w-4 h-4" />
                  </div>
                  <h3 className="font-display text-lg font-extrabold text-[#0F172A] leading-snug mb-2">
                    24/7 Emergency Burst Pipe Repair
                  </h3>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    Rapid shutoff, pressurized copper or PEX replacement, and ultrasonic moisture check.
                  </p>
                </div>

                <div className="pt-5 mt-5 border-t border-slate-100 flex items-center justify-between">
                  <div>
                    <span className="block text-[9px] font-bold uppercase tracking-wider text-slate-400">
                      STARTING AT
                    </span>
                    <span className="font-display text-xl font-extrabold text-[#0F172A]">$119</span>
                  </div>
                  <button
                    onClick={() =>
                      openBooking({ serviceTitle: '24/7 Emergency Burst Pipe Repair', price: 119 })
                    }
                    className="vfx-sheen px-4 py-2 rounded-lg bg-[#F48C25] hover:bg-[#DF7814] text-white text-xs font-bold shadow-sm"
                  >
                    Book Now
                  </button>
                </div>
              </div>
            </VfxTiltCard>

            {/* Right Card: Hydro-Jetting */}
            <VfxTiltCard className="bg-white rounded-2xl border border-slate-200/90 p-6 shadow-soft flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-9 h-9 rounded-lg bg-[#ECFEFF] text-[#0891B2] flex items-center justify-center">
                    <Droplets className="w-4 h-4" />
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-[#ECFEFF] text-[#0891B2] text-[11px] font-bold">
                    SLA: 45 mins
                  </span>
                </div>
                <h3 className="font-display text-base font-extrabold text-[#0F172A] mb-2">
                  Hydro-Jetting &amp; Main Drain Clearing
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  4000 PSI high-pressure scouring for stubborn root and grease blockages.
                </p>
              </div>
              <div className="pt-5 mt-5 border-t border-slate-100 flex items-center justify-between">
                <span className="font-display text-xl font-extrabold text-[#0F172A]">$149</span>
                <button
                  onClick={() =>
                    openBooking({ serviceTitle: 'Hydro-Jetting & Main Drain Clearing', price: 149 })
                  }
                  className="vfx-sheen px-4 py-2 rounded-lg bg-[#F48C25] hover:bg-[#DF7814] text-white text-xs font-bold shadow-sm"
                >
                  Book Now
                </button>
              </div>
            </VfxTiltCard>
          </div>

          {/* Row 2: 3 Equal Bento Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-5">
            {[
              {
                icon: Waves,
                sla: 'SLA: 40 mins',
                title: 'Smart Leak & Acoustic Pipe Diagnostics',
                desc: 'Non-invasive thermal and acoustics mapping behind walls and slabs.',
                price: 89,
              },
              {
                icon: Flame,
                sla: 'SLA: 60 mins',
                title: 'Tankless Water Heater & Boiler Pro',
                desc: 'High-efficiency descaling, thermostat calibration, and full unit installs.',
                price: 189,
              },
              {
                icon: Cpu,
                sla: 'SLA: Same Day',
                title: 'Smart Home Auto-Shutoff Valve Setup',
                desc: 'Wi-Fi enabled ultrasonic main-line shutoff valves with mobile alerts.',
                price: 249,
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <VfxTiltCard
                  key={item.title}
                  className="bg-white rounded-2xl border border-slate-200/90 p-6 shadow-soft flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-9 h-9 rounded-lg bg-[#EFF6FF] text-[#1D63B8] flex items-center justify-center">
                        <Icon className="w-4 h-4" />
                      </div>
                      <span className="px-2.5 py-1 rounded-full bg-[#EFF6FF] text-[#1D63B8] text-[11px] font-bold">
                        {item.sla}
                      </span>
                    </div>
                    <h3 className="font-display text-base font-extrabold text-[#0F172A] mb-2">
                      {item.title}
                    </h3>
                    <p className="text-xs text-slate-500 leading-relaxed">{item.desc}</p>
                  </div>
                  <div className="pt-5 mt-5 border-t border-slate-100 flex items-center justify-between">
                    <span className="font-display text-xl font-extrabold text-[#0F172A]">
                      ${item.price}
                    </span>
                    <button
                      onClick={() => openBooking({ serviceTitle: item.title, price: item.price })}
                      className="vfx-sheen px-4 py-2 rounded-lg bg-[#F48C25] hover:bg-[#DF7814] text-white text-xs font-bold shadow-sm"
                    >
                      Book Now
                    </button>
                  </div>
                </VfxTiltCard>
              );
            })}
          </div>

          {/* Row 3: Full-Width Horizontal Bar Card */}
          <VfxTiltCard className="mt-5 bg-white rounded-2xl border border-slate-200/90 p-5 shadow-soft flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-[#EFF6FF] text-[#1D63B8] flex items-center justify-center shrink-0">
                <Wrench className="w-5 h-5" />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <h3 className="font-display text-base font-extrabold text-[#0F172A]">
                    Whole-Home Copper &amp; PEX Repiping
                  </h3>
                  <span className="px-2.5 py-0.5 rounded-full bg-[#EFF6FF] text-[#1D63B8] text-[11px] font-bold">
                    SLA: Scheduled
                  </span>
                </div>
                <p className="text-xs text-slate-500 mt-1">
                  Complete architectural pipe replacement with 25-year engineering warranty.
                </p>
              </div>
            </div>
            <div className="flex items-center gap-4 self-end sm:self-center shrink-0">
              <span className="font-display text-xl font-extrabold text-[#0F172A]">$499</span>
              <button
                onClick={() =>
                  openBooking({ serviceTitle: 'Whole-Home Copper & PEX Repiping', price: 499 })
                }
                className="vfx-sheen px-5 py-2 rounded-lg bg-[#F48C25] hover:bg-[#DF7814] text-white text-xs font-bold shadow-sm"
              >
                Book Now
              </button>
            </div>
          </VfxTiltCard>
        </div>
      </section>

      {/* 4. INSTANT PLUMBING COST ESTIMATOR — Dark Navy Card */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#132B4C] rounded-3xl p-7 sm:p-10 text-white grid grid-cols-1 lg:grid-cols-12 gap-8 items-center shadow-card">
            <div className="lg:col-span-7 space-y-5">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0D9488] text-white text-[10px] font-bold uppercase tracking-wider">
                ● LIVE PRICING ENGINE
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold">
                Instant Plumbing Cost Estimator
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] text-slate-300 mb-1.5">Property Type</label>
                  <select
                    value={estForm.propertyType}
                    onChange={(e) => setEstForm({ ...estForm, propertyType: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white text-[#0F172A] font-medium text-xs outline-none"
                  >
                    <option value="Residential">Residential Home</option>
                    <option value="Villa / Estate">Villa / Estate</option>
                    <option value="Commercial">Commercial</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] text-slate-300 mb-1.5">Urgency Tier</label>
                  <select
                    value={estForm.urgency}
                    onChange={(e) => setEstForm({ ...estForm, urgency: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white text-[#0F172A] font-medium text-xs outline-none"
                  >
                    <option value="Standard">Standard (Scheduled)</option>
                    <option value="Same-Day">Same-Day Priority</option>
                    <option value="Emergency 30-Min">Emergency 30-Min</option>
                  </select>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between text-[11px] mb-1.5">
                  <span className="text-slate-300">Floors / Zones</span>
                  <span className="font-bold text-[#38BDF8]">
                    {estForm.floors} {estForm.floors === 1 ? 'Zone' : 'Zones'}
                  </span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="6"
                  value={estForm.floors}
                  onChange={(e) => setEstForm({ ...estForm, floors: Number(e.target.value) })}
                  className="w-full accent-[#F48C25] cursor-pointer"
                />
              </div>

              <div className="flex flex-wrap gap-5 text-xs text-slate-300 pt-1">
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#0D9488]" /> No Hidden Callout Fees
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#0D9488]" /> Upfront Digital Invoice
                </span>
              </div>
            </div>

            <div className="lg:col-span-5 bg-[#1A365D] border border-white/10 rounded-2xl p-7 text-center space-y-4">
              <Gauge className="w-10 h-10 text-[#38BDF8] mx-auto" />
              <div className="text-[10px] font-bold uppercase tracking-widest text-slate-300">
                ESTIMATED RANGE ({estimate.sla})
              </div>
              <div className="font-display text-4xl font-extrabold text-white">
                ${estimate.minEstimate} – ${estimate.maxEstimate}
              </div>
              <button
                onClick={() => openBooking({ price: estimate.minEstimate })}
                className="vfx-sheen w-full py-3 rounded-xl bg-[#F48C25] hover:bg-[#DF7814] text-white font-bold text-xs shadow-orange flex items-center justify-center gap-2 transition-all"
              >
                <span>Lock This Quote &amp; Book</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </motion.div>
  );
}
