import React from 'react';
import { CompatibilityCheck } from '../../types/index.ts';
import { CheckCircle2, AlertTriangle, ShieldCheck, XCircle, Cpu, HardDrive, Box, Zap } from 'lucide-react';

interface CompatibilityAlertsProps {
  compatibility: CompatibilityCheck;
}

export const CompatibilityAlerts: React.FC<CompatibilityAlertsProps> = ({ compatibility }) => {
  const { isCompatible, socketMatch, formFactorMatch, gpuClearanceMatch, psuWattageMatch } = compatibility;

  return (
    <div className="rounded-xl bg-[#12121B] border border-[#232338] p-4 sm:p-5">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          {isCompatible ? (
            <div className="p-1 rounded bg-emerald-500/10 text-emerald-400">
              <ShieldCheck className="w-4 h-4" />
            </div>
          ) : (
            <div className="p-1 rounded bg-rose-500/10 text-rose-400">
              <AlertTriangle className="w-4 h-4" />
            </div>
          )}
          <h4 className="text-sm font-semibold text-white tracking-wide">
            Automated Rig Compatibility Matrix
          </h4>
        </div>
        <span
          className={`text-xs font-mono px-2 py-0.5 rounded border ${
            isCompatible
              ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
              : 'bg-rose-500/10 border-rose-500/30 text-rose-300'
          }`}
        >
          {isCompatible ? 'ALL SYSTEMS GO' : `${compatibility.allIssues.length} ISSUES FOUND`}
        </span>
      </div>

      <div className="space-y-2 text-xs">
        {/* 1. Socket Check */}
        <div
          className={`p-2.5 rounded-lg border flex items-start gap-2.5 transition-colors ${
            socketMatch.compatible
              ? 'bg-[#0E0E16] border-[#1F1F30] text-slate-300'
              : 'bg-rose-950/20 border-rose-600/40 text-rose-200'
          }`}
        >
          <div className="mt-0.5 shrink-0">
            {socketMatch.compatible ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            ) : (
              <XCircle className="w-4 h-4 text-rose-400" />
            )}
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-1.5 font-medium text-white mb-0.5">
              <Cpu className="w-3.5 h-3.5 text-cyan-400" />
              <span>CPU & Motherboard Socket</span>
            </div>
            <p className="text-[11px] leading-relaxed text-slate-400">{socketMatch.message}</p>
          </div>
        </div>

        {/* 2. Form Factor Check */}
        <div
          className={`p-2.5 rounded-lg border flex items-start gap-2.5 transition-colors ${
            formFactorMatch.compatible
              ? 'bg-[#0E0E16] border-[#1F1F30] text-slate-300'
              : 'bg-rose-950/20 border-rose-600/40 text-rose-200'
          }`}
        >
          <div className="mt-0.5 shrink-0">
            {formFactorMatch.compatible ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            ) : (
              <XCircle className="w-4 h-4 text-rose-400" />
            )}
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-1.5 font-medium text-white mb-0.5">
              <Box className="w-3.5 h-3.5 text-cyan-400" />
              <span>Chassis & Motherboard Form Factor</span>
            </div>
            <p className="text-[11px] leading-relaxed text-slate-400">{formFactorMatch.message}</p>
          </div>
        </div>

        {/* 3. GPU Clearance Check */}
        <div
          className={`p-2.5 rounded-lg border flex items-start gap-2.5 transition-colors ${
            gpuClearanceMatch.compatible
              ? 'bg-[#0E0E16] border-[#1F1F30] text-slate-300'
              : 'bg-rose-950/20 border-rose-600/40 text-rose-200'
          }`}
        >
          <div className="mt-0.5 shrink-0">
            {gpuClearanceMatch.compatible ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            ) : (
              <XCircle className="w-4 h-4 text-rose-400" />
            )}
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-1.5 font-medium text-white mb-0.5">
              <HardDrive className="w-3.5 h-3.5 text-cyan-400" />
              <span>Graphics Card Physical Clearance</span>
            </div>
            <p className="text-[11px] leading-relaxed text-slate-400">{gpuClearanceMatch.message}</p>
          </div>
        </div>

        {/* 4. Power Delivery Check */}
        <div
          className={`p-2.5 rounded-lg border flex items-start gap-2.5 transition-colors ${
            psuWattageMatch.compatible
              ? 'bg-[#0E0E16] border-[#1F1F30] text-slate-300'
              : 'bg-amber-950/20 border-amber-600/40 text-amber-200'
          }`}
        >
          <div className="mt-0.5 shrink-0">
            {psuWattageMatch.compatible ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            ) : (
              <AlertTriangle className="w-4 h-4 text-amber-400" />
            )}
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-1.5 font-medium text-white mb-0.5">
              <Zap className="w-3.5 h-3.5 text-cyan-400" />
              <span>Power Supply Sizing</span>
            </div>
            <p className="text-[11px] leading-relaxed text-slate-400">{psuWattageMatch.message}</p>
          </div>
        </div>
      </div>
    </div>
  );
};
