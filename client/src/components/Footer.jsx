import { Link } from 'react-router-dom';
import { Droplets, ShieldCheck } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#0F2342] text-slate-300 pt-14 pb-8 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-10 border-b border-white/10">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-lg bg-[#1D63B8] flex items-center justify-center">
                <Droplets className="w-5 h-5 text-white" />
              </div>
              <div className="flex flex-col leading-none">
                <span className="font-display text-lg font-extrabold text-white">Rikder</span>
                <span className="text-[9px] font-bold uppercase tracking-[0.16em] text-slate-400">
                  PLUMBING PRO
                </span>
              </div>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed max-w-xs">
              Precision residential and commercial plumbing engineering with 25-minute rapid emergency dispatch across 8 global metro hubs.
            </p>
            <div className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-[#0D9488] text-white text-[11px] font-bold">
              <ShieldCheck className="w-4 h-4 shrink-0" />
              <span>ISO 9001 &amp; Licensed Master Engineers</span>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-display font-bold text-white text-sm mb-4">Navigation</h4>
            <ul className="space-y-2.5 text-xs text-slate-400">
              {[
                { name: 'Home Overview', path: '/' },
                { name: 'Plumbing Services', path: '/services' },
                { name: 'Global Locations', path: '/locations' },
                { name: 'Top Plumbers & Careers', path: '/plumbers' },
                { name: '24/7 Support & Tracker', path: '/support' },
              ].map((item) => (
                <li key={item.path}>
                  <Link to={item.path} className="hover:text-white transition-colors">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Core Solutions */}
          <div>
            <h4 className="font-display font-bold text-white text-sm mb-4">Core Solutions</h4>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li>Burst Pipe Repair</li>
              <li>Drain Clearing</li>
              <li>Leak Diagnostics</li>
              <li>Water Heaters</li>
              <li>Copper Repiping</li>
            </ul>
          </div>

          {/* Global Rapid Dispatch */}
          <div className="space-y-2.5">
            <h4 className="font-display font-bold text-white text-sm mb-4">Global Rapid Dispatch</h4>
            <div className="text-sm font-extrabold text-[#F48C25]">+1 (800) 745-3377</div>
            <div className="text-xs text-slate-400">dispatch@rikder-plumbing.com</div>
            <div className="text-xs text-slate-400">London · NY · Dubai · Toronto</div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-500">
          <p>© {new Date().getFullYear()} Rikder — Plumbing Pro. All rights reserved.</p>
          <p>Licensed &amp; Insured Master Plumbing Network</p>
        </div>
      </div>
    </footer>
  );
}
