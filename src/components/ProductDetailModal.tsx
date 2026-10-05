import React from 'react';
import { Product } from '../types/index.ts';
import { formatPKR } from '../utils/currency.ts';
import { playClickSound, playMountSound } from '../utils/sound.ts';
import { X, ShoppingCart, Cpu, Wrench, Shield, CheckCircle2, Star, Truck } from 'lucide-react';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product) => void;
  onEquipToBuilder?: (product: Product) => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  onClose,
  onAddToCart,
  onEquipToBuilder,
}) => {
  if (!product) return null;

  const handleAdd = () => {
    playClickSound();
    onAddToCart(product);
  };

  const handleEquip = () => {
    playMountSound();
    if (onEquipToBuilder) {
      onEquipToBuilder(product);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div
        className="relative w-full max-w-3xl rounded-2xl bg-[#12121A] border border-[#2B2B42] shadow-2xl overflow-hidden text-slate-100 max-h-[90vh] flex flex-col"
        onClick={e => e.stopPropagation()}
      >
        {/* Header bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#232338] bg-[#161624]">
          <div className="flex items-center gap-2 text-xs font-mono text-cyan-400">
            <span>{product.brand}</span>
            <span>·</span>
            <span className="uppercase">{product.category}</span>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
            {/* Product Image */}
            <div className="relative rounded-xl overflow-hidden bg-black/50 border border-[#26263B] aspect-square flex items-center justify-center p-4">
              <img
                src={product.image}
                alt={product.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-contain hover:scale-105 transition-transform duration-300"
              />
              {product.tags && product.tags.length > 0 && (
                <div className="absolute top-3 left-3 flex flex-wrap gap-1">
                  {product.tags.map(t => (
                    <span
                      key={t}
                      className="px-2 py-0.5 text-[10px] font-mono rounded bg-cyan-950/80 text-cyan-300 border border-cyan-800"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* Info & Specs */}
            <div className="space-y-4">
              <div>
                <h3 className="text-xl font-bold text-white tracking-tight">
                  {product.name}
                </h3>
                <div className="flex items-center gap-2 mt-1 text-xs text-slate-400">
                  <div className="flex items-center text-amber-400">
                    <Star className="w-3.5 h-3.5 fill-current" />
                    <span className="ml-1 font-semibold text-slate-200">{product.rating}</span>
                  </div>
                  <span>·</span>
                  <span>{product.reviewsCount} Customer Reviews</span>
                  <span>·</span>
                  <span className="text-emerald-400">In Stock ({product.stockCount} units)</span>
                </div>
              </div>

              {/* Price */}
              <div className="p-3.5 rounded-xl bg-[#0B0B11] border border-[#202030] flex items-baseline justify-between">
                <div>
                  <span className="text-xs font-mono text-slate-400 block">PRICE IN PAKISTAN</span>
                  <div className="text-2xl font-bold font-mono text-white tabular-nums">
                    {formatPKR(product.pricePKR)}
                  </div>
                </div>
                {product.originalPricePKR && (
                  <div className="text-xs text-slate-500 line-through font-mono">
                    {formatPKR(product.originalPricePKR)}
                  </div>
                )}
              </div>

              <p className="text-xs text-slate-300 leading-relaxed">
                {product.description}
              </p>

              {/* Trust badges */}
              <div className="space-y-1.5 text-xs text-slate-400 border-t border-[#232338] pt-3">
                <div className="flex items-center gap-2">
                  <Shield className="w-3.5 h-3.5 text-cyan-400" />
                  <span>1-Year Official Brand Warranty in Pakistan</span>
                </div>
                <div className="flex items-center gap-2">
                  <Truck className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Express TCS / Leopard Shipping (2-3 Business Days)</span>
                </div>
              </div>
            </div>
          </div>

          {/* Deep Specifications Table */}
          <div>
            <h4 className="text-sm font-semibold text-white tracking-wide mb-3 flex items-center gap-2">
              <Cpu className="w-4 h-4 text-cyan-400" />
              <span>Full Technical Specifications Sheet</span>
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono">
              {product.specs.socketType && (
                <div className="p-2.5 rounded-lg bg-[#0E0E17] border border-[#1E1E2C] flex justify-between">
                  <span className="text-slate-400">Socket Platform</span>
                  <span className="text-white font-medium">{product.specs.socketType}</span>
                </div>
              )}
              {product.specs.coresThreads && (
                <div className="p-2.5 rounded-lg bg-[#0E0E17] border border-[#1E1E2C] flex justify-between">
                  <span className="text-slate-400">Cores / Threads</span>
                  <span className="text-white font-medium">{product.specs.coresThreads}</span>
                </div>
              )}
              {product.specs.baseClock && (
                <div className="p-2.5 rounded-lg bg-[#0E0E17] border border-[#1E1E2C] flex justify-between">
                  <span className="text-slate-400">Base Clock</span>
                  <span className="text-white font-medium">{product.specs.baseClock}</span>
                </div>
              )}
              {product.specs.maxBoostClock && (
                <div className="p-2.5 rounded-lg bg-[#0E0E17] border border-[#1E1E2C] flex justify-between">
                  <span className="text-slate-400">Boost Clock</span>
                  <span className="text-white font-medium">{product.specs.maxBoostClock}</span>
                </div>
              )}
              {product.specs.vram && (
                <div className="p-2.5 rounded-lg bg-[#0E0E17] border border-[#1E1E2C] flex justify-between">
                  <span className="text-slate-400">Video Memory</span>
                  <span className="text-white font-medium">{product.specs.vram}</span>
                </div>
              )}
              {product.specs.tdp !== undefined && (
                <div className="p-2.5 rounded-lg bg-[#0E0E17] border border-[#1E1E2C] flex justify-between">
                  <span className="text-slate-400">Thermal Design Power (TDP)</span>
                  <span className="text-cyan-400 font-medium">{product.specs.tdp} Watts</span>
                </div>
              )}
              {product.specs.dimensions && (
                <div className="p-2.5 rounded-lg bg-[#0E0E17] border border-[#1E1E2C] flex justify-between">
                  <span className="text-slate-400">Physical Dimensions</span>
                  <span className="text-white font-medium">{product.specs.dimensions}</span>
                </div>
              )}
              {product.specs.formFactor && (
                <div className="p-2.5 rounded-lg bg-[#0E0E17] border border-[#1E1E2C] flex justify-between">
                  <span className="text-slate-400">Form Factor</span>
                  <span className="text-white font-medium">{product.specs.formFactor}</span>
                </div>
              )}
              {product.specs.ramType && (
                <div className="p-2.5 rounded-lg bg-[#0E0E17] border border-[#1E1E2C] flex justify-between">
                  <span className="text-slate-400">Memory Support</span>
                  <span className="text-white font-medium">{product.specs.ramType}</span>
                </div>
              )}
              {product.specs.nvmeBays !== undefined && (
                <div className="p-2.5 rounded-lg bg-[#0E0E17] border border-[#1E1E2C] flex justify-between">
                  <span className="text-slate-400">NVMe M.2 Bays</span>
                  <span className="text-white font-medium">{product.specs.nvmeBays} Slots</span>
                </div>
              )}
              {product.specs.hasWifi !== undefined && (
                <div className="p-2.5 rounded-lg bg-[#0E0E17] border border-[#1E1E2C] flex justify-between">
                  <span className="text-slate-400">Wireless Connectivity</span>
                  <span className="text-white font-medium">{product.specs.wifiVersion || 'Yes'}</span>
                </div>
              )}
              {product.specs.switchType && (
                <div className="p-2.5 rounded-lg bg-[#0E0E17] border border-[#1E1E2C] flex justify-between">
                  <span className="text-slate-400">Switch Type</span>
                  <span className="text-white font-medium">{product.specs.switchType}</span>
                </div>
              )}
              {product.specs.pollingRate && (
                <div className="p-2.5 rounded-lg bg-[#0E0E17] border border-[#1E1E2C] flex justify-between">
                  <span className="text-slate-400">Polling Rate</span>
                  <span className="text-white font-medium">{product.specs.pollingRate}</span>
                </div>
              )}
              {product.specs.dpi && (
                <div className="p-2.5 rounded-lg bg-[#0E0E17] border border-[#1E1E2C] flex justify-between">
                  <span className="text-slate-400">Max Sensor DPI</span>
                  <span className="text-white font-medium">{product.specs.dpi.toLocaleString()} DPI</span>
                </div>
              )}
              {product.specs.batteryLife && (
                <div className="p-2.5 rounded-lg bg-[#0E0E17] border border-[#1E1E2C] flex justify-between">
                  <span className="text-slate-400">Battery Life</span>
                  <span className="text-white font-medium">{product.specs.batteryLife}</span>
                </div>
              )}
              {product.specs.weightCapacityKg && (
                <div className="p-2.5 rounded-lg bg-[#0E0E17] border border-[#1E1E2C] flex justify-between">
                  <span className="text-slate-400">Weight Capacity</span>
                  <span className="text-white font-medium">{product.specs.weightCapacityKg} kg</span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Action Footer */}
        <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-[#232338] bg-[#161624]">
          {onEquipToBuilder && (
            <button
              onClick={handleEquip}
              className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold flex items-center gap-1.5 transition-colors"
            >
              <Wrench className="w-4 h-4 text-cyan-400" />
              <span>Configure in Live Rig Builder</span>
            </button>
          )}

          <button
            onClick={handleAdd}
            className="px-5 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-black text-xs font-bold font-heading tracking-wide flex items-center gap-2 transition-all shadow-lg shadow-cyan-500/20"
          >
            <ShoppingCart className="w-4 h-4 text-black" />
            <span>Add to Cart ({formatPKR(product.pricePKR)})</span>
          </button>
        </div>
      </div>
    </div>
  );
};
