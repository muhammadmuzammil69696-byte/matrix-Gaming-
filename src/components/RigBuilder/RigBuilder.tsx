import React, { useState } from 'react';
import { Product, RigBuild, CartItem } from '../../types/index.ts';
import { RigVisualCanvas } from './RigVisualCanvas.tsx';
import { PowerDrawMeter } from './PowerDrawMeter.tsx';
import { CompatibilityAlerts } from './CompatibilityAlerts.tsx';
import { calculateRigCompatibility, calculateRigTotalPKR } from '../../utils/compatibility.ts';
import { formatPKR } from '../../utils/currency.ts';
import { playMountSound, playClickSound, playSuccessSound } from '../../utils/sound.ts';
import {
  Cpu,
  Layers,
  HardDrive,
  Database,
  Flame,
  Zap,
  Box,
  ShoppingCart,
  Bookmark,
  Share2,
  Trash2,
  Check,
  ChevronDown,
  ChevronUp,
  Sparkles,
  RefreshCw,
  Plus,
  MonitorCheck
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface RigBuilderProps {
  products: Product[];
  currentBuild: RigBuild;
  onUpdateBuild: (updated: Partial<RigBuild>) => void;
  onAddToCart: (item: CartItem) => void;
  onSaveBuild: (build: RigBuild) => void;
}

type SlotKey = 'cpu' | 'motherboard' | 'gpu' | 'ram' | 'storage' | 'cooler' | 'psu' | 'case';

interface SlotDefinition {
  key: SlotKey;
  label: string;
  category: Product['category'];
  icon: React.ComponentType<{ className?: string }>;
  description: string;
}

const RIG_SLOTS: SlotDefinition[] = [
  { key: 'cpu', label: 'Processor (CPU)', category: 'cpu', icon: Cpu, description: 'Compute core & socket architecture' },
  { key: 'motherboard', label: 'Motherboard', category: 'motherboard', icon: Layers, description: 'Chipset, VRM & form factor match' },
  { key: 'gpu', label: 'Graphics Card (GPU)', category: 'gpu', icon: Flame, description: 'Display rendering, ray tracing & VRAM' },
  { key: 'ram', label: 'Memory (RAM)', category: 'ram', icon: Database, description: 'High-frequency DDR5 memory kit' },
  { key: 'storage', label: 'Storage (NVMe SSD)', category: 'storage', icon: HardDrive, description: 'Gen4 high-speed OS & game drive' },
  { key: 'cooler', label: 'CPU Cooler', category: 'cooler', icon: RefreshCw, description: '360mm ARGB AIO or dual-tower cooling' },
  { key: 'psu', label: 'Power Supply (PSU)', category: 'psu', icon: Zap, description: 'ATX 3.0 certified wattage delivery' },
  { key: 'case', label: 'Chassis / Case', category: 'case', icon: Box, description: 'Tempered glass airflow housing' },
];

export const RigBuilder: React.FC<RigBuilderProps> = ({
  products,
  currentBuild,
  onUpdateBuild,
  onAddToCart,
  onSaveBuild,
}) => {
  const [activeSlot, setActiveSlot] = useState<SlotKey>('cpu');
  const [showItemizedBreakdown, setShowItemizedBreakdown] = useState(false);
  const [copiedNotification, setCopiedNotification] = useState(false);

  const compatibility = calculateRigCompatibility(currentBuild);
  const totalPKR = calculateRigTotalPKR(currentBuild);

  // Filter available products for active slot
  const currentSlotDef = RIG_SLOTS.find(s => s.key === activeSlot)!;
  const slotProducts = products.filter(p => p.category === currentSlotDef.category);

  // Preset Loaders
  const loadPreset = (presetName: 'bilal' | 'ayesha' | 'value') => {
    playMountSound();
    if (presetName === 'bilal') {
      // The Enthusiast Custom Builder (Bilal, 22) - 4K High End Rig
      const cpu = products.find(p => p.id === 'cpu-intel-14900k');
      const mobo = products.find(p => p.id === 'mobo-asus-z790-hero');
      const gpu = products.find(p => p.id === 'gpu-rtx-4090');
      const ram = products.find(p => p.id === 'ram-corsair-dominator-64gb');
      const storage = products.find(p => p.id === 'storage-samsung-990-pro-2tb');
      const cooler = products.find(p => p.id === 'cooler-lianli-galahad-360');
      const psu = products.find(p => p.id === 'psu-corsair-rm1000x-shift');
      const chassis = products.find(p => p.id === 'case-lianli-o11-vision');

      onUpdateBuild({
        name: "Bilal's 4K Ultra Cyber Rig",
        cpu,
        motherboard: mobo,
        gpu,
        ram,
        storage,
        cooler,
        psu,
        case: chassis,
        rgbColor: 'cyan',
      });
    } else if (presetName === 'ayesha') {
      // The Competitive Esports Gamer (Ayesha, 19)
      const cpu = products.find(p => p.id === 'cpu-amd-7800x3d');
      const mobo = products.find(p => p.id === 'mobo-gigabyte-b650-aorus-elite');
      const gpu = products.find(p => p.id === 'gpu-rtx-4070-ti-super');
      const ram = products.find(p => p.id === 'ram-gskill-trident-32gb');
      const storage = products.find(p => p.id === 'storage-kingston-kc3000-1tb');
      const cooler = products.find(p => p.id === 'cooler-deepcool-ak620-digital');
      const psu = products.find(p => p.id === 'psu-seasonic-focus-850w');
      const chassis = products.find(p => p.id === 'case-nzxt-h9-flow');

      onUpdateBuild({
        name: "Ayesha's Esports Destroyer",
        cpu,
        motherboard: mobo,
        gpu,
        ram,
        storage,
        cooler,
        psu,
        case: chassis,
        rgbColor: 'magenta',
      });
    } else {
      // Value 1440p Beast
      const cpu = products.find(p => p.id === 'cpu-amd-7600x');
      const mobo = products.find(p => p.id === 'mobo-asrock-b650m-pro');
      const gpu = products.find(p => p.id === 'gpu-rx-7800-xt');
      const ram = products.find(p => p.id === 'ram-gskill-trident-32gb');
      const storage = products.find(p => p.id === 'storage-kingston-kc3000-1tb');
      const cooler = products.find(p => p.id === 'cooler-deepcool-ak620-digital');
      const psu = products.find(p => p.id === 'psu-evga-750w-gold');
      const chassis = products.find(p => p.id === 'case-ssupd-meshlicious');

      onUpdateBuild({
        name: 'Matrix Apex 1440p Beast',
        cpu,
        motherboard: mobo,
        gpu,
        ram,
        storage,
        cooler,
        psu,
        case: chassis,
        rgbColor: 'emerald',
      });
    }
  };

  const handleSelectProduct = (slot: SlotKey, product: Product) => {
    playMountSound();
    onUpdateBuild({ [slot]: product });
  };

  const handleRemoveProduct = (slot: SlotKey) => {
    playClickSound();
    onUpdateBuild({ [slot]: undefined });
  };

  const handleClearBuild = () => {
    playClickSound();
    onUpdateBuild({
      name: 'Custom Cyber Rig',
      cpu: undefined,
      gpu: undefined,
      motherboard: undefined,
      ram: undefined,
      storage: undefined,
      cooler: undefined,
      psu: undefined,
      case: undefined,
    });
  };

  const handleAddAllToCart = () => {
    playSuccessSound();
    confetti({
      particleCount: 75,
      spread: 60,
      origin: { y: 0.65 },
      colors: ['#00F0FF', '#FF0055', '#00FF66'],
    });

    const componentsSummary = [
      currentBuild.cpu && { categoryName: 'CPU', name: currentBuild.cpu.name, price: currentBuild.cpu.pricePKR },
      currentBuild.motherboard && { categoryName: 'Motherboard', name: currentBuild.motherboard.name, price: currentBuild.motherboard.pricePKR },
      currentBuild.gpu && { categoryName: 'GPU', name: currentBuild.gpu.name, price: currentBuild.gpu.pricePKR },
      currentBuild.ram && { categoryName: 'RAM', name: currentBuild.ram.name, price: currentBuild.ram.pricePKR },
      currentBuild.storage && { categoryName: 'Storage', name: currentBuild.storage.name, price: currentBuild.storage.pricePKR },
      currentBuild.cooler && { categoryName: 'Cooler', name: currentBuild.cooler.name, price: currentBuild.cooler.pricePKR },
      currentBuild.psu && { categoryName: 'Power Supply', name: currentBuild.psu.name, price: currentBuild.psu.pricePKR },
      currentBuild.case && { categoryName: 'Chassis', name: currentBuild.case.name, price: currentBuild.case.pricePKR },
    ].filter(Boolean) as { categoryName: string; name: string; price: number }[];

    // Package entire rig as a high-fidelity bundled custom rig item
    const customRigProduct: Product = {
      id: `rig-${Date.now()}`,
      name: currentBuild.name || 'Gaming Matrix Custom Rig',
      brand: 'Gaming Matrix',
      category: 'case',
      pricePKR: totalPKR,
      inStock: true,
      stockCount: 1,
      image: currentBuild.gpu?.image || currentBuild.case?.image || products[0].image,
      description: `Complete custom assembled gaming workstation: ${componentsSummary.map(c => c.name).join(' + ')}. Professionally assembled, thermal tested, stress-benched, and protected under full nationwide warranty.`,
      specs: {},
      rating: 5.0,
      reviewsCount: 1,
    };

    onAddToCart({
      id: customRigProduct.id,
      product: customRigProduct,
      quantity: 1,
      isCustomRig: true,
      rigComponents: componentsSummary,
    });
  };

  const handleShareBuild = () => {
    playClickSound();
    const summaryLines = [
      `⚡ ${currentBuild.name || 'Gaming Matrix Custom Rig'} Specification:`,
      currentBuild.cpu ? `• CPU: ${currentBuild.cpu.name} (${formatPKR(currentBuild.cpu.pricePKR)})` : '',
      currentBuild.motherboard ? `• Motherboard: ${currentBuild.motherboard.name} (${formatPKR(currentBuild.motherboard.pricePKR)})` : '',
      currentBuild.gpu ? `• GPU: ${currentBuild.gpu.name} (${formatPKR(currentBuild.gpu.pricePKR)})` : '',
      currentBuild.ram ? `• RAM: ${currentBuild.ram.name} (${formatPKR(currentBuild.ram.pricePKR)})` : '',
      currentBuild.storage ? `• Storage: ${currentBuild.storage.name} (${formatPKR(currentBuild.storage.pricePKR)})` : '',
      currentBuild.cooler ? `• Cooler: ${currentBuild.cooler.name} (${formatPKR(currentBuild.cooler.pricePKR)})` : '',
      currentBuild.psu ? `• PSU: ${currentBuild.psu.name} (${formatPKR(currentBuild.psu.pricePKR)})` : '',
      currentBuild.case ? `• Case: ${currentBuild.case.name} (${formatPKR(currentBuild.case.pricePKR)})` : '',
      `Total Cost: ${formatPKR(totalPKR)}`,
      `Configured on Gaming Matrix Pakistan (https://gamingmatrix.pk)`,
    ]
      .filter(Boolean)
      .join('\n');

    navigator.clipboard.writeText(summaryLines);
    setCopiedNotification(true);
    setTimeout(() => setCopiedNotification(false), 2500);
  };

  return (
    <section id="rig-builder" className="py-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <div className="flex items-center gap-2 text-cyan-400 text-xs font-mono tracking-widest uppercase mb-1">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Interactive Hardware Workshop</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Live PC Setup Previewer
          </h2>
          <p className="text-slate-400 text-sm max-w-2xl mt-1">
            Map out socket architecture, thermal dissipation, 150W PSU safety headroom, and real-time Pakistani Rupee costing inside our interactive visual chassis.
          </p>
        </div>

        {/* Quick Presets for Bilal & Ayesha & Value */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-mono text-slate-400 mr-1">Load Presets:</span>
          <button
            onClick={() => loadPreset('bilal')}
            className="px-3 py-1.5 text-xs font-mono rounded-lg bg-cyan-950/40 border border-cyan-500/30 text-cyan-300 hover:bg-cyan-900/50 hover:border-cyan-400 transition-all flex items-center gap-1.5"
            title="Bilal (22): 4K Ultra Rig with RTX 4090 & i9-14900K"
          >
            <Flame className="w-3.5 h-3.5 text-cyan-400" />
            <span>Bilal's 4K Ultra</span>
          </button>
          <button
            onClick={() => loadPreset('ayesha')}
            className="px-3 py-1.5 text-xs font-mono rounded-lg bg-rose-950/40 border border-rose-500/30 text-rose-300 hover:bg-rose-900/50 hover:border-rose-400 transition-all flex items-center gap-1.5"
            title="Ayesha (19): Competitive Esports Rig with Ryzen 7 7800X3D & 4070 Ti Super"
          >
            <MonitorCheck className="w-3.5 h-3.5 text-rose-400" />
            <span>Ayesha's Esports</span>
          </button>
          <button
            onClick={() => loadPreset('value')}
            className="px-3 py-1.5 text-xs font-mono rounded-lg bg-emerald-950/40 border border-emerald-500/30 text-emerald-300 hover:bg-emerald-900/50 hover:border-emerald-400 transition-all flex items-center gap-1.5"
            title="1440p High-FPS Value Beast"
          >
            <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
            <span>1440p Beast</span>
          </button>
        </div>
      </div>

      {/* Main Grid: Visual Canvas Left (or Sticky on Desktop), Hardware Selector Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Canvas, Power Draw & Compatibility (5 cols) */}
        <div className="lg:col-span-6 space-y-5 lg:sticky lg:top-24">
          <RigVisualCanvas
            build={currentBuild}
            onUpdateBuild={onUpdateBuild}
            compatibility={compatibility}
          />

          {/* Real-time Power Draw Meter */}
          <PowerDrawMeter build={currentBuild} compatibility={compatibility} />

          {/* Compatibility Engine Alerts */}
          <CompatibilityAlerts compatibility={compatibility} />
        </div>

        {/* Right Column: Component Slots & Part Picker (6 cols) */}
        <div className="lg:col-span-6 space-y-6">
          {/* Build Name & Action Bar */}
          <div className="p-4 rounded-xl bg-[#12121B] border border-[#232338] flex flex-wrap items-center justify-between gap-3">
            <div className="flex-1 min-w-[200px]">
              <label className="text-[11px] font-mono text-slate-400 block mb-1">
                Rig Configuration Title:
              </label>
              <input
                type="text"
                value={currentBuild.name}
                onChange={e => onUpdateBuild({ name: e.target.value })}
                className="w-full bg-[#090910] border border-[#26263B] rounded-lg px-3 py-1.5 text-sm text-white font-medium focus:outline-none focus:border-cyan-400 transition-colors"
                placeholder="Name your custom rig..."
              />
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => onSaveBuild(currentBuild)}
                className="px-3 py-2 text-xs font-medium rounded-lg bg-slate-800 text-slate-200 hover:bg-slate-700 hover:text-white transition-colors flex items-center gap-1.5 border border-slate-700"
                title="Save this build to customer profile"
              >
                <Bookmark className="w-3.5 h-3.5 text-cyan-400" />
                <span>Save</span>
              </button>

              <button
                onClick={handleShareBuild}
                className="px-3 py-2 text-xs font-medium rounded-lg bg-slate-800 text-slate-200 hover:bg-slate-700 hover:text-white transition-colors flex items-center gap-1.5 border border-slate-700"
                title="Copy spec sheet to clipboard"
              >
                {copiedNotification ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-emerald-400">Copied!</span>
                  </>
                ) : (
                  <>
                    <Share2 className="w-3.5 h-3.5 text-slate-300" />
                    <span>Share</span>
                  </>
                )}
              </button>

              <button
                onClick={handleClearBuild}
                className="p-2 text-xs rounded-lg text-slate-400 hover:text-rose-400 hover:bg-rose-950/30 transition-colors border border-transparent hover:border-rose-900/40"
                title="Clear all components"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Component Slots Navigation Tabs */}
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none border-b border-[#232338]">
            {RIG_SLOTS.map(slot => {
              const Icon = slot.icon;
              const isSelected = activeSlot === slot.key;
              const hasComponent = !!currentBuild[slot.key];

              return (
                <button
                  key={slot.key}
                  onClick={() => {
                    playClickSound();
                    setActiveSlot(slot.key);
                  }}
                  className={`px-3 py-2 text-xs font-medium rounded-lg transition-all flex items-center gap-2 whitespace-nowrap shrink-0 border ${
                    isSelected
                      ? 'bg-cyan-500/10 border-cyan-500/40 text-cyan-300 shadow-sm'
                      : hasComponent
                      ? 'bg-[#151522] border-[#2B2B40] text-slate-200 hover:border-slate-600'
                      : 'bg-[#101018] border-[#1D1D2C] text-slate-400 hover:text-slate-300'
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${isSelected ? 'text-cyan-400' : hasComponent ? 'text-emerald-400' : 'text-slate-400'}`} />
                  <span>{slot.label.split(' ')[0]}</span>
                  {hasComponent && <Check className="w-3 h-3 text-emerald-400" />}
                </button>
              );
            })}
          </div>

          {/* Currently Selected Component in this slot */}
          {currentBuild[activeSlot] ? (
            <div className="p-4 rounded-xl bg-[#141420] border border-cyan-500/30 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <img
                  src={currentBuild[activeSlot]!.image}
                  alt={currentBuild[activeSlot]!.name}
                  className="w-14 h-14 object-cover rounded-lg bg-slate-900 border border-[#2B2B40]"
                />
                <div>
                  <div className="text-[11px] font-mono text-cyan-400 uppercase">
                    Mounted in {currentSlotDef.label}
                  </div>
                  <h4 className="text-sm font-semibold text-white">
                    {currentBuild[activeSlot]!.name}
                  </h4>
                  <div className="text-xs text-slate-400 mt-0.5">
                    {currentBuild[activeSlot]!.specs.socketType && (
                      <span className="font-mono text-slate-300 mr-2">
                        Socket {currentBuild[activeSlot]!.specs.socketType}
                      </span>
                    )}
                    {currentBuild[activeSlot]!.specs.tdp && (
                      <span className="font-mono text-slate-300 mr-2">
                        {currentBuild[activeSlot]!.specs.tdp}W TDP
                      </span>
                    )}
                    <span className="font-mono font-semibold text-cyan-300 tabular-nums">
                      {formatPKR(currentBuild[activeSlot]!.pricePKR)}
                    </span>
                  </div>
                </div>
              </div>

              <button
                onClick={() => handleRemoveProduct(activeSlot)}
                className="px-3 py-1.5 text-xs text-rose-400 hover:bg-rose-950/40 rounded-lg border border-rose-900/40 transition-colors shrink-0"
              >
                Remove
              </button>
            </div>
          ) : (
            <div className="p-4 rounded-xl bg-[#0D0D15] border border-dashed border-[#242436] text-center">
              <p className="text-xs text-slate-400">
                No <span className="text-slate-200">{currentSlotDef.label}</span> selected yet.
                Choose an option from the catalog below:
              </p>
            </div>
          )}

          {/* Component Options List */}
          <div className="space-y-3">
            <div className="flex items-center justify-between text-xs text-slate-400 font-mono">
              <span>AVAILABLE OPTIONS ({slotProducts.length})</span>
              <span>PRICING IN PKR</span>
            </div>

            <div className="space-y-2.5 max-h-[460px] overflow-y-auto pr-1">
              {slotProducts.map(product => {
                const isSelected = currentBuild[activeSlot]?.id === product.id;

                // Check socket clash preview
                let hasSocketWarning = false;
                if (activeSlot === 'cpu' && currentBuild.motherboard) {
                  hasSocketWarning = product.specs.socketType !== currentBuild.motherboard.specs.socketType;
                } else if (activeSlot === 'motherboard' && currentBuild.cpu) {
                  hasSocketWarning = product.specs.socketType !== currentBuild.cpu.specs.socketType;
                }

                return (
                  <div
                    key={product.id}
                    onClick={() => handleSelectProduct(activeSlot, product)}
                    className={`p-3.5 rounded-xl border cursor-pointer transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                      isSelected
                        ? 'bg-cyan-950/30 border-cyan-500/60 shadow-[0_0_15px_-3px_rgba(0,240,255,0.2)]'
                        : hasSocketWarning
                        ? 'bg-[#12121B] border-amber-900/30 hover:border-amber-700/50'
                        : 'bg-[#11111A] border-[#202030] hover:border-slate-600 hover:bg-[#151522]'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-12 h-12 rounded-lg object-cover bg-black/40 border border-[#2B2B40] shrink-0"
                      />
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-[11px] font-mono text-slate-400 uppercase">
                            {product.brand}
                          </span>
                          {hasSocketWarning && (
                            <span className="text-[10px] font-mono text-amber-400 bg-amber-950/60 px-1.5 py-0.5 rounded border border-amber-800">
                              Socket Mismatch
                            </span>
                          )}
                        </div>
                        <h4 className="text-sm font-semibold text-white leading-tight">
                          {product.name}
                        </h4>

                        {/* Specs row */}
                        <div className="flex flex-wrap items-center gap-2 text-[11px] text-slate-400 mt-1 font-mono">
                          {product.specs.socketType && <span>Socket: {product.specs.socketType}</span>}
                          {product.specs.vram && <span>VRAM: {product.specs.vram}</span>}
                          {product.specs.tdp && <span>TDP: {product.specs.tdp}W</span>}
                          {product.specs.capacityGb && <span>{product.specs.capacityGb}GB {product.specs.speedMhz}MHz</span>}
                          {product.specs.storageCapacity && <span>{product.specs.storageCapacity}</span>}
                          {product.specs.wattage && <span>{product.specs.wattage}W {product.specs.efficiencyRating}</span>}
                        </div>
                      </div>
                    </div>

                    <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-center gap-2 shrink-0">
                      <div className="font-mono font-bold text-white text-sm tabular-nums">
                        {formatPKR(product.pricePKR)}
                      </div>

                      <button
                        onClick={e => {
                          e.stopPropagation();
                          handleSelectProduct(activeSlot, product);
                        }}
                        className={`px-3 py-1 text-xs font-medium rounded-lg transition-all ${
                          isSelected
                            ? 'bg-cyan-500 text-black font-semibold'
                            : 'bg-slate-800 text-slate-200 hover:bg-slate-700'
                        }`}
                      >
                        {isSelected ? 'Equipped' : 'Equip'}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Pricing & Checkout Summary Box */}
          <div className="p-5 rounded-2xl bg-[#0F0F18] border border-[#232338] space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-xs font-mono text-slate-400 block">ESTIMATED INVESTMENT</span>
                <div className="text-2xl sm:text-3xl font-bold font-mono text-white text-glow-cyan tabular-nums">
                  {formatPKR(totalPKR)}
                </div>
              </div>

              {/* Itemized breakdown toggle */}
              <button
                onClick={() => setShowItemizedBreakdown(!showItemizedBreakdown)}
                className="text-xs font-mono text-cyan-400 hover:text-cyan-300 flex items-center gap-1 transition-colors"
              >
                <span>{showItemizedBreakdown ? 'Hide Breakdown' : 'Itemized Breakdown'}</span>
                {showItemizedBreakdown ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
              </button>
            </div>

            {/* Collapsible itemized pricing list */}
            {showItemizedBreakdown && (
              <div className="pt-3 border-t border-[#1F1F30] space-y-1.5 text-xs font-mono">
                {RIG_SLOTS.map(slot => {
                  const item = currentBuild[slot.key];
                  if (!item) return null;
                  return (
                    <div key={slot.key} className="flex justify-between items-center text-slate-300">
                      <span className="text-slate-400 truncate max-w-[240px]">
                        {slot.label.split(' ')[0]}: {item.name}
                      </span>
                      <span className="font-semibold text-white tabular-nums">
                        {formatPKR(item.pricePKR)}
                      </span>
                    </div>
                  );
                })}
              </div>
            )}

            {/* Nationwide Pakistani Perks */}
            <div className="grid grid-cols-2 gap-2 text-[11px] text-slate-400 font-mono pt-2">
              <div className="flex items-center gap-1.5 text-slate-300">
                <Check className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                <span>Free Insured TCS Shipping</span>
              </div>
              <div className="flex items-center gap-1.5 text-slate-300">
                <Check className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                <span>Stress-Test & Cable-Loomed</span>
              </div>
            </div>

            {/* CTA: Add Complete Rig to Cart */}
            <button
              onClick={handleAddAllToCart}
              disabled={totalPKR === 0}
              className={`w-full py-3.5 rounded-xl font-heading text-base font-bold tracking-wide flex items-center justify-center gap-2 transition-all shadow-lg ${
                totalPKR > 0
                  ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-black hover:from-cyan-400 hover:to-blue-500 shadow-cyan-500/25 active:scale-[0.99]'
                  : 'bg-slate-800 text-slate-500 cursor-not-allowed'
              }`}
            >
              <ShoppingCart className="w-5 h-5 text-black" />
              <span>ADD COMPLETE RIG TO CART ({formatPKR(totalPKR)})</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
