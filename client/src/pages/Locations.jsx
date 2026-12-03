import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Clock, Users, Globe, Search } from 'lucide-react';
import api from '../api/client';
import { useBooking } from '../context/BookingContext';
import VfxTiltCard from '../components/VfxTiltCard';

const regions = ['All', 'Europe', 'North America', 'Middle East', 'Asia Pacific'];

export default function Locations() {
  const { openBooking } = useBooking();
  const [locations, setLocations] = useState([]);
  const [region, setRegion] = useState('All');
  const [search, setSearch] = useState('');

  useEffect(() => {
    const fetchLocations = async () => {
      try {
        const res = await api.get('/locations', {
          params: {
            region: region !== 'All' ? region : undefined,
            search: search.trim() || undefined,
          },
        });
        setLocations(res.data.data || []);
      } catch (err) {
        console.error(err);
      }
    };
    fetchLocations();
  }, [region, search]);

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
            <Globe className="w-3.5 h-3.5" /> 8 International Metro Hubs
          </span>
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-[#0F172A]">
            Global <span className="text-[#1D63B8]">Locations</span>
          </h1>
          <p className="text-slate-600 text-sm sm:text-base">
            GPS-routed plumbing vans stationed across major cities for sub-30-minute emergency arrival.
          </p>
        </div>

        {/* Filter & Zip Checker */}
        <div className="bg-white rounded-2xl p-4 shadow-soft border border-slate-200/80 mb-10 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Check city, country, or postal code (e.g. EC2M, 10001)..."
              className="w-full pl-11 pr-4 py-2.5 rounded-xl bg-slate-50 text-sm text-[#0F172A] outline-none border border-slate-200 focus:border-[#1D63B8]"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {regions.map((r) => (
              <button
                key={r}
                onClick={() => setRegion(r)}
                className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-all ${
                  region === r
                    ? 'bg-[#1D63B8] text-white shadow-sm'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {r}
              </button>
            ))}
          </div>
        </div>

        {/* Hubs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {locations.map((loc, idx) => (
            <VfxTiltCard
              key={loc._id}
              className="bg-white rounded-2xl p-6 shadow-soft border border-slate-200/90 flex flex-col justify-between"
            >
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.04 }}
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="px-2.5 py-1 rounded-full bg-[#EFF6FF] text-[#1D63B8] text-[11px] font-bold">
                    {loc.region}
                  </span>
                  <span className="flex items-center gap-1.5 text-xs font-bold text-[#0D9488]">
                    <span className="w-2 h-2 rounded-full bg-[#0D9488] animate-ping" />
                    Live
                  </span>
                </div>

                <h3 className="font-display text-xl font-extrabold text-[#0F172A]">{loc.city}</h3>
                <p className="text-xs font-semibold text-slate-500 mb-4">{loc.country}</p>

                <div className="space-y-2.5 text-xs text-slate-700 mb-5">
                  <div className="flex items-start gap-2">
                    <MapPin className="w-4 h-4 text-[#1D63B8] shrink-0 mt-0.5" />
                    <span>{loc.address}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-[#1D63B8] shrink-0" />
                    <span>
                      Response SLA: <strong>{loc.responseTime}</strong>
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4 text-[#1D63B8] shrink-0" />
                    <span>
                      <strong>{loc.activePlumbers}</strong> Active Engineers
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="w-4 h-4 text-[#1D63B8] shrink-0" />
                    <span>{loc.phone}</span>
                  </div>
                </div>
              </motion.div>

              <button
                onClick={() => openBooking({ serviceTitle: `${loc.city} Rapid Dispatch` })}
                className="vfx-sheen w-full py-2.5 rounded-lg bg-[#F48C25] hover:bg-[#DF7814] text-white text-xs font-bold transition-colors"
              >
                Dispatch from {loc.city}
              </button>
            </VfxTiltCard>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
