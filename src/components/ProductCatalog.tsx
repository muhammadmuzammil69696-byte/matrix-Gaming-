import React, { useState, useMemo } from 'react';
import { Product, ProductCategory } from '../types/index.ts';
import { formatPKR } from '../utils/currency.ts';
import { playClickSound, playMountSound } from '../utils/sound.ts';
import { ProductDetailModal } from './ProductDetailModal.tsx';
import {
  Search,
  SlidersHorizontal,
  Flame,
  Wrench,
  ShoppingCart,
  Star,
  Cpu,
  Layers,
  Sparkles,
  ArrowUpDown
} from 'lucide-react';

interface ProductCatalogProps {
  products: Product[];
  onAddToCart: (product: Product) => void;
  onEquipToBuilder: (product: Product) => void;
}

type CategoryFilter = 'all' | ProductCategory | 'memory_storage';

export const ProductCatalog: React.FC<ProductCatalogProps> = ({
  products,
  onAddToCart,
  onEquipToBuilder,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBrand, setSelectedBrand] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'rating'>('featured');
  const [maxPrice, setMaxPrice] = useState<number>(700000);
  const [inspectingProduct, setInspectingProduct] = useState<Product | null>(null);

  // Extract unique brands for filter
  const allBrands = useMemo(() => {
    const brands = new Set<string>();
    products.forEach(p => {
      const cleanBrand = p.brand.split('/')[0].trim();
      brands.add(cleanBrand);
    });
    return Array.from(brands);
  }, [products]);

  // Filtered & sorted products
  const filteredProducts = useMemo(() => {
    return products
      .filter(product => {
        // Category check
        if (selectedCategory !== 'all') {
          if (selectedCategory === 'memory_storage') {
            if (product.category !== 'ram' && product.category !== 'storage') return false;
          } else if (product.category !== selectedCategory) {
            return false;
          }
        }

        // Brand check
        if (selectedBrand !== 'all') {
          if (!product.brand.toLowerCase().includes(selectedBrand.toLowerCase())) return false;
        }

        // Search check
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase();
          const matchName = product.name.toLowerCase().includes(q);
          const matchBrand = product.brand.toLowerCase().includes(q);
          const matchDesc = product.description.toLowerCase().includes(q);
          const matchTag = product.tags?.some(t => t.toLowerCase().includes(q));
          if (!matchName && !matchBrand && !matchDesc && !matchTag) return false;
        }

        // Price check
        if (product.pricePKR > maxPrice) return false;

        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'price-asc') return a.pricePKR - b.pricePKR;
        if (sortBy === 'price-desc') return b.pricePKR - a.pricePKR;
        if (sortBy === 'rating') return b.rating - a.rating;
        return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
      });
  }, [products, selectedCategory, selectedBrand, searchQuery, maxPrice, sortBy]);

  const categoriesList: { id: CategoryFilter; label: string }[] = [
    { id: 'all', label: 'All Inventory' },
    { id: 'gpu', label: 'Graphics Cards' },
    { id: 'cpu', label: 'Processors' },
    { id: 'motherboard', label: 'Motherboards' },
    { id: 'peripherals', label: 'Keyboards & Mice' },
    { id: 'furniture', label: 'Desks & Chairs' },
    { id: 'memory_storage', label: 'RAM & NVMe' },
    { id: 'psu', label: 'Power Supplies' },
    { id: 'case', label: 'Chassis' },
  ];

  return (
    <section id="catalog" className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <div className="flex items-center gap-2 text-cyan-400 text-xs font-mono tracking-widest uppercase mb-1">
            <Cpu className="w-3.5 h-3.5" />
            <span>Exhaustive Hardware Inventory</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Component Storefront
          </h2>
          <p className="text-slate-400 text-sm max-w-2xl mt-1">
            Every major tier of graphics cards, processors, low-latency DDR5, ergonomic gaming furniture, and ultra-lightweight esports peripherals available nationwide in Pakistan.
          </p>
        </div>

        {/* Live inventory tally */}
        <div className="text-xs font-mono text-slate-400">
          SHOWING <span className="text-white font-bold">{filteredProducts.length}</span> OF{' '}
          <span className="text-cyan-400">{products.length}</span> HARDWARE ENTITIES
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="space-y-4 mb-8">
        {/* Interactive Category Segmented Tabs */}
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none border-b border-[#232338]">
          {categoriesList.map(cat => (
            <button
              key={cat.id}
              onClick={() => {
                playClickSound();
                setSelectedCategory(cat.id);
              }}
              className={`px-3.5 py-2 text-xs font-medium rounded-lg transition-all whitespace-nowrap shrink-0 border ${
                selectedCategory === cat.id
                  ? 'bg-cyan-500/10 border-cyan-500/40 text-cyan-300 shadow-sm'
                  : 'bg-[#12121A] border-[#1F1F30] text-slate-400 hover:text-slate-200 hover:border-slate-600'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Search, Brand, Price and Sort Controls */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 bg-[#11111A] border border-[#232338] p-3.5 rounded-xl">
          {/* Search input */}
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search RTX 4090, AM5, 8000Hz..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full bg-[#0B0B11] border border-[#232338] rounded-lg pl-9 pr-3 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 transition-colors"
            />
          </div>

          {/* Brand Filter */}
          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-400 font-mono shrink-0">Brand:</span>
            <select
              value={selectedBrand}
              onChange={e => setSelectedBrand(e.target.value)}
              className="w-full bg-[#0B0B11] border border-[#232338] rounded-lg px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-cyan-400 transition-colors"
            >
              <option value="all">All Manufacturers</option>
              {allBrands.map(brand => (
                <option key={brand} value={brand}>
                  {brand}
                </option>
              ))}
            </select>
          </div>

          {/* Sort By */}
          <div className="flex items-center gap-2">
            <ArrowUpDown className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            <select
              value={sortBy}
              onChange={e => setSortBy(e.target.value as typeof sortBy)}
              className="w-full bg-[#0B0B11] border border-[#232338] rounded-lg px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-cyan-400 transition-colors"
            >
              <option value="featured">Sort: Featured First</option>
              <option value="price-asc">Price: Lowest to Highest</option>
              <option value="price-desc">Price: Highest to Lowest</option>
              <option value="rating">Top Customer Rated</option>
            </select>
          </div>

          {/* Price Range Slider */}
          <div className="flex flex-col justify-center">
            <div className="flex justify-between text-[11px] font-mono text-slate-400 mb-1">
              <span>Max:</span>
              <span className="text-white font-semibold tabular-nums">{formatPKR(maxPrice)}</span>
            </div>
            <input
              type="range"
              min={20000}
              max={700000}
              step={10000}
              value={maxPrice}
              onChange={e => setMaxPrice(Number(e.target.value))}
              className="w-full h-1.5 bg-[#1F1F30] rounded-lg appearance-none cursor-pointer accent-cyan-400"
            />
          </div>
        </div>
      </div>

      {/* Product Cards Grid: 3-column desktop layout with generous whitespace */}
      {filteredProducts.length === 0 ? (
        <div className="text-center py-16 px-4 rounded-2xl bg-[#12121A] border border-[#232338]">
          <Cpu className="w-12 h-12 text-slate-600 mx-auto mb-3" />
          <h3 className="text-lg font-semibold text-white">No hardware matches your criteria</h3>
          <p className="text-xs text-slate-400 mt-1 max-w-sm mx-auto">
            Try adjusting your search query, increasing your price range limit, or switching category filters.
          </p>
          <button
            onClick={() => {
              setSelectedCategory('all');
              setSelectedBrand('all');
              setSearchQuery('');
              setMaxPrice(700000);
            }}
            className="mt-4 px-4 py-2 text-xs font-semibold rounded-lg bg-cyan-500 text-black hover:bg-cyan-400 transition-colors"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map(product => {
            return (
              <div
                key={product.id}
                onClick={() => setInspectingProduct(product)}
                className="group relative rounded-2xl bg-[#13131E] border border-[#222235] hover:border-cyan-500/50 transition-all duration-300 flex flex-col overflow-hidden hover:-translate-y-1 hover:shadow-xl cursor-pointer"
              >
                {/* Product Image Stage (65-75% visual dominance on solid dark backdrop) */}
                <div className="relative w-full aspect-[4/3] bg-[#0C0C12] border-b border-[#1E1E2C] flex items-center justify-center p-6 overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
                  />

                  {/* Stock status indicator */}
                  <div className="absolute top-3 right-3 text-[11px] font-mono text-emerald-400 flex items-center gap-1 bg-[#101018]/90 px-2 py-0.5 rounded border border-[#222235]">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span>In Stock</span>
                  </div>
                </div>

                {/* Content Section */}
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    {/* Unboxed metadata line with typographic separators (anti-slop standard) */}
                    <div className="flex items-center gap-2 text-xs text-slate-400 font-mono mb-1.5">
                      <span className="text-cyan-400 font-semibold">{product.brand}</span>
                      <span aria-hidden="true">·</span>
                      <span className="uppercase">{product.category}</span>
                      {product.specs.socketType && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span>Socket {product.specs.socketType}</span>
                        </>
                      )}
                      {product.specs.vram && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span>{product.specs.vram}</span>
                        </>
                      )}
                    </div>

                    {/* Product Title */}
                    <h3 className="text-base font-semibold text-white tracking-tight leading-snug line-clamp-2 group-hover:text-cyan-300 transition-colors">
                      {product.name}
                    </h3>

                    {/* Key Attributes String */}
                    <p className="text-xs text-slate-400 line-clamp-2 mt-2 leading-relaxed">
                      {product.description}
                    </p>
                  </div>

                  {/* Price Baseline & Action Controls */}
                  <div className="mt-5 pt-4 border-t border-[#1F1F30] flex items-center justify-between gap-3">
                    <div>
                      <span className="text-[10px] font-mono text-slate-400 block uppercase">
                        PRICE IN PKR
                      </span>
                      <div className="font-mono font-bold text-white text-lg tabular-nums">
                        {formatPKR(product.pricePKR)}
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      {/* Equip to Rig Builder */}
                      {['gpu', 'cpu', 'motherboard', 'ram', 'storage', 'cooler', 'psu', 'case'].includes(product.category) && (
                        <button
                          onClick={e => {
                            e.stopPropagation();
                            playMountSound();
                            onEquipToBuilder(product);
                          }}
                          className="p-2 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-cyan-400 transition-colors border border-slate-700"
                          title="Equip into Live Rig Builder"
                        >
                          <Wrench className="w-4 h-4" />
                        </button>
                      )}

                      {/* Quick Add to Cart */}
                      <button
                        onClick={e => {
                          e.stopPropagation();
                          playClickSound();
                          onAddToCart(product);
                        }}
                        className="px-3.5 py-2 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-black font-semibold text-xs flex items-center gap-1.5 transition-all shadow-md shadow-cyan-500/20 active:scale-95"
                      >
                        <ShoppingCart className="w-3.5 h-3.5 text-black" />
                        <span>Add</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Product Detail Modal */}
      <ProductDetailModal
        product={inspectingProduct}
        onClose={() => setInspectingProduct(null)}
        onAddToCart={product => onAddToCart(product)}
        onEquipToBuilder={product => onEquipToBuilder(product)}
      />
    </section>
  );
};
