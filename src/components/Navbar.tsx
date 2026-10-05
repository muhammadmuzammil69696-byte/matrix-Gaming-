import React from 'react';
import { ShoppingCart, Volume2, VolumeX, Shield, Bookmark, SlidersHorizontal, Truck } from 'lucide-react';
import { isSoundEnabled, toggleSound, playClickSound } from '../utils/sound.ts';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
  onOpenAdmin: () => void;
  onOpenSavedBuilds: () => void;
  onOpenTracking: () => void;
  savedBuildsCount: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  cartCount,
  onOpenCart,
  onOpenAdmin,
  onOpenSavedBuilds,
  onOpenTracking,
  savedBuildsCount,
}) => {
  const [soundOn, setSoundOn] = React.useState(isSoundEnabled());

  const handleSoundToggle = () => {
    const updated = toggleSound();
    setSoundOn(updated);
    if (updated) playClickSound();
  };

  return (
    <header className="sticky top-0 z-40 bg-[#0B0B0F]/90 backdrop-blur-md border-b border-[#202032]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Zone 1: Brand Wordmark (Single text element wordmark as required by Top Bar Contract) */}
        <a
          href="#"
          className="text-xl font-extrabold tracking-wider text-white font-heading hover:text-cyan-400 transition-colors flex items-center gap-2"
        >
          <span className="w-2.5 h-2.5 rounded-sm bg-cyan-400 shadow-[0_0_8px_#00F0FF]" />
          <span>GAMING MATRIX</span>
        </a>

        {/* Zone 2: 4-6 Nav Links, single line */}
        <nav className="hidden md:flex items-center gap-7 text-xs font-mono font-medium text-slate-300">
          <a
            href="#catalog"
            onClick={playClickSound}
            className="hover:text-cyan-400 transition-colors whitespace-nowrap"
          >
            Hardware Catalog
          </a>
          <a
            href="#rig-builder"
            onClick={playClickSound}
            className="hover:text-cyan-400 transition-colors whitespace-nowrap"
          >
            Live Rig Builder
          </a>
          <button
            onClick={() => {
              playClickSound();
              onOpenTracking();
            }}
            className="hover:text-cyan-400 transition-colors whitespace-nowrap"
          >
            Order Tracking
          </button>
          <button
            onClick={() => {
              playClickSound();
              onOpenSavedBuilds();
            }}
            className="hover:text-cyan-400 transition-colors whitespace-nowrap flex items-center gap-1.5"
          >
            <span>Saved Rigs</span>
            {savedBuildsCount > 0 && (
              <span className="text-[10px] text-cyan-400 font-bold">({savedBuildsCount})</span>
            )}
          </button>
        </nav>

        {/* Zone 3: 1-2 Primary Action Points */}
        <div className="flex items-center gap-2.5">
          {/* Subtle Sound Toggle */}
          <button
            onClick={handleSoundToggle}
            className="p-2 rounded-lg text-slate-400 hover:text-slate-200 hover:bg-[#181824] transition-colors"
            title={soundOn ? 'Mute cyberpunk sound effects' : 'Enable cyberpunk sound effects'}
            aria-label="Toggle Sound"
          >
            {soundOn ? <Volume2 className="w-4 h-4 text-cyan-400" /> : <VolumeX className="w-4 h-4 text-slate-500" />}
          </button>

          {/* Admin Mode Portal Button */}
          <button
            onClick={() => {
              playClickSound();
              onOpenAdmin();
            }}
            className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono bg-[#161624] hover:bg-[#1E1E30] text-slate-300 border border-[#2B2B40] transition-colors"
            title="Open Store Administrator Console"
          >
            <SlidersHorizontal className="w-3.5 h-3.5 text-cyan-400" />
            <span>Store Admin</span>
          </button>

          {/* Shopping Cart Drawer Trigger */}
          <button
            onClick={() => {
              playClickSound();
              onOpenCart();
            }}
            className="relative px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-black text-xs font-bold font-heading tracking-wide flex items-center gap-2 shadow-md shadow-cyan-500/20 hover:from-cyan-400 hover:to-blue-500 transition-all active:scale-95"
            aria-label="View Shopping Cart"
          >
            <ShoppingCart className="w-4 h-4 text-black" />
            <span className="hidden sm:inline">CART</span>
            {cartCount > 0 && (
              <span className="w-5 h-5 rounded-full bg-black text-cyan-400 text-[11px] font-mono font-bold flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
