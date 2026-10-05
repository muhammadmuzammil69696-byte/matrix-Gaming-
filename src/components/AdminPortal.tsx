import React, { useState } from 'react';
import { Product, Order, SavedBuild, FulfillmentStatus, PaymentStatus } from '../types/index.ts';
import { formatPKR } from '../utils/currency.ts';
import { playClickSound } from '../utils/sound.ts';
import {
  X,
  Package,
  Layers,
  Database,
  TrendingUp,
  AlertTriangle,
  CheckCircle2,
  Clock,
  Truck,
  ShieldCheck,
  Search,
  Plus,
  Minus,
  RefreshCw,
  Eye,
  Sliders,
  Users
} from 'lucide-react';

interface AdminPortalProps {
  isOpen: boolean;
  onClose: () => void;
  products: Product[];
  onUpdateProductStock: (productId: string, newStock: number) => void;
  orders: Order[];
  onUpdateOrderStatus: (orderId: string, fulfillment: FulfillmentStatus, payment: PaymentStatus) => void;
  savedBuilds: SavedBuild[];
}

export const AdminPortal: React.FC<AdminPortalProps> = ({
  isOpen,
  onClose,
  products,
  onUpdateProductStock,
  orders,
  onUpdateOrderStatus,
  savedBuilds,
}) => {
  if (!isOpen) return null;

  const [activeTab, setActiveTab] = useState<'inventory' | 'orders' | 'database'>('inventory');
  const [inventorySearch, setInventorySearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  // Revenue & Statistics
  const totalRevenuePKR = orders.reduce((sum, ord) => sum + ord.totalAmountPKR, 0);
  const lowStockCount = products.filter(p => p.stockCount <= 5).length;
  const pendingOrdersCount = orders.filter(o => o.fulfillmentStatus !== 'delivered').length;

  const filteredProducts = products.filter(p => {
    if (selectedCategory !== 'all' && p.category !== selectedCategory) return false;
    if (inventorySearch.trim()) {
      const q = inventorySearch.toLowerCase();
      return p.name.toLowerCase().includes(q) || p.brand.toLowerCase().includes(q);
    }
    return true;
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
      <div
        className="relative w-full max-w-5xl rounded-2xl bg-[#0F0F18] border border-[#2B2B42] shadow-2xl overflow-hidden text-slate-100 max-h-[92vh] flex flex-col"
        onClick={e => e.stopPropagation()}
      >
        {/* Top Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#232338] bg-[#141422]">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
              <Sliders className="w-4 h-4" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-bold text-white tracking-wide">
                  STORE ADMINISTRATOR WORKSPACE
                </span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-950/60 text-emerald-400 border border-emerald-800">
                  SECURE AUTHENTICATED
                </span>
              </div>
              <p className="text-xs text-slate-400">
                Inventory monitoring, fulfillment tracking & customer database schema operations
              </p>
            </div>
          </div>

          <button
            onClick={() => {
              playClickSound();
              onClose();
            }}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Operational KPI Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-6 bg-[#0B0B11] border-b border-[#202030] text-xs font-mono">
          <div className="p-3 rounded-xl bg-[#141422] border border-[#232338]">
            <span className="text-slate-400 block text-[11px] mb-1">TOTAL SALES REVENUE</span>
            <div className="text-lg font-bold text-cyan-400 tabular-nums">
              {formatPKR(totalRevenuePKR)}
            </div>
            <span className="text-[10px] text-slate-400">Pakistani Rupees</span>
          </div>

          <div className="p-3 rounded-xl bg-[#141422] border border-[#232338]">
            <span className="text-slate-400 block text-[11px] mb-1">ACTIVE ORDERS</span>
            <div className="text-lg font-bold text-white tabular-nums">
              {pendingOrdersCount} In Fulfillment
            </div>
            <span className="text-[10px] text-emerald-400">TCS / Leopard Ready</span>
          </div>

          <div className="p-3 rounded-xl bg-[#141422] border border-[#232338]">
            <span className="text-slate-400 block text-[11px] mb-1">LOW STOCK ALERTS</span>
            <div className={`text-lg font-bold tabular-nums ${lowStockCount > 0 ? 'text-amber-400' : 'text-emerald-400'}`}>
              {lowStockCount} Hardware Units
            </div>
            <span className="text-[10px] text-slate-400">&le; 5 units threshold</span>
          </div>

          <div className="p-3 rounded-xl bg-[#141422] border border-[#232338]">
            <span className="text-slate-400 block text-[11px] mb-1">DATABASE RECORDS</span>
            <div className="text-lg font-bold text-white tabular-nums">
              {orders.length + savedBuilds.length + products.length} Entities
            </div>
            <span className="text-[10px] text-cyan-400">PRD Relational Model</span>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b border-[#232338] bg-[#12121D] px-6 text-xs font-mono">
          <button
            onClick={() => {
              playClickSound();
              setActiveTab('inventory');
            }}
            className={`py-3 px-4 border-b-2 font-medium transition-colors flex items-center gap-2 ${
              activeTab === 'inventory'
                ? 'border-cyan-400 text-cyan-300'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Package className="w-4 h-4" />
            <span>Inventory Logistics ({products.length})</span>
          </button>

          <button
            onClick={() => {
              playClickSound();
              setActiveTab('orders');
            }}
            className={`py-3 px-4 border-b-2 font-medium transition-colors flex items-center gap-2 ${
              activeTab === 'orders'
                ? 'border-cyan-400 text-cyan-300'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Truck className="w-4 h-4" />
            <span>Fulfillment Pipeline ({orders.length})</span>
          </button>

          <button
            onClick={() => {
              playClickSound();
              setActiveTab('database');
            }}
            className={`py-3 px-4 border-b-2 font-medium transition-colors flex items-center gap-2 ${
              activeTab === 'database'
                ? 'border-cyan-400 text-cyan-300'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Database className="w-4 h-4" />
            <span>Database Architecture (PRD Sec. 7)</span>
          </button>
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-6">
          {/* ================= TAB 1: INVENTORY MANAGEMENT ================= */}
          {activeTab === 'inventory' && (
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row gap-3 justify-between items-center">
                <div className="relative w-full sm:w-80">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="Filter inventory item..."
                    value={inventorySearch}
                    onChange={e => setInventorySearch(e.target.value)}
                    className="w-full bg-[#0B0B11] border border-[#26263B] rounded-lg pl-9 pr-3 py-1.5 text-xs text-white focus:outline-none focus:border-cyan-400"
                  />
                </div>

                <div className="flex items-center gap-2 w-full sm:w-auto">
                  <span className="text-xs font-mono text-slate-400 shrink-0">Category:</span>
                  <select
                    value={selectedCategory}
                    onChange={e => setSelectedCategory(e.target.value)}
                    className="bg-[#0B0B11] border border-[#26263B] rounded-lg px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-cyan-400"
                  >
                    <option value="all">All Categories</option>
                    <option value="gpu">Graphics Cards</option>
                    <option value="cpu">Processors</option>
                    <option value="motherboard">Motherboards</option>
                    <option value="peripherals">Peripherals</option>
                    <option value="furniture">Furniture</option>
                    <option value="ram">RAM</option>
                    <option value="storage">Storage</option>
                    <option value="psu">PSUs</option>
                    <option value="case">Cases</option>
                  </select>
                </div>
              </div>

              {/* Inventory Table */}
              <div className="rounded-xl border border-[#232338] overflow-hidden bg-[#11111A]">
                <table className="w-full text-left text-xs font-mono">
                  <thead className="bg-[#161624] text-slate-400 border-b border-[#232338]">
                    <tr>
                      <th className="p-3">Hardware Component</th>
                      <th className="p-3">Category</th>
                      <th className="p-3">Price (PKR)</th>
                      <th className="p-3">Stock Units</th>
                      <th className="p-3 text-right">Quick Stock Controls</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#1D1D2C]">
                    {filteredProducts.map(p => {
                      const isLow = p.stockCount <= 5;
                      return (
                        <tr key={p.id} className="hover:bg-[#151522] transition-colors">
                          <td className="p-3">
                            <div className="font-semibold text-white truncate max-w-xs">{p.name}</div>
                            <div className="text-[11px] text-slate-400">{p.brand}</div>
                          </td>
                          <td className="p-3 uppercase text-slate-300">{p.category}</td>
                          <td className="p-3 font-semibold text-cyan-300 tabular-nums">
                            {formatPKR(p.pricePKR)}
                          </td>
                          <td className="p-3">
                            <span
                              className={`px-2 py-0.5 rounded text-[11px] ${
                                isLow
                                  ? 'bg-amber-950/60 text-amber-300 border border-amber-800'
                                  : 'bg-emerald-950/60 text-emerald-300 border border-emerald-800'
                              }`}
                            >
                              {p.stockCount} units {isLow && '(Low)'}
                            </span>
                          </td>
                          <td className="p-3 text-right">
                            <div className="inline-flex items-center gap-1.5 bg-[#0C0C12] border border-[#2B2B40] rounded-lg p-1">
                              <button
                                onClick={() => onUpdateProductStock(p.id, Math.max(0, p.stockCount - 1))}
                                className="p-1 hover:text-white text-slate-400 transition-colors"
                                title="Decrease stock"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="px-2 text-white font-bold tabular-nums">
                                {p.stockCount}
                              </span>
                              <button
                                onClick={() => onUpdateProductStock(p.id, p.stockCount + 1)}
                                className="p-1 hover:text-white text-slate-400 transition-colors"
                                title="Increase stock"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* ================= TAB 2: ORDERS MANAGEMENT ================= */}
          {activeTab === 'orders' && (
            <div className="space-y-4">
              {orders.length === 0 ? (
                <div className="text-center py-12 text-slate-400 text-xs font-mono">
                  No orders placed yet. Orders created via checkout will automatically populate here.
                </div>
              ) : (
                orders.map(order => (
                  <div
                    key={order.orderId}
                    className="p-4 rounded-xl bg-[#12121D] border border-[#232338] space-y-3"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#1E1E2D] pb-3 text-xs font-mono">
                      <div>
                        <span className="text-cyan-400 font-bold text-sm mr-2">{order.orderId}</span>
                        <span className="text-slate-400">
                          {new Date(order.createdAt).toLocaleDateString()} at{' '}
                          {new Date(order.createdAt).toLocaleTimeString()}
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="text-slate-400">Total:</span>
                        <span className="text-white font-bold text-sm tabular-nums">
                          {formatPKR(order.totalAmountPKR)}
                        </span>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-mono">
                      {/* Customer Info */}
                      <div>
                        <span className="text-slate-400 block mb-1 text-[11px]">CUSTOMER DETAILS</span>
                        <div className="text-white font-semibold">{order.customer.fullName}</div>
                        <div className="text-slate-300">{order.customer.phone}</div>
                        <div className="text-slate-400 text-[11px]">{order.customer.streetAddress}, {order.customer.city}</div>
                      </div>

                      {/* Items */}
                      <div>
                        <span className="text-slate-400 block mb-1 text-[11px]">ITEMS PURCHASED</span>
                        <div className="space-y-1">
                          {order.items.map((i, idx) => (
                            <div key={idx} className="text-slate-300 truncate">
                              • {i.quantity}x {i.product.name}
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Status Management */}
                      <div className="space-y-2">
                        <div>
                          <label className="text-slate-400 block text-[11px] mb-1">
                            FULFILLMENT STATUS
                          </label>
                          <select
                            value={order.fulfillmentStatus}
                            onChange={e =>
                              onUpdateOrderStatus(
                                order.orderId,
                                e.target.value as FulfillmentStatus,
                                order.paymentStatus
                              )
                            }
                            className="w-full bg-[#0C0C14] border border-[#28283E] rounded-lg px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-cyan-400"
                          >
                            <option value="pending">Pending</option>
                            <option value="assembled">Assembled</option>
                            <option value="quality_checked">Quality Checked</option>
                            <option value="shipped">Shipped via TCS</option>
                            <option value="delivered">Delivered</option>
                          </select>
                        </div>

                        <div>
                          <label className="text-slate-400 block text-[11px] mb-1">PAYMENT STATUS</label>
                          <select
                            value={order.paymentStatus}
                            onChange={e =>
                              onUpdateOrderStatus(
                                order.orderId,
                                order.fulfillmentStatus,
                                e.target.value as PaymentStatus
                              )
                            }
                            className="w-full bg-[#0C0C14] border border-[#28283E] rounded-lg px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-cyan-400"
                          >
                            <option value="pending">Pending</option>
                            <option value="verified">Verified</option>
                            <option value="paid">Paid & Cleared</option>
                          </select>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {/* ================= TAB 3: RELATIONAL DATABASE ARCHITECTURE (PRD SECTION 7) ================= */}
          {activeTab === 'database' && (
            <div className="space-y-6">
              <div className="p-4 rounded-xl bg-cyan-950/20 border border-cyan-500/30 text-xs">
                <h4 className="font-bold text-white mb-1">
                  PRD Section 7: Customer Database Architecture Specification
                </h4>
                <p className="text-slate-300">
                  Relational entities mapped out for operational compliance with Pakistani e-commerce regulations, tracking customer credentials, order lifecycle, and custom rig configurations.
                </p>
              </div>

              {/* The Three Collections */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-mono">
                {/* 1. Customers Collection */}
                <div className="p-4 rounded-xl bg-[#12121C] border border-[#232338] space-y-3">
                  <div className="flex items-center gap-2 text-cyan-400 font-bold">
                    <Users className="w-4 h-4" />
                    <span>Customers Collection</span>
                  </div>
                  <div className="space-y-1.5 text-slate-300 text-[11px]">
                    <div>• <code>uuid</code>: Primary Key (UUIDv4)</div>
                    <div>• <code>full_name</code>: string</div>
                    <div>• <code>email</code>: string (unique)</div>
                    <div>• <code>password_hash</code>: bcrypt/argon2</div>
                    <div>• <code>phone_number</code>: +92 3XX XXXXXXX</div>
                    <div>• <code>saved_addresses</code>: JSON Array</div>
                  </div>
                  <div className="p-2 rounded bg-[#090910] text-[10px] text-slate-400">
                    Sample Record: Bilal Khan (+92 300 8472910, Lahore)
                  </div>
                </div>

                {/* 2. Orders Collection */}
                <div className="p-4 rounded-xl bg-[#12121C] border border-[#232338] space-y-3">
                  <div className="flex items-center gap-2 text-emerald-400 font-bold">
                    <Truck className="w-4 h-4" />
                    <span>Orders Collection</span>
                  </div>
                  <div className="space-y-1.5 text-slate-300 text-[11px]">
                    <div>• <code>order_id</code>: GM-2026-XXXX</div>
                    <div>• <code>customer_id</code>: Foreign Key (UUID)</div>
                    <div>• <code>items_list</code>: JSON Array</div>
                    <div>• <code>total_amount_pkr</code>: integer</div>
                    <div>• <code>payment_status</code>: enum</div>
                    <div>• <code>fulfillment_status</code>: enum</div>
                  </div>
                  <div className="p-2 rounded bg-[#090910] text-[10px] text-slate-400">
                    Active Records: {orders.length} order entities
                  </div>
                </div>

                {/* 3. SavedBuilds Collection */}
                <div className="p-4 rounded-xl bg-[#12121C] border border-[#232338] space-y-3">
                  <div className="flex items-center gap-2 text-amber-400 font-bold">
                    <Layers className="w-4 h-4" />
                    <span>SavedBuilds Collection</span>
                  </div>
                  <div className="space-y-1.5 text-slate-300 text-[11px]">
                    <div>• <code>build_id</code>: BLD-XXXX</div>
                    <div>• <code>customer_id</code>: Foreign Key (UUID)</div>
                    <div>• <code>components</code>: JSON Object</div>
                    <div>• <code>total_price_pkr</code>: integer</div>
                    <div>• <code>created_at</code>: ISO timestamp</div>
                  </div>
                  <div className="p-2 rounded bg-[#090910] text-[10px] text-slate-400">
                    Saved Configurations: {savedBuilds.length} builds stored
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
