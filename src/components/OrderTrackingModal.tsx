import React, { useState } from 'react';
import { Order } from '../types/index.ts';
import { formatPKR } from '../utils/currency.ts';
import { playClickSound } from '../utils/sound.ts';
import { X, Search, Truck, CheckCircle2, Clock, ShieldCheck, MapPin, PackageCheck } from 'lucide-react';

interface OrderTrackingModalProps {
  isOpen: boolean;
  onClose: () => void;
  orders: Order[];
}

export const OrderTrackingModal: React.FC<OrderTrackingModalProps> = ({
  isOpen,
  onClose,
  orders,
}) => {
  if (!isOpen) return null;

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(
    orders.length > 0 ? orders[0] : null
  );

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    playClickSound();
    const query = searchQuery.trim().toLowerCase();
    const found = orders.find(
      o =>
        o.orderId.toLowerCase().includes(query) ||
        o.customer.phone.includes(query) ||
        o.trackingNumber.toLowerCase().includes(query)
    );
    if (found) {
      setSelectedOrder(found);
    }
  };

  const steps = [
    { key: 'pending', label: 'Payment Verified', desc: 'Transaction approved & OTP verified' },
    { key: 'assembled', label: 'Precision Assembled', desc: 'Mounted & cable-loomed in Lahore cleanroom' },
    { key: 'quality_checked', label: 'Stress Benchmarked', desc: 'Passed 4K FurMark & Cinebench thermal run' },
    { key: 'shipped', label: 'Dispatched via TCS', desc: 'Air cargo booked with transit insurance' },
    { key: 'delivered', label: 'Delivered', desc: 'Package received & signed by customer' },
  ];

  const getStepIndex = (status: Order['fulfillmentStatus']) => {
    switch (status) {
      case 'pending': return 0;
      case 'assembled': return 1;
      case 'quality_checked': return 2;
      case 'shipped': return 3;
      case 'delivered': return 4;
      default: return 1;
    }
  };

  const currentStepIdx = selectedOrder ? getStepIndex(selectedOrder.fulfillmentStatus) : 1;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div
        className="relative w-full max-w-2xl rounded-2xl bg-[#11111A] border border-[#2B2B40] shadow-2xl overflow-hidden text-slate-100 max-h-[90vh] flex flex-col"
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#232338] bg-[#151522]">
          <div className="flex items-center gap-2">
            <Truck className="w-5 h-5 text-cyan-400" />
            <h3 className="text-base font-bold text-white tracking-wide">
              Live Nationwide Order Tracking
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

        {/* Search Bar */}
        <div className="p-6 pb-2 border-b border-[#202030] bg-[#0E0E16]">
          <form onSubmit={handleSearch} className="flex gap-2">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Enter Order ID (e.g. GM-2026-9842) or Phone Number..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="w-full bg-[#08080E] border border-[#26263B] rounded-lg pl-9 pr-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 font-mono"
              />
            </div>
            <button
              type="submit"
              className="px-4 py-2 bg-cyan-500 text-black font-semibold text-xs rounded-lg hover:bg-cyan-400 transition-colors"
            >
              Track
            </button>
          </form>
        </div>

        {/* Body Content */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          {selectedOrder ? (
            <div className="space-y-6">
              {/* Order Info Banner */}
              <div className="p-4 rounded-xl bg-[#151522] border border-[#26263B] flex flex-wrap items-center justify-between gap-3 font-mono text-xs">
                <div>
                  <span className="text-slate-400 block text-[11px]">ORDER IDENTIFIER</span>
                  <span className="text-base font-bold text-cyan-400">{selectedOrder.orderId}</span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[11px]">TCS WAYBILL / TRACKING</span>
                  <span className="text-white font-semibold">{selectedOrder.trackingNumber}</span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[11px]">DESTINATION</span>
                  <span className="text-white font-semibold">{selectedOrder.customer.city}, PK</span>
                </div>
              </div>

              {/* Step Progress Timeline */}
              <div className="space-y-4">
                <h4 className="text-xs font-mono text-slate-400 uppercase tracking-wider">
                  Fulfillment & Delivery Milestone Timeline:
                </h4>

                <div className="space-y-3 relative before:absolute before:left-3 before:top-3 before:bottom-3 before:w-0.5 before:bg-[#232338]">
                  {steps.map((st, idx) => {
                    const isPassed = idx <= currentStepIdx;
                    const isCurrent = idx === currentStepIdx;

                    return (
                      <div key={st.key} className="flex items-start gap-3 relative pl-1">
                        <div
                          className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 z-10 ${
                            isCurrent
                              ? 'bg-cyan-400 text-black shadow-[0_0_10px_rgba(0,240,255,0.7)]'
                              : isPassed
                              ? 'bg-emerald-500 text-black'
                              : 'bg-[#1C1C2A] text-slate-500 border border-[#2B2B40]'
                          }`}
                        >
                          {isPassed ? (
                            <CheckCircle2 className="w-3.5 h-3.5 fill-current" />
                          ) : (
                            <Clock className="w-3 h-3" />
                          )}
                        </div>

                        <div>
                          <div
                            className={`text-xs font-semibold ${
                              isCurrent ? 'text-cyan-300' : isPassed ? 'text-white' : 'text-slate-500'
                            }`}
                          >
                            {st.label}
                          </div>
                          <div className="text-[11px] text-slate-400">{st.desc}</div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Items included in this order */}
              <div className="p-4 rounded-xl bg-[#0E0E16] border border-[#202030] text-xs font-mono space-y-2">
                <span className="text-slate-400 block font-semibold">SHIPMENT MANIFEST:</span>
                {selectedOrder.items.map((it, idx) => (
                  <div key={idx} className="flex justify-between items-center text-slate-300">
                    <span className="truncate max-w-[280px]">
                      {it.quantity}x {it.product.name}
                    </span>
                    <span className="font-semibold text-white tabular-nums">
                      {formatPKR(it.product.pricePKR * it.quantity)}
                    </span>
                  </div>
                ))}
                <div className="pt-2 border-t border-[#1C1C2A] flex justify-between font-bold text-white">
                  <span>Grand Total:</span>
                  <span className="text-cyan-400 tabular-nums">{formatPKR(selectedOrder.totalAmountPKR)}</span>
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center py-12 text-slate-400 text-xs font-mono">
              Please enter a valid Pakistani order identifier or phone number above to track your delivery.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
