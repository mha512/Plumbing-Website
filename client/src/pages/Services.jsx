import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Search,
  Wrench,
  Droplets,
  Flame,
  Waves,
  Cpu,
  ShieldCheck,
  AlertTriangle,
  Sparkles,
  Gauge,
  Check,
  Clock,
} from 'lucide-react';
import api from '../api/client';
import { useBooking } from '../context/BookingContext';
import VfxTiltCard from '../components/VfxTiltCard';

const categories = [
  'All',
  'Emergency',
  'Pipe & Leak',
  'Drainage',
  'Heating & Boiler',
  'Smart Systems',
  'Remodeling',
];

const iconMap = {
  AlertTriangle,
  Droplets,
  Waves,
  Flame,
  Cpu,
  Wrench,
  Sparkles,
  ShieldCheck,
  Gauge,
};

export default function Services() {
  const [searchParams] = useSearchParams();
  const { openBooking } = useBooking();

  const [services, setServices] = useState([]);
  const [category, setCategory] = useState('All');
  const [search, setSearch] = useState(searchParams.get('search') || '');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchServices = async () => {
      setLoading(true);
      try {
        const res = await api.get('/services', {
          params: {
            category: category !== 'All' ? category : undefined,
            search: search.trim() || undefined,
          },
        });
        setServices(res.data.data || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchServices();
  }, [category, search]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      className="py-12 blueprint-grid-bg min-h-[80vh]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-10">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#E0F2FE] text-[#0369A1] text-xs font-bold uppercase tracking-wider">
            <Wrench className="w-3.5 h-3.5" /> Certified International Catalog
          </span>
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-[#0F172A]">
            Plumbing <span className="text-[#1D63B8]">Services</span>
          </h1>
          <p className="text-slate-600 text-sm sm:text-base">
            Every service includes thermal/acoustic diagnostics, upfront fixed pricing, and an international multi-year warranty.
          </p>
        </div>

        {/* Search + Filter Bar */}
        <div className="bg-white rounded-2xl p-4 shadow-soft border border-slate-200/80 mb-10 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search leak detection, hydro-jetting, boiler..."
              className="w-full pl-11 pr-4 py-2.5 rounded-xl bg-slate-50 text-sm text-[#0F172A] outline-none border border-slate-200 focus:border-[#1D63B8]"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-all ${
                  category === cat
                    ? 'bg-[#1D63B8] text-white shadow-sm'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Services Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="h-72 rounded-2xl bg-white/70 animate-pulse" />
            ))}
          </div>
        ) : services.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-2xl shadow-soft border border-slate-200">
            <p className="text-lg font-bold text-[#0F172A]">No matching plumbing services found.</p>
            <button
              onClick={() => {
                setCategory('All');
                setSearch('');
              }}
              className="mt-4 px-5 py-2.5 rounded-lg bg-[#F48C25] text-white text-xs font-bold"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((srv, idx) => {
              const Icon = iconMap[srv.iconName] || Wrench;
              return (
                <VfxTiltCard
                  key={srv._id}
                  className="bg-white rounded-2xl p-6 shadow-soft border border-slate-200/90 flex flex-col justify-between"
                >
                  <motion.div
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.04 }}
                  >
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-11 h-11 rounded-xl bg-[#EFF6FF] text-[#1D63B8] flex items-center justify-center">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-[#E0F2FE] text-[#0369A1]">
                        {srv.category}
                      </span>
                    </div>

                    <h3 className="font-display text-lg font-extrabold text-[#0F172A] mb-2">
                      {srv.title}
                    </h3>
                    <p className="text-xs text-slate-600 mb-5 leading-relaxed">{srv.description}</p>

                    <ul className="space-y-2 mb-6">
                      {(srv.features || []).map((feat) => (
                        <li key={feat} className="flex items-center gap-2 text-xs text-slate-700">
                          <Check className="w-4 h-4 text-[#0D9488] shrink-0" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>

                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                    <div>
                      <div className="flex items-center gap-1 text-[11px] text-slate-500">
                        <Clock className="w-3 h-3 text-[#1D63B8]" /> {srv.duration}
                      </div>
                      <div className="font-display text-xl font-extrabold text-[#0F172A]">
                        ${srv.startingPrice}
                      </div>
                    </div>
                    <button
                      onClick={() =>
                        openBooking({ serviceTitle: srv.title, price: srv.startingPrice })
                      }
                      className="vfx-sheen px-4 py-2 rounded-lg bg-[#F48C25] hover:bg-[#DF7814] text-white text-xs font-bold shadow-sm transition-all"
                    >
                      Book Now
                    </button>
                  </div>
                </VfxTiltCard>
              );
            })}
          </div>
        )}
      </div>
    </motion.div>
  );
}
