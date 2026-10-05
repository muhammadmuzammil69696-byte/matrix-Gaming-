import React from 'react';
import { RigBuild, CompatibilityCheck } from '../../types/index.ts';
import { Zap, ShieldAlert, CheckCircle2, AlertTriangle, Info } from 'lucide-react';

interface PowerDrawMeterProps {
  build: RigBuild;
  compatibility: CompatibilityCheck;
}

export const PowerDrawMeter: React.FC<PowerDrawMeterProps> = ({ build, compatibility }) => {
  const { totalSystemTdp, recommendedWattage, selectedWattage, safetyHeadroom } =
    compatibility.psuWattageMatch;

  const cpuTdp = build.cpu?.specs.tdp || 0;
  const gpuTdp = build.gpu?.specs.tdp || 0;
  const baseTdp = totalSystemTdp - cpuTdp - gpuTdp;

  // Percentage calculations for progress bar
  const maxScaleWattage = Math.max(1200, selectedWattage || 850, recommendedWattage || 750);
  const loadPercentage = Math.min(100, Math.round((totalSystemTdp / maxScaleWattage) * 100));
  const bufferPercentage = Math.min(100, Math.round(((recommendedWattage - totalSystemTdp) / maxScaleWattage) * 100));
  const selectedPsuPercentage = selectedWattage > 0 ? Math.min(100, Math.round((selectedWattage / maxScaleWattage) * 100)) : 0;

  return (
    <div className="rounded-xl bg-[#12121B] border border-[#232338] p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-cyan-500/10 border border-cyan-500/30 text-cyan-400">
            <Zap className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-sm font-semibold text-white tracking-wide">
              Power Consumption & PSU Sizing Engine
            </h4>
            <p className="text-xs text-slate-400">
              Real-time hardware TDP sum + 150W transient spike buffer
            </p>
          </div>
        </div>

        {/* Selected PSU indicator */}
        <div className="text-right">
          <div className="text-xs font-mono text-slate-400">Target Headroom</div>
          <div className={`text-xs font-mono font-semibold ${safetyHeadroom >= 150 ? 'text-emerald-400' : safetyHeadroom > 0 ? 'text-amber-400' : 'text-rose-400'}`}>
            {selectedWattage > 0 ? `+${safetyHeadroom}W buffer` : 'No PSU Selected'}
          </div>
        </div>
      </div>

      {/* Progress Bar Gauge */}
      <div className="relative w-full h-4 bg-[#0A0A10] rounded-full overflow-hidden border border-[#222234] mb-3">
        {/* Actual System Load */}
        <div
          className="absolute left-0 top-0 bottom-0 bg-gradient-to-r from-cyan-500 to-blue-500 transition-all duration-500"
          style={{ width: `${loadPercentage}%` }}
        />
        {/* +150W Safety Buffer zone */}
        <div
          className="absolute top-0 bottom-0 bg-emerald-500/40 border-r border-emerald-400 transition-all duration-500"
          style={{ left: `${loadPercentage}%`, width: `${bufferPercentage}%` }}
        />
        {/* Selected PSU marker line */}
        {selectedPsuPercentage > 0 && (
          <div
            className="absolute top-0 bottom-0 w-1 bg-amber-400 z-10 shadow-lg"
            style={{ left: `calc(${selectedPsuPercentage}% - 2px)` }}
            title={`Selected PSU: ${selectedWattage}W`}
          />
        )}
      </div>

      {/* Numerical breakdown chips */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs font-mono">
        <div className="p-2 rounded bg-[#0A0A10] border border-[#1E1E2D]">
          <span className="text-slate-400 block text-[11px]">CPU TDP</span>
          <span className="font-semibold text-white tabular-nums">{cpuTdp}W</span>
          <span className="text-[10px] text-slate-400 block truncate">{build.cpu?.name.split(' ')[0] || 'Unselected'}</span>
        </div>

        <div className="p-2 rounded bg-[#0A0A10] border border-[#1E1E2D]">
          <span className="text-slate-400 block text-[11px]">GPU TDP</span>
          <span className="font-semibold text-white tabular-nums">{gpuTdp}W</span>
          <span className="text-[10px] text-slate-400 block truncate">{build.gpu?.name.split(' ')[2] || 'Unselected'}</span>
        </div>

        <div className="p-2 rounded bg-[#0A0A10] border border-[#1E1E2D]">
          <span className="text-slate-400 block text-[11px]">System Base + Fans</span>
          <span className="font-semibold text-white tabular-nums">~{baseTdp}W</span>
          <span className="text-[10px] text-slate-400 block">RAM & NVMe</span>
        </div>

        <div className="p-2 rounded bg-[#0A0A10] border border-cyan-500/30">
          <span className="text-cyan-400 block text-[11px]">Rec. Minimum PSU</span>
          <span className="font-semibold text-cyan-300 tabular-nums">
            {recommendedWattage > 0 ? `${recommendedWattage}W` : '0W'}
          </span>
          <span className="text-[10px] text-slate-400 block">+150W safety margin</span>
        </div>
      </div>

      {/* Advisory feedback text */}
      <div className="mt-3 flex items-start gap-2 text-xs">
        {selectedWattage === 0 ? (
          <div className="flex items-center gap-1.5 text-slate-400">
            <Info className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
            <span>Select a Power Supply Unit with at least <strong className="text-white">{recommendedWattage}W</strong> to guarantee stable operation.</span>
          </div>
        ) : selectedWattage < totalSystemTdp ? (
          <div className="flex items-center gap-1.5 text-rose-400">
            <ShieldAlert className="w-3.5 h-3.5 shrink-0" />
            <span>Critical: Selected {selectedWattage}W PSU cannot power this rig's ~{totalSystemTdp}W load!</span>
          </div>
        ) : selectedWattage < recommendedWattage ? (
          <div className="flex items-center gap-1.5 text-amber-400">
            <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
            <span>Warning: {selectedWattage}W is sufficient for base draw, but lacks the recommended 150W buffer for GPU power transients.</span>
          </div>
        ) : (
          <div className="flex items-center gap-1.5 text-emerald-400">
            <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
            <span>Optimal: {selectedWattage}W unit provides safe headroom for overclocking and sustained boost clocks.</span>
          </div>
        )}
      </div>
    </div>
  );
};
