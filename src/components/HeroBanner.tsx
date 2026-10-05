import React from 'react';
import { Sparkles, ArrowRight, ShieldCheck, Zap, Truck, MonitorPlay } from 'lucide-react';
import heroImg from '../assets/images/hero_cyberpunk_rig_1791180715124.jpg';
import { playClickSound } from '../utils/sound.ts';

interface HeroBannerProps {
  onExploreCatalog: () => void;
  onLaunchBuilder: () => void;
}

export const HeroBanner: React.FC<HeroBannerProps> = ({
  onExploreCatalog,
  onLaunchBuilder,
}) => {
  return (
    <section className="relative overflow-hidden border-b border-[#202032] bg-[#0A0A10]">
      {/* Background Cyberpunk Grid */}
      <div className="absolute inset-0 cyber-grid opacity-25 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Text Content (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            {/* Context kicker: clean unboxed text */}
            <div className="flex items-center gap-2 text-xs font-mono text-cyan-400">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
              <span>OFFICIAL PC HARDWARE & CUSTOM RIG DESTINATION IN PAKISTAN</span>
            </div>

            {/* Headline with text-wrap: balance */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.08] [text-wrap:balance]">
              Architect Your Ultimate Battlestation with Live Compatibility.
            </h1>

            {/* Body lead */}
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-xl">
              From Bilal’s 4K extreme RTX 4090 workstation to Ayesha’s 8000Hz competitive esports rig, explore Pakistan's deepest PC hardware inventory with real-time socket verification, 150W safety power calculations, and local PKR payment gateways.
            </p>

            {/* Primary Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                onClick={() => {
                  playClickSound();
                  onLaunchBuilder();
                }}
                className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-black font-heading font-bold text-sm tracking-wide flex items-center gap-2 shadow-lg shadow-cyan-500/25 hover:from-cyan-400 hover:to-blue-500 transition-all active:scale-[0.99]"
              >
                <MonitorPlay className="w-4 h-4 text-black" />
                <span>LAUNCH LIVE RIG BUILDER</span>
                <ArrowRight className="w-4 h-4 text-black" />
              </button>

              <button
                onClick={() => {
                  playClickSound();
                  onExploreCatalog();
                }}
                className="px-6 py-3.5 rounded-xl bg-[#141420] text-slate-200 hover:text-white font-heading font-semibold text-sm tracking-wide border border-[#2B2B42] hover:border-slate-500 transition-all"
              >
                <span>EXPLORE HARDWARE CATALOG</span>
              </button>
            </div>

            {/* Adjacent Trust Proof Strip (Claim-to-Proof Adjacency) */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-[#1F1F30] text-xs font-mono text-slate-400">
              <div>
                <span className="text-white font-bold block text-sm tabular-nums">100% GENUINE</span>
                <span>Direct Brand Warranties</span>
              </div>
              <div>
                <span className="text-cyan-400 font-bold block text-sm tabular-nums">+150W BUFFER</span>
                <span>Smart PSU Sizing Check</span>
              </div>
              <div>
                <span className="text-white font-bold block text-sm tabular-nums">ALL PK CITIES</span>
                <span>COD & SadaPay Available</span>
              </div>
            </div>
          </div>

          {/* Right Hero Image Stage (5 cols) */}
          <div className="lg:col-span-5 relative">
            {/* Neon Backlight Glow */}
            <div className="absolute -inset-1 rounded-2xl bg-gradient-to-tr from-cyan-500/20 via-transparent to-rose-500/20 blur-xl opacity-60" />

            <div className="relative rounded-2xl overflow-hidden bg-[#12121C] border border-[#2B2B40] shadow-2xl group">
              <img
                src={heroImg}
                alt="High-End Liquid Cooled Cyberpunk Gaming Rig"
                referrerPolicy="no-referrer"
                className="w-full aspect-[16/10] object-cover group-hover:scale-102 transition-transform duration-500"
              />

              {/* Scrim Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent flex flex-col justify-end p-5" />

              {/* Overlay floating badge */}
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs font-mono text-slate-200">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                  <span className="font-semibold text-white">Interactive Visual Canvas Active</span>
                </div>
                <span className="text-cyan-400">PKR Currency Engine</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
