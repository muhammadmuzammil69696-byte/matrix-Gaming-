import React from 'react';
import { CartItem } from '../types/index.ts';
import { formatPKR } from '../utils/currency.ts';
import { playClickSound } from '../utils/sound.ts';
import { X, Trash2, Plus, Minus, ShoppingBag, ArrowRight, ShieldCheck, Truck } from 'lucide-react';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onProceedToCheckout: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onProceedToCheckout,
}) => {
  if (!isOpen) return null;

  const totalAmount = items.reduce(
    (sum, item) => sum + item.product.pricePKR * item.quantity,
    0
  );

  const freeShippingThreshold = 50000;
  const isFreeShipping = totalAmount >= freeShippingThreshold;
  const shippingRemaining = Math.max(0, freeShippingThreshold - totalAmount);

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-sm animate-in fade-in duration-200">
      <div
        className="w-full max-w-md bg-[#0F0F17] border-l border-[#232338] h-full flex flex-col shadow-2xl animate-in slide-in-from-right duration-300"
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-[#232338] bg-[#12121C]">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-cyan-400" />
            <h3 className="text-lg font-bold text-white tracking-wide">
              Cart Drawer ({items.reduce((s, i) => s + i.quantity, 0)})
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

        {/* Free Shipping Across Pakistan Progress Indicator */}
        <div className="px-6 py-3 bg-[#161624] border-b border-[#232338] text-xs">
          <div className="flex items-center justify-between mb-1.5 font-mono">
            <span className="text-slate-400 flex items-center gap-1.5">
              <Truck className="w-3.5 h-3.5 text-cyan-400" />
              <span>Nationwide Shipping</span>
            </span>
            <span className={isFreeShipping ? 'text-emerald-400 font-bold' : 'text-slate-300'}>
              {isFreeShipping ? 'FREE INSURED DELIVERY UNLOCKED' : `Add ${formatPKR(shippingRemaining)} for Free Delivery`}
            </span>
          </div>
          <div className="w-full h-1.5 bg-[#0B0B10] rounded-full overflow-hidden">
            <div
              className={`h-full transition-all duration-500 ${isFreeShipping ? 'bg-emerald-400' : 'bg-cyan-500'}`}
              style={{ width: `${Math.min(100, Math.round((totalAmount / freeShippingThreshold) * 100))}%` }}
            />
          </div>
        </div>

        {/* Items List */}
        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
          {items.length === 0 ? (
            <div className="text-center py-20">
              <ShoppingBag className="w-12 h-12 text-slate-600 mx-auto mb-3" />
              <h4 className="text-sm font-semibold text-white">Your cart is currently empty</h4>
              <p className="text-xs text-slate-400 mt-1 max-w-xs mx-auto">
                Explore our RTX 40 & RX 7000 inventory or customize your dream battlestation in the Live Rig Builder.
              </p>
            </div>
          ) : (
            items.map(item => (
              <div
                key={item.id}
                className="p-3.5 rounded-xl bg-[#141420] border border-[#232338] flex flex-col gap-3"
              >
                <div className="flex items-start gap-3">
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    className="w-16 h-16 rounded-lg object-contain bg-black/40 border border-[#2B2B40] shrink-0 p-1"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5 text-[10px] font-mono text-cyan-400 uppercase">
                      <span>{item.product.brand}</span>
                      {item.isCustomRig && (
                        <span className="text-emerald-400 font-semibold">· BUNDLED RIG</span>
                      )}
                    </div>
                    <h4 className="text-xs font-semibold text-white truncate">
                      {item.product.name}
                    </h4>
                    <div className="font-mono text-xs font-bold text-white mt-1 tabular-nums">
                      {formatPKR(item.product.pricePKR)}
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      playClickSound();
                      onRemoveItem(item.id);
                    }}
                    className="p-1 text-slate-400 hover:text-rose-400 transition-colors"
                    title="Remove item"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                {/* If custom rig, list out components summary */}
                {item.isCustomRig && item.rigComponents && (
                  <div className="p-2 rounded bg-[#0A0A10] border border-[#1E1E2C] text-[10px] font-mono text-slate-400 space-y-1">
                    <span className="text-slate-300 block font-semibold">Mounted Components:</span>
                    {item.rigComponents.map((c, idx) => (
                      <div key={idx} className="flex justify-between truncate">
                        <span>{c.categoryName}: {c.name}</span>
                      </div>
                    ))}
                  </div>
                )}

                {/* Quantity adjustments */}
                <div className="flex items-center justify-between border-t border-[#1E1E2C] pt-2">
                  <span className="text-[11px] font-mono text-slate-400">Quantity</span>
                  <div className="flex items-center gap-2 bg-[#0C0C12] border border-[#232338] rounded-lg px-2 py-1">
                    <button
                      onClick={() => onUpdateQuantity(item.id, -1)}
                      className="text-slate-400 hover:text-white transition-colors"
                      disabled={item.quantity <= 1}
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="text-xs font-mono font-semibold text-white px-1">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => onUpdateQuantity(item.id, 1)}
                      className="text-slate-400 hover:text-white transition-colors"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer with Subtotal & Checkout Button */}
        {items.length > 0 && (
          <div className="p-6 border-t border-[#232338] bg-[#12121C] space-y-4">
            <div className="space-y-1.5 text-xs font-mono">
              <div className="flex justify-between text-slate-400">
                <span>Subtotal</span>
                <span className="text-white tabular-nums">{formatPKR(totalAmount)}</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Insured TCS Shipping</span>
                <span className={isFreeShipping ? 'text-emerald-400' : 'text-white'}>
                  {isFreeShipping ? 'FREE' : 'Rs. 1,500'}
                </span>
              </div>
              <div className="flex justify-between text-sm font-bold text-white pt-2 border-t border-[#232338]">
                <span>Total Amount (PKR)</span>
                <span className="text-cyan-400 text-base tabular-nums">
                  {formatPKR(isFreeShipping ? totalAmount : totalAmount + 1500)}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2 text-[11px] text-slate-400 justify-center">
              <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
              <span>COD / SadaPay / Nayapay / Meezan Bank / Cards</span>
            </div>

            <button
              onClick={() => {
                playClickSound();
                onProceedToCheckout();
              }}
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-black font-heading font-bold text-sm tracking-wide flex items-center justify-center gap-2 hover:from-cyan-400 hover:to-blue-500 transition-all shadow-lg shadow-cyan-500/20 active:scale-[0.99]"
            >
              <span>PROCEED TO SECURE CHECKOUT</span>
              <ArrowRight className="w-4 h-4 text-black" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
