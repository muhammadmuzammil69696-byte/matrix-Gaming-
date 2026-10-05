import React from 'react';
import { ShieldCheck, Truck, Headphones, RotateCcw } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#08080C] border-t border-[#1C1C2A] text-slate-400 text-xs">
      {/* Trust & Guarantee Highlights Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 border-b border-[#181824]">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-semibold text-white">100% Authentic Hardware</h4>
              <p className="text-[11px] text-slate-400 mt-0.5">Direct distributor sealed warranties</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
              <Truck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-semibold text-white">Nationwide Express Delivery</h4>
              <p className="text-[11px] text-slate-400 mt-0.5">TCS & Leopard insured cargo</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
              <RotateCcw className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-semibold text-white">7-Day Replacement Period</h4>
              <p className="text-[11px] text-slate-400 mt-0.5">Hassle-free dead-on-arrival claim</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
              <Headphones className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-semibold text-white">Custom Build Concierge</h4>
              <p className="text-[11px] text-slate-400 mt-0.5">Dedicated builder team in Lahore</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Column */}
          <div className="space-y-3">
            <div className="text-base font-extrabold text-white font-heading tracking-wider flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-sm bg-cyan-400 shadow-[0_0_8px_#00F0FF]" />
              <span>GAMING MATRIX</span>
            </div>
            <p className="text-slate-400 leading-relaxed text-xs">
              Pakistan's dedicated high-performance hardware platform and live vector PC builder. Delivering cutting-edge silicon, esports peripherals, and custom battlestations across Lahore, Karachi, Islamabad, and nationwide.
            </p>
            <div className="text-slate-400 text-[11px]">
              Headquarters: Sector Y, DHA Phase 3, Lahore, Pakistan
            </div>
          </div>

          {/* Catalog Categories */}
          <div className="space-y-2">
            <h5 className="font-semibold text-white uppercase tracking-wider text-[11px] font-mono">
              Hardware Architecture
            </h5>
            <ul className="space-y-1.5 text-xs">
              <li><a href="#catalog" className="hover:text-cyan-400 transition-colors">NVIDIA RTX 40 Series</a></li>
              <li><a href="#catalog" className="hover:text-cyan-400 transition-colors">AMD Radeon RX 7000 Series</a></li>
              <li><a href="#catalog" className="hover:text-cyan-400 transition-colors">Intel 14th Gen Processors</a></li>
              <li><a href="#catalog" className="hover:text-cyan-400 transition-colors">AMD Ryzen 7000/9000 Series</a></li>
              <li><a href="#catalog" className="hover:text-cyan-400 transition-colors">Z790 & X670 Motherboards</a></li>
            </ul>
          </div>

          {/* Builder & Tools */}
          <div className="space-y-2">
            <h5 className="font-semibold text-white uppercase tracking-wider text-[11px] font-mono">
              Interactive Engines
            </h5>
            <ul className="space-y-1.5 text-xs">
              <li><a href="#rig-builder" className="hover:text-cyan-400 transition-colors">Live 3D/Vector Setup Previewer</a></li>
              <li><a href="#rig-builder" className="hover:text-cyan-400 transition-colors">Socket Compatibility Validator</a></li>
              <li><a href="#rig-builder" className="hover:text-cyan-400 transition-colors">TDP & 150W Safety Sizing Meter</a></li>
              <li><a href="#catalog" className="hover:text-cyan-400 transition-colors">8000Hz Esports Peripherals</a></li>
              <li><a href="#catalog" className="hover:text-cyan-400 transition-colors">Ergonomic Gaming Furniture</a></li>
            </ul>
          </div>

          {/* Payment Gateways accepted in Pakistan */}
          <div className="space-y-3">
            <h5 className="font-semibold text-white uppercase tracking-wider text-[11px] font-mono">
              Pakistani Payment Methods
            </h5>
            <div className="flex flex-wrap gap-1.5 font-mono text-[10px]">
              <span className="px-2 py-1 rounded bg-[#13131F] border border-[#232338] text-slate-300">Cash on Delivery</span>
              <span className="px-2 py-1 rounded bg-[#13131F] border border-[#232338] text-slate-300">Meezan Bank</span>
              <span className="px-2 py-1 rounded bg-[#13131F] border border-[#232338] text-slate-300">HBL Bank</span>
              <span className="px-2 py-1 rounded bg-[#13131F] border border-[#232338] text-slate-300">Bank Alfalah</span>
              <span className="px-2 py-1 rounded bg-[#13131F] border border-[#232338] text-cyan-300">SadaPay</span>
              <span className="px-2 py-1 rounded bg-[#13131F] border border-[#232338] text-cyan-300">NayaPay</span>
              <span className="px-2 py-1 rounded bg-[#13131F] border border-[#232338] text-slate-300">PayFast / Cards</span>
            </div>
            <p className="text-[11px] text-slate-400">
              Courier Partners: TCS Express, Leopard Courier, M&P Logistics.
            </p>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-8 pt-6 border-t border-[#161622] flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-slate-400 font-mono">
          <div>
            &copy; 2026 Gaming Matrix PK Ltd. All rights reserved. Pricing strictly in PKR.
          </div>
          <div>
            Designed for Pakistani PC Gamers & Custom Builders.
          </div>
        </div>
      </div>
    </footer>
  );
};
