import React, { useState } from 'react';
import { RigBuild, CompatibilityCheck } from '../../types/index.ts';
import { Eye, EyeOff, RotateCw, Sparkles, Zap, ShieldCheck, AlertTriangle } from 'lucide-react';

interface RigVisualCanvasProps {
  build: RigBuild;
  onUpdateBuild: (updated: Partial<RigBuild>) => void;
  compatibility: CompatibilityCheck;
}

export const RigVisualCanvas: React.FC<RigVisualCanvasProps> = ({
  build,
  onUpdateBuild,
  compatibility,
}) => {
  const [zoomLevel, setZoomLevel] = useState<'normal' | 'fit'>('normal');

  // Color mapping based on build.rgbColor
  const getRgbHex = () => {
    switch (build.rgbColor) {
      case 'cyan': return '#00F0FF';
      case 'magenta': return '#FF0055';
      case 'emerald': return '#00FF66';
      case 'amber': return '#FFB800';
      case 'rainbow': return 'url(#rainbowGradient)';
      default: return '#00F0FF';
    }
  };

  const getRgbGlowFilter = () => {
    switch (build.rgbColor) {
      case 'cyan': return 'rgba(0, 240, 255, 0.45)';
      case 'magenta': return 'rgba(255, 0, 85, 0.45)';
      case 'emerald': return 'rgba(0, 255, 102, 0.45)';
      case 'amber': return 'rgba(255, 184, 0, 0.45)';
      case 'rainbow': return 'rgba(0, 240, 255, 0.35)';
      default: return 'rgba(0, 240, 255, 0.45)';
    }
  };

  const primaryRgb = getRgbHex();
  const glowShadow = getRgbGlowFilter();

  return (
    <div className="relative rounded-2xl bg-[#0E0E16] border border-[#232338] overflow-hidden flex flex-col shadow-2xl">
      {/* Canvas Top HUD Bar */}
      <div className="flex items-center justify-between px-5 py-3 border-b border-[#232338] bg-[#12121D]/80 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-pulse" />
            <span className="text-xs font-mono font-semibold tracking-wider text-slate-300">
              CHASSIS VIEWPORT // 1:1 VECTOR ENGINE
            </span>
          </div>

          {/* Quick status chip */}
          {compatibility.isCompatible ? (
            <span className="hidden sm:inline-flex items-center gap-1 text-[11px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
              <ShieldCheck className="w-3 h-3" /> COMPATIBLE
            </span>
          ) : (
            <span className="hidden sm:inline-flex items-center gap-1 text-[11px] font-mono text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
              <AlertTriangle className="w-3 h-3" /> MISMATCH DETECTED
            </span>
          )}
        </div>

        {/* Canvas Controls */}
        <div className="flex items-center gap-2">
          {/* Glass Toggle */}
          <button
            onClick={() => onUpdateBuild({ sidePanelGlass: !build.sidePanelGlass })}
            className={`px-2.5 py-1 text-xs font-mono rounded flex items-center gap-1.5 transition-all border ${
              build.sidePanelGlass
                ? 'bg-cyan-500/10 border-cyan-500/30 text-cyan-300'
                : 'bg-slate-800/60 border-slate-700 text-slate-400 hover:text-slate-200'
            }`}
            title="Toggle Tempered Glass Panel Reflection"
          >
            {build.sidePanelGlass ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
            <span className="hidden md:inline">Glass: {build.sidePanelGlass ? 'Tinted' : 'Removed'}</span>
          </button>

          {/* Fan Spin Animation Toggle */}
          <button
            onClick={() => onUpdateBuild({ animatedFans: !build.animatedFans })}
            className={`px-2.5 py-1 text-xs font-mono rounded flex items-center gap-1.5 transition-all border ${
              build.animatedFans
                ? 'bg-cyan-500/10 border-cyan-500/30 text-cyan-300'
                : 'bg-slate-800/60 border-slate-700 text-slate-400 hover:text-slate-200'
            }`}
            title="Toggle Fan Blade Rotation Animation"
          >
            <RotateCw className={`w-3.5 h-3.5 ${build.animatedFans ? 'animate-spin' : ''}`} style={{ animationDuration: '3s' }} />
            <span className="hidden md:inline">Fans: {build.animatedFans ? 'Active' : 'Static'}</span>
          </button>
        </div>
      </div>

      {/* Main SVG Vector Canvas */}
      <div className="relative w-full aspect-[4/3] sm:aspect-[16/11] flex items-center justify-center p-4 sm:p-6 bg-gradient-to-b from-[#0A0A10] to-[#0D0D18]">
        {/* Subtle grid background */}
        <div className="absolute inset-0 cyber-grid opacity-30 pointer-events-none" />

        {/* Ambient case glow back light */}
        <div 
          className="absolute w-72 h-72 rounded-full blur-[90px] opacity-25 pointer-events-none transition-colors duration-700"
          style={{ backgroundColor: build.rgbColor === 'rainbow' ? '#00F0FF' : primaryRgb }}
        />

        <svg
          viewBox="0 0 900 680"
          className="w-full h-full max-h-[580px] drop-shadow-2xl select-none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            {/* Linear & Radial Gradients */}
            <linearGradient id="rainbowGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#00F0FF" />
              <stop offset="25%" stopColor="#00FF66" />
              <stop offset="50%" stopColor="#FFB800" />
              <stop offset="75%" stopColor="#FF0055" />
              <stop offset="100%" stopColor="#7928CA" />
            </linearGradient>

            <linearGradient id="chassisMetal" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#1E1E2C" />
              <stop offset="50%" stopColor="#12121C" />
              <stop offset="100%" stopColor="#0B0B12" />
            </linearGradient>

            <linearGradient id="moboPcb" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#14141F" />
              <stop offset="100%" stopColor="#0F0F18" />
            </linearGradient>

            <linearGradient id="glassReflection" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="rgba(255,255,255,0.09)" />
              <stop offset="35%" stopColor="rgba(0,240,255,0.04)" />
              <stop offset="70%" stopColor="rgba(255,255,255,0.01)" />
              <stop offset="100%" stopColor="rgba(255,255,255,0.06)" />
            </linearGradient>

            <filter id="neonGlow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="6" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>

            <filter id="intenseGlow" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="12" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* ================= 1. CHASSIS FRAME ================= */}
          {/* Feet */}
          <rect x="140" y="640" width="80" height="14" rx="4" fill="#08080C" stroke="#252538" strokeWidth="2" />
          <rect x="680" y="640" width="80" height="14" rx="4" fill="#08080C" stroke="#252538" strokeWidth="2" />

          {/* Main Case Outline */}
          <rect
            x="100"
            y="40"
            width="700"
            height="600"
            rx="16"
            fill="url(#chassisMetal)"
            stroke="#2A2A40"
            strokeWidth="4"
          />

          {/* Inner Chamber Wall (Dual Chamber partition) */}
          <rect
            x="120"
            y="60"
            width="660"
            height="560"
            rx="8"
            fill="#090910"
            stroke="#1B1B2A"
            strokeWidth="2"
          />

          {/* Cable Management Grommets */}
          <ellipse cx="640" cy="180" rx="14" ry="40" fill="#050508" stroke="#1E1E2C" strokeWidth="2" />
          <ellipse cx="640" cy="340" rx="14" ry="40" fill="#050508" stroke="#1E1E2C" strokeWidth="2" />
          <ellipse cx="360" cy="500" rx="40" ry="10" fill="#050508" stroke="#1E1E2C" strokeWidth="2" />

          {/* ================= 2. MOTHERBOARD PCB ================= */}
          {build.motherboard ? (
            <g id="motherboard-layer" className="transition-all duration-300">
              {/* Motherboard Base (ATX Form) */}
              <rect
                x="200"
                y="100"
                width="420"
                height="390"
                rx="6"
                fill="url(#moboPcb)"
                stroke="#2A2A3E"
                strokeWidth="2"
              />

              {/* VRM Heatsinks (Top & Left) */}
              <rect x="220" y="112" width="180" height="34" rx="3" fill="#20202F" stroke="#32324A" strokeWidth="1.5" />
              <rect x="212" y="152" width="38" height="120" rx="3" fill="#20202F" stroke="#32324A" strokeWidth="1.5" />
              {/* VRM Heatsink fins styling */}
              <line x1="230" y1="120" x2="390" y2="120" stroke="#3F3F5E" strokeWidth="2" strokeDasharray="6,4" />
              <line x1="230" y1="134" x2="390" y2="134" stroke="#3F3F5E" strokeWidth="2" strokeDasharray="6,4" />

              {/* I/O Armor Shroud */}
              <rect x="206" y="110" width="34" height="240" rx="2" fill="#181824" stroke="#2D2D42" strokeWidth="1.5" />
              <text x="214" y="220" fill="#71717A" fontSize="9" fontFamily="monospace" transform="rotate(-90, 214, 220)">
                {build.motherboard.brand.toUpperCase()} {build.motherboard.specs.socketType}
              </text>

              {/* Chipset Heatsink (Bottom Right) */}
              <rect x="510" y="380" width="94" height="84" rx="4" fill="#1C1C2B" stroke="#35354F" strokeWidth="1.5" />
              {/* RGB accent on chipset */}
              <rect
                x="520"
                y="390"
                width="74"
                height="6"
                rx="2"
                fill={primaryRgb}
                filter="url(#neonGlow)"
              />
              <text x="525" y="440" fill="#A1A1AA" fontSize="10" fontWeight="bold" fontFamily="monospace">
                MATRIX CHIPSET
              </text>

              {/* PCIe Slot 1 (for GPU) */}
              <rect x="260" y="315" width="280" height="10" rx="2" fill="#0A0A0E" stroke="#3F3F55" strokeWidth="1.5" />
              {/* PCIe Slot 2 */}
              <rect x="260" y="415" width="280" height="8" rx="2" fill="#0A0A0E" stroke="#252538" strokeWidth="1" />

              {/* M.2 Heatsink Armor */}
              {build.storage && (
                <g id="m2-ssd">
                  <rect x="330" y="275" width="130" height="22" rx="3" fill="#242436" stroke={primaryRgb} strokeWidth="1.5" />
                  <text x="340" y="290" fill="#E4E4E7" fontSize="9" fontFamily="monospace">
                    NVMe {build.storage.specs.storageCapacity || 'SSD'}
                  </text>
                  <circle cx="448" cy="286" r="3" fill="#A1A1AA" />
                </g>
              )}
            </g>
          ) : (
            /* Motherboard ghost placeholder */
            <g opacity="0.25">
              <rect x="200" y="100" width="420" height="390" rx="6" fill="none" stroke="#4B5563" strokeWidth="2" strokeDasharray="8,8" />
              <text x="340" y="300" fill="#6B7280" fontSize="13" fontFamily="monospace">
                [ MOTHERBOARD SLOT EMPTY ]
              </text>
            </g>
          )}

          {/* ================= 3. RAM MODULES ================= */}
          {build.ram ? (
            <g id="ram-layer">
              {/* RAM Slot 1 */}
              <rect x="420" y="150" width="9" height="96" rx="2" fill="#181822" stroke="#333348" strokeWidth="1" />
              <rect x="421" y="152" width="7" height="92" rx="1.5" fill={primaryRgb} filter="url(#neonGlow)" />

              {/* RAM Slot 2 */}
              <rect x="434" y="150" width="9" height="96" rx="2" fill="#181822" stroke="#333348" strokeWidth="1" />
              <rect x="435" y="152" width="7" height="92" rx="1.5" fill={primaryRgb} filter="url(#neonGlow)" />

              {/* If 4 slots / large capacity */}
              {(build.ram.specs.capacityGb || 0) >= 64 && (
                <>
                  <rect x="406" y="150" width="9" height="96" rx="2" fill="#181822" stroke="#333348" strokeWidth="1" />
                  <rect x="407" y="152" width="7" height="92" rx="1.5" fill={primaryRgb} filter="url(#neonGlow)" />
                  <rect x="448" y="150" width="9" height="96" rx="2" fill="#181822" stroke="#333348" strokeWidth="1" />
                  <rect x="449" y="152" width="7" height="92" rx="1.5" fill={primaryRgb} filter="url(#neonGlow)" />
                </>
              )}
            </g>
          ) : null}

          {/* ================= 4. CPU & COOLER (AIO / AIR) ================= */}
          {build.cooler || build.cpu ? (
            <g id="cpu-cooler-layer">
              {/* CPU Socket Area */}
              <rect x="290" y="165" width="84" height="84" rx="4" fill="#1A1A26" stroke="#40405A" strokeWidth="2" />

              {/* Cooler details */}
              {build.cooler?.specs.coolerType?.includes('Liquid') ? (
                /* AIO Liquid Pump Block */
                <g id="aio-pump">
                  {/* Coolant tubes from pump to top radiator */}
                  <path
                    d="M 332 170 Q 300 110, 410 88"
                    fill="none"
                    stroke="#0D0D14"
                    strokeWidth="10"
                    strokeLinecap="round"
                  />
                  <path
                    d="M 346 170 Q 330 110, 440 88"
                    fill="none"
                    stroke="#161622"
                    strokeWidth="8"
                    strokeLinecap="round"
                  />

                  {/* Pump circular block */}
                  <circle cx="332" cy="207" r="36" fill="#14141E" stroke="#2F2F44" strokeWidth="3" />
                  {/* Pump RGB halo ring */}
                  <circle
                    cx="332"
                    cy="207"
                    r="32"
                    fill="none"
                    stroke={primaryRgb}
                    strokeWidth="3.5"
                    filter="url(#neonGlow)"
                  />
                  {/* Digital LCD screen showing CPU temp */}
                  <circle cx="332" cy="207" r="26" fill="#08080E" />
                  <text x="332" y="204" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="bold" fontFamily="monospace">
                    {build.cpu ? (build.cpu.specs.tdp && build.cpu.specs.tdp > 200 ? '42°C' : '36°C') : 'COOL'}
                  </text>
                  <text x="332" y="218" textAnchor="middle" fill={primaryRgb} fontSize="8" fontFamily="monospace">
                    PUMP 2400
                  </text>

                  {/* Top Radiator with 3 Fans */}
                  <g id="top-radiator">
                    <rect x="220" y="66" width="440" height="24" rx="3" fill="#171722" stroke="#2E2E42" strokeWidth="1.5" />

                    {/* Radiator Fan 1 */}
                    <circle cx="280" cy="78" r="16" fill="#0E0E16" stroke="#2B2B3E" strokeWidth="1" />
                    <circle cx="280" cy="78" r="14" fill="none" stroke={primaryRgb} strokeWidth="1.5" opacity="0.9" />
                    {build.animatedFans && (
                      <path d="M 270 78 Q 280 72, 290 78" stroke="#40405A" strokeWidth="2.5" className="animate-spin origin-[280px_78px]" />
                    )}

                    {/* Radiator Fan 2 */}
                    <circle cx="440" cy="78" r="16" fill="#0E0E16" stroke="#2B2B3E" strokeWidth="1" />
                    <circle cx="440" cy="78" r="14" fill="none" stroke={primaryRgb} strokeWidth="1.5" opacity="0.9" />

                    {/* Radiator Fan 3 */}
                    <circle cx="600" cy="78" r="16" fill="#0E0E16" stroke="#2B2B3E" strokeWidth="1" />
                    <circle cx="600" cy="78" r="14" fill="none" stroke={primaryRgb} strokeWidth="1.5" opacity="0.9" />
                  </g>
                </g>
              ) : (
                /* Dual Tower Air Cooler */
                <g id="air-cooler">
                  <rect x="282" y="162" width="100" height="90" rx="4" fill="#20202F" stroke="#3D3D58" strokeWidth="2" />
                  {/* Heat sink fins */}
                  {[172, 182, 192, 202, 212, 222, 232, 242].map(y => (
                    <line key={y} x1="284" y1={y} x2="380" y2={y} stroke="#4B4B68" strokeWidth="1.5" />
                  ))}
                  {/* Center digital display */}
                  <rect x="302" y="192" width="60" height="30" rx="3" fill="#0B0B10" stroke={primaryRgb} strokeWidth="1.5" />
                  <text x="332" y="211" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="bold" fontFamily="monospace">
                    48°C
                  </text>
                </g>
              )}
            </g>
          ) : (
            /* CPU Socket empty */
            <g opacity="0.3">
              <rect x="290" y="165" width="84" height="84" rx="4" fill="#12121C" stroke="#4B5563" strokeWidth="1.5" strokeDasharray="4,4" />
              <text x="332" y="212" textAnchor="middle" fill="#9CA3AF" fontSize="10" fontFamily="monospace">
                CPU SLOT
              </text>
            </g>
          )}

          {/* ================= 5. GRAPHICS CARD (GPU) ================= */}
          {build.gpu ? (
            <g id="gpu-layer" className="transition-all duration-300">
              {/* Backplate / GPU body */}
              <rect
                x="220"
                y="320"
                width={Math.min(500, Math.max(340, (build.gpu.specs.gpuLengthMm || 300) * 1.25))}
                height="82"
                rx="6"
                fill="#161624"
                stroke="#2F2F45"
                strokeWidth="2"
              />

              {/* GPU Decorative Carbon Shroud */}
              <rect
                x="224"
                y="324"
                width={Math.min(492, Math.max(332, (build.gpu.specs.gpuLengthMm || 300) * 1.25 - 8))}
                height="74"
                rx="4"
                fill="#0F0F1A"
              />

              {/* GPU Illuminated Edge / Logo */}
              <rect
                x="240"
                y="326"
                width="140"
                height="10"
                rx="2"
                fill={primaryRgb}
                filter="url(#neonGlow)"
              />
              <text x="250" y="334" fill="#0B0B0F" fontSize="8" fontWeight="bold" fontFamily="monospace">
                {build.gpu.brand.includes('NVIDIA') ? 'GEFORCE RTX' : 'RADEON RX'}
              </text>

              {/* Triple Axial Fans on GPU */}
              {/* Fan 1 */}
              <circle cx="290" cy="362" r="28" fill="#181826" stroke="#2B2B3E" strokeWidth="1.5" />
              <circle cx="290" cy="362" r="8" fill="#0C0C14" stroke={primaryRgb} strokeWidth="2" />
              {build.animatedFans && (
                <path d="M 274 362 A 16 16 0 0 1 306 362" stroke="#484865" strokeWidth="3" className="animate-spin origin-[290px_362px]" />
              )}

              {/* Fan 2 */}
              <circle cx="380" cy="362" r="28" fill="#181826" stroke="#2B2B3E" strokeWidth="1.5" />
              <circle cx="380" cy="362" r="8" fill="#0C0C14" stroke={primaryRgb} strokeWidth="2" />
              {build.animatedFans && (
                <path d="M 364 362 A 16 16 0 0 1 396 362" stroke="#484865" strokeWidth="3" className="animate-spin origin-[380px_362px]" />
              )}

              {/* Fan 3 (if high tier length) */}
              {(build.gpu.specs.gpuLengthMm || 300) > 280 && (
                <>
                  <circle cx="470" cy="362" r="28" fill="#181826" stroke="#2B2B3E" strokeWidth="1.5" />
                  <circle cx="470" cy="362" r="8" fill="#0C0C14" stroke={primaryRgb} strokeWidth="2" />
                  {build.animatedFans && (
                    <path d="M 454 362 A 16 16 0 0 1 486 362" stroke="#484865" strokeWidth="3" className="animate-spin origin-[470px_362px]" />
                  )}
                </>
              )}

              {/* Braided 12VHPWR / PCIe Power Cables with Combs */}
              <g id="gpu-cables">
                <path d="M 520 380 Q 560 440, 560 510" fill="none" stroke="#2B2B3E" strokeWidth="12" strokeLinecap="round" />
                <path d="M 520 380 Q 560 440, 560 510" fill="none" stroke="#00F0FF" strokeWidth="3" strokeDasharray="6,8" opacity="0.7" />
                {/* Cable Comb */}
                <rect x="540" y="440" width="22" height="6" rx="2" fill="#111118" stroke="#3A3A52" />
              </g>

              {/* GPU Model label */}
              <text x="240" y="394" fill="#94A3B8" fontSize="10" fontWeight="bold" fontFamily="monospace">
                {build.gpu.name.slice(0, 36)}
              </text>
            </g>
          ) : (
            /* GPU empty slot */
            <g opacity="0.3">
              <rect x="220" y="320" width="380" height="70" rx="6" fill="#11111A" stroke="#4B5563" strokeWidth="1.5" strokeDasharray="6,6" />
              <text x="350" y="360" fill="#9CA3AF" fontSize="11" fontFamily="monospace">
                [ GRAPHICS CARD SLOT EMPTY ]
              </text>
            </g>
          )}

          {/* ================= 6. POWER SUPPLY SHROUD & BASEMENT ================= */}
          <g id="psu-shroud">
            {/* PSU Shroud cover */}
            <rect
              x="120"
              y="520"
              width="660"
              height="100"
              rx="4"
              fill="#0F0F17"
              stroke="#252538"
              strokeWidth="2"
            />

            {/* PSU Shroud Perforations / Air intake */}
            <line x1="160" y1="535" x2="360" y2="535" stroke="#252538" strokeWidth="2" strokeDasharray="4,4" />
            <line x1="160" y1="545" x2="360" y2="545" stroke="#252538" strokeWidth="2" strokeDasharray="4,4" />

            {/* PSU Cutout Window */}
            <rect
              x="150"
              y="560"
              width="210"
              height="48"
              rx="4"
              fill="#08080D"
              stroke="#32324A"
              strokeWidth="1.5"
            />

            {build.psu ? (
              <g>
                <text x="165" y="582" fill="#E2E8F0" fontSize="12" fontWeight="bold" fontFamily="monospace">
                  {build.psu.specs.wattage || 850}W // {build.psu.specs.efficiencyRating || '80+ GOLD'}
                </text>
                <text x="165" y="598" fill="#64748B" fontSize="9" fontFamily="monospace">
                  {build.psu.brand.toUpperCase()} MODULAR
                </text>
              </g>
            ) : (
              <text x="165" y="590" fill="#4B5563" fontSize="10" fontFamily="monospace">
                NO PSU MOUNTED
              </text>
            )}

            {/* Live Real-Time Power Draw OLED Screen on Shroud */}
            <rect
              x="480"
              y="555"
              width="180"
              height="52"
              rx="4"
              fill="#05050A"
              stroke={primaryRgb}
              strokeWidth="1.5"
              filter="url(#neonGlow)"
            />
            <text x="495" y="575" fill="#64748B" fontSize="9" fontFamily="monospace">
              SYSTEM POWER DRAW
            </text>
            <text x="495" y="596" fill={primaryRgb} fontSize="16" fontWeight="bold" fontFamily="monospace">
              {compatibility.psuWattageMatch.totalSystemTdp > 0
                ? `~${compatibility.psuWattageMatch.totalSystemTdp} WATTS`
                : 'IDLE // 0W'}
            </text>
          </g>

          {/* ================= 7. CASE FANS & INTAKE (FRONT & REAR) ================= */}
          {/* Rear Exhaust Fan */}
          <g id="rear-fan">
            <rect x="130" y="160" width="18" height="90" rx="3" fill="#181826" stroke="#2B2B3E" />
            <circle cx="139" cy="205" r="32" fill="#0C0C14" stroke={primaryRgb} strokeWidth="2" opacity="0.8" />
            {build.animatedFans && (
              <path d="M 125 205 A 20 20 0 0 1 153 205" stroke="#484865" strokeWidth="2.5" className="animate-spin origin-[139px_205px]" />
            )}
          </g>

          {/* Front Intake Fans (3 Fans on right side) */}
          <g id="front-fans">
            <circle cx="720" cy="160" r="38" fill="#11111C" stroke={primaryRgb} strokeWidth="2" opacity="0.85" />
            <circle cx="720" cy="280" r="38" fill="#11111C" stroke={primaryRgb} strokeWidth="2" opacity="0.85" />
            <circle cx="720" cy="400" r="38" fill="#11111C" stroke={primaryRgb} strokeWidth="2" opacity="0.85" />
            {build.animatedFans && (
              <>
                <path d="M 700 160 A 24 24 0 0 1 740 160" stroke="#484865" strokeWidth="3" className="animate-spin origin-[720px_160px]" />
                <path d="M 700 280 A 24 24 0 0 1 740 280" stroke="#484865" strokeWidth="3" className="animate-spin origin-[720px_280px]" />
                <path d="M 700 400 A 24 24 0 0 1 740 400" stroke="#484865" strokeWidth="3" className="animate-spin origin-[720px_400px]" />
              </>
            )}
          </g>

          {/* Ambient RGB light bar running along top and bottom */}
          <rect x="120" y="58" width="660" height="4" fill={primaryRgb} filter="url(#intenseGlow)" opacity="0.9" />
          <rect x="120" y="518" width="660" height="4" fill={primaryRgb} filter="url(#intenseGlow)" opacity="0.9" />

          {/* ================= 8. TEMPERED GLASS SIDE PANEL (OVERLAY) ================= */}
          {build.sidePanelGlass && (
            <g id="glass-layer" pointerEvents="none" className="transition-opacity duration-300">
              {/* Tinted glass rect */}
              <rect
                x="110"
                y="50"
                width="680"
                height="580"
                rx="12"
                fill="url(#glassReflection)"
                stroke="rgba(0, 240, 255, 0.15)"
                strokeWidth="1.5"
              />

              {/* Glass corner thumbscrews */}
              <circle cx="130" cy="70" r="7" fill="#20202F" stroke="#454562" strokeWidth="1.5" />
              <line x1="126" y1="70" x2="134" y2="70" stroke="#71717A" strokeWidth="1" />
              <circle cx="770" cy="70" r="7" fill="#20202F" stroke="#454562" strokeWidth="1.5" />
              <line x1="766" y1="70" x2="774" y2="70" stroke="#71717A" strokeWidth="1" />
              <circle cx="130" cy="610" r="7" fill="#20202F" stroke="#454562" strokeWidth="1.5" />
              <line x1="126" y1="610" x2="134" y2="610" stroke="#71717A" strokeWidth="1" />
              <circle cx="770" cy="610" r="7" fill="#20202F" stroke="#454562" strokeWidth="1.5" />
              <line x1="766" y1="610" x2="774" y2="610" stroke="#71717A" strokeWidth="1" />

              {/* Subtle glass reflection diagonal sweep */}
              <polygon
                points="110,50 350,50 150,630 110,630"
                fill="rgba(255, 255, 255, 0.025)"
              />
            </g>
          )}
        </svg>
      </div>

      {/* Canvas Bottom Control Strip */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3 border-t border-[#232338] bg-[#12121D]/90">
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono text-slate-400">ARGB Lighting:</span>
          <div className="flex items-center gap-1.5 p-1 bg-[#1A1A28] rounded-lg border border-[#2B2B40]">
            {[
              { id: 'cyan', label: 'Cyan', color: '#00F0FF' },
              { id: 'magenta', label: 'Magenta', color: '#FF0055' },
              { id: 'emerald', label: 'Emerald', color: '#00FF66' },
              { id: 'amber', label: 'Solar', color: '#FFB800' },
              { id: 'rainbow', label: 'Rainbow', gradient: 'linear-gradient(135deg, #00F0FF, #00FF66, #FFB800, #FF0055)' },
            ].map(theme => (
              <button
                key={theme.id}
                onClick={() => onUpdateBuild({ rgbColor: theme.id as RigBuild['rgbColor'] })}
                className={`relative px-2.5 py-1 text-xs font-medium rounded transition-all flex items-center gap-1.5 ${
                  build.rgbColor === theme.id
                    ? 'bg-slate-800 text-white shadow-sm ring-1 ring-white/30'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <span
                  className="w-2.5 h-2.5 rounded-full"
                  style={theme.gradient ? { background: theme.gradient } : { backgroundColor: theme.color }}
                />
                <span className="hidden sm:inline">{theme.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Live System Power Gauge readout */}
        <div className="flex items-center gap-3 text-xs font-mono">
          <div className="flex items-center gap-1 text-slate-300">
            <Zap className="w-3.5 h-3.5 text-cyan-400" />
            <span>TDP Load:</span>
            <span className="font-semibold text-white tabular-nums">
              {compatibility.psuWattageMatch.totalSystemTdp}W
            </span>
          </div>
          <span className="text-slate-600">/</span>
          <div className="flex items-center gap-1 text-slate-300">
            <span>Recommended PSU:</span>
            <span className="font-semibold text-emerald-400 tabular-nums">
              {compatibility.psuWattageMatch.recommendedWattage}W
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
