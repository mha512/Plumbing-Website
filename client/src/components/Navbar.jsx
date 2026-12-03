import { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Droplets, PhoneCall, User } from 'lucide-react';
import { useBooking } from '../context/BookingContext';

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'Services', path: '/services' },
  { name: 'Locations', path: '/locations' },
  { name: 'Plumbers', path: '/plumbers' },
  { name: 'Support & Tracker', path: '/support' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { openBooking } = useBooking();

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Brand Logo matching reference */}
        <Link to="/" className="flex items-center gap-2.5 group shrink-0">
          <motion.div
            whileHover={{ rotate: [0, -6, 6, 0], scale: 1.05 }}
            transition={{ duration: 0.4 }}
            className="w-9 h-9 rounded-lg bg-[#1D63B8] flex items-center justify-center shadow-sm"
          >
            <Droplets className="w-5 h-5 text-white" />
          </motion.div>
          <div className="flex flex-col leading-none">
            <span className="font-display text-xl font-extrabold tracking-tight text-[#0F172A]">
              Rikder
            </span>
            <span className="text-[9px] font-bold uppercase tracking-[0.16em] text-[#64748B]">
              PLUMBING PRO
            </span>
          </div>
        </Link>

        {/* Center Navigation */}
        <nav className="hidden lg:flex items-center gap-1.5">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === '/'}
              className={({ isActive }) =>
                `px-3.5 py-1.5 rounded-lg text-[13px] font-semibold transition-all duration-200 ${
                  isActive
                    ? 'bg-[#1D63B8] text-white shadow-sm'
                    : 'text-[#334155] hover:text-[#1D63B8] hover:bg-slate-100'
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
        </nav>

        {/* Right Phone Pill + Book a Plumber + User Icon */}
        <div className="hidden md:flex items-center gap-2.5">
          <a
            href="tel:+18007453377"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#FEF2F2] border border-[#FECACA] text-[#C82828] text-xs font-bold hover:bg-[#FEE2E2] transition-colors"
          >
            <PhoneCall className="w-3.5 h-3.5" />
            <span>+1 800 745-3377</span>
          </a>

          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => openBooking()}
            className="vfx-sheen px-4 py-2 rounded-lg bg-[#F48C25] hover:bg-[#DF7814] text-white font-bold text-xs shadow-orange transition-all"
          >
            Book a Plumber
          </motion.button>

          <Link
            to="/support"
            title="Track Booking"
            className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center transition-colors"
          >
            <User className="w-4 h-4" />
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden p-2 rounded-lg bg-slate-100 text-[#0F172A]"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-t border-slate-200 overflow-hidden"
          >
            <div className="px-4 py-4 space-y-2">
              {navLinks.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  end={link.path === '/'}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `block px-4 py-2.5 rounded-lg text-sm font-semibold ${
                      isActive ? 'bg-[#1D63B8] text-white' : 'text-[#334155] hover:bg-slate-100'
                    }`
                  }
                >
                  {link.name}
                </NavLink>
              ))}
              <button
                onClick={() => {
                  setMobileOpen(false);
                  openBooking();
                }}
                className="w-full mt-2 px-4 py-3 rounded-lg bg-[#F48C25] text-white font-bold text-sm"
              >
                Book a Plumber
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
