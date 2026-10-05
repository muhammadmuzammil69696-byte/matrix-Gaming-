import React from 'react';
import { SavedBuild, Product, RigBuild } from '../types/index.ts';
import { formatPKR } from '../utils/currency.ts';
import { playClickSound, playMountSound } from '../utils/sound.ts';
import { X, Bookmark, Wrench, Trash2, ArrowRight } from 'lucide-react';

interface SavedBuildsModalProps {
  isOpen: boolean;
  onClose: () => void;
  savedBuilds: SavedBuild[];
  products: Product[];
  onLoadBuild: (build: RigBuild) => void;
  onDeleteBuild: (buildId: string) => void;
}

export const SavedBuildsModal: React.FC<SavedBuildsModalProps> = ({
  isOpen,
  onClose,
  savedBuilds,
  products,
  onLoadBuild,
  onDeleteBuild,
}) => {
  if (!isOpen) return null;

  const handleLoad = (buildRecord: SavedBuild) => {
    playMountSound();
    const cpu = products.find(p => p.id === buildRecord.components.cpuId);
    const gpu = products.find(p => p.id === buildRecord.components.gpuId);
    const motherboard = products.find(p => p.id === buildRecord.components.motherboardId);
    const ram = products.find(p => p.id === buildRecord.components.ramId);
    const storage = products.find(p => p.id === buildRecord.components.storageId);
    const cooler = products.find(p => p.id === buildRecord.components.coolerId);
    const psu = products.find(p => p.id === buildRecord.components.psuId);
    const chassis = products.find(p => p.id === buildRecord.components.caseId);

    const reconstituted: RigBuild = {
      name: buildRecord.buildName,
      cpu,
      gpu,
      motherboard,
      ram,
      storage,
      cooler,
      psu,
      case: chassis,
      rgbColor: 'cyan',
      sidePanelGlass: true,
      animatedFans: true,
    };

    onLoadBuild(reconstituted);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div
        className="relative w-full max-w-2xl rounded-2xl bg-[#11111A] border border-[#2B2B40] shadow-2xl overflow-hidden text-slate-100 max-h-[85vh] flex flex-col"
        onClick={e => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#232338] bg-[#151522]">
          <div className="flex items-center gap-2">
            <Bookmark className="w-5 h-5 text-cyan-400" />
            <h3 className="text-base font-bold text-white tracking-wide">
              Saved Rig Configurations ({savedBuilds.length})
            </h3>
          </div>
          <button
            onClick={() => {
              playClickSound();
              onClose();
            }}
            className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-4 flex-1">
          {savedBuilds.length === 0 ? (
            <div className="text-center py-16 text-slate-400 text-xs font-mono">
              <Bookmark className="w-10 h-10 text-slate-600 mx-auto mb-2" />
              <p>No saved rigs in your profile yet.</p>
              <p className="mt-1 text-slate-400">
                Design a machine in the Live PC Setup Previewer and hit "Save" to preserve your configuration.
              </p>
            </div>
          ) : (
            savedBuilds.map(b => (
              <div
                key={b.buildId}
                className="p-4 rounded-xl bg-[#151522] border border-[#26263B] flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="text-sm font-bold text-white">{b.buildName}</h4>
                    <span className="text-[10px] font-mono text-cyan-400 px-1.5 py-0.5 rounded bg-cyan-950/60 border border-cyan-800">
                      {b.buildId}
                    </span>
                  </div>
                  <div className="text-xs font-mono text-slate-400 mt-1">
                    Saved on {new Date(b.createdAt).toLocaleDateString()}
                  </div>
                  <div className="font-mono font-bold text-cyan-300 text-sm mt-1 tabular-nums">
                    {formatPKR(b.totalPricePKR)}
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleLoad(b)}
                    className="px-3.5 py-2 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-black font-semibold text-xs flex items-center gap-1.5 transition-all"
                  >
                    <Wrench className="w-3.5 h-3.5 text-black" />
                    <span>Load in Previewer</span>
                  </button>

                  <button
                    onClick={() => onDeleteBuild(b.buildId)}
                    className="p-2 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-rose-950/30 transition-colors"
                    title="Delete saved build"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
