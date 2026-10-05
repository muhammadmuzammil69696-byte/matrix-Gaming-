/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { INITIAL_PRODUCTS } from './data/products.ts';
import {
  Product,
  RigBuild,
  CartItem,
  Order,
  SavedBuild,
  FulfillmentStatus,
  PaymentStatus,
} from './types/index.ts';
import { Navbar } from './components/Navbar.tsx';
import { HeroBanner } from './components/HeroBanner.tsx';
import { ProductCatalog } from './components/ProductCatalog.tsx';
import { RigBuilder } from './components/RigBuilder/RigBuilder.tsx';
import { CartDrawer } from './components/CartDrawer.tsx';
import { CheckoutModal } from './components/CheckoutModal.tsx';
import { AdminPortal } from './components/AdminPortal.tsx';
import { SavedBuildsModal } from './components/SavedBuildsModal.tsx';
import { OrderTrackingModal } from './components/OrderTrackingModal.tsx';
import { Footer } from './components/Footer.tsx';
import { playMountSound, playClickSound } from './utils/sound.ts';

export default function App() {
  // 1. Products Inventory State (editable by Admin)
  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem('gm_inventory');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        // Fallback
      }
    }
    return INITIAL_PRODUCTS;
  });

  // 2. Active PC Setup Previewer Build State
  const [currentBuild, setCurrentBuild] = useState<RigBuild>(() => {
    // Initial default: Bilal's 4K Ultra Rig to showcase the visual canvas immediately
    const cpu = INITIAL_PRODUCTS.find(p => p.id === 'cpu-intel-14900k');
    const mobo = INITIAL_PRODUCTS.find(p => p.id === 'mobo-asus-z790-hero');
    const gpu = INITIAL_PRODUCTS.find(p => p.id === 'gpu-rtx-4090');
    const ram = INITIAL_PRODUCTS.find(p => p.id === 'ram-corsair-dominator-64gb');
    const storage = INITIAL_PRODUCTS.find(p => p.id === 'storage-samsung-990-pro-2tb');
    const cooler = INITIAL_PRODUCTS.find(p => p.id === 'cooler-lianli-galahad-360');
    const psu = INITIAL_PRODUCTS.find(p => p.id === 'psu-corsair-rm1000x-shift');
    const chassis = INITIAL_PRODUCTS.find(p => p.id === 'case-lianli-o11-vision');

    return {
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
      sidePanelGlass: true,
      animatedFans: true,
    };
  });

  // 3. Cart State
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('gm_cart');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        // Fallback
      }
    }
    return [];
  });

  // 4. Saved Builds Collection (PRD Section 7)
  const [savedBuilds, setSavedBuilds] = useState<SavedBuild[]>(() => {
    const saved = localStorage.getItem('gm_saved_builds');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        // Fallback
      }
    }
    return [
      {
        buildId: 'BLD-4090-EXTREME',
        customerId: 'usr-bilal-khan-pk',
        buildName: "Bilal's 4K Ultra Cyber Rig",
        components: {
          cpuId: 'cpu-intel-14900k',
          gpuId: 'gpu-rtx-4090',
          motherboardId: 'mobo-asus-z790-hero',
          ramId: 'ram-corsair-dominator-64gb',
          storageId: 'storage-samsung-990-pro-2tb',
          coolerId: 'cooler-lianli-galahad-360',
          psuId: 'psu-corsair-rm1000x-shift',
          caseId: 'case-lianli-o11-vision',
        },
        totalPricePKR: 1395000,
        createdAt: '2026-10-01T14:30:00Z',
      },
      {
        buildId: 'BLD-7800X3D-ESPORTS',
        customerId: 'usr-ayesha-tariq-pk',
        buildName: "Ayesha's Esports Destroyer",
        components: {
          cpuId: 'cpu-amd-7800x3d',
          gpuId: 'gpu-rtx-4070-ti-super',
          motherboardId: 'mobo-gigabyte-b650-aorus-elite',
          ramId: 'ram-gskill-trident-32gb',
          storageId: 'storage-kingston-kc3000-1tb',
          coolerId: 'cooler-deepcool-ak620-digital',
          psuId: 'psu-seasonic-focus-850w',
          caseId: 'case-nzxt-h9-flow',
        },
        totalPricePKR: 698000,
        createdAt: '2026-10-03T11:15:00Z',
      },
    ];
  });

  // 5. Orders Collection (PRD Section 7)
  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem('gm_orders');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        // Fallback
      }
    }
    return [
      {
        orderId: 'GM-2026-8812',
        customer: {
          fullName: 'Bilal Khan',
          phone: '+92 300 8472910',
          email: 'bilal.builder@gamingmatrix.pk',
          city: 'Lahore',
          streetAddress: 'House 42-B, Sector Z, Phase 6, DHA',
          postalCode: '54792',
        },
        items: [
          {
            id: 'rig-bilal-preset',
            product: INITIAL_PRODUCTS[0],
            quantity: 1,
            isCustomRig: true,
          },
        ],
        totalAmountPKR: 645000,
        paymentMethod: 'ibft',
        bankDetails: {
          bankName: 'Meezan Bank Ltd',
          accountTitle: 'GAMING MATRIX TECH PVT LTD',
          transactionReference: 'FT260994821',
        },
        paymentStatus: 'paid',
        fulfillmentStatus: 'assembled',
        trackingNumber: 'TCS-PK-884129',
        createdAt: '2026-10-02T16:20:00Z',
      },
      {
        orderId: 'GM-2026-7491',
        customer: {
          fullName: 'Ayesha Tariq',
          phone: '+92 321 4459812',
          email: 'ayesha.esports@gmail.com',
          city: 'Karachi',
          streetAddress: 'Apartment 5A, Creek Vistas, Clifton',
          postalCode: '75600',
        },
        items: [
          {
            id: 'periph-logitech-g-pro-superlight-2',
            product: INITIAL_PRODUCTS.find(p => p.id === 'periph-logitech-g-pro-superlight-2') || INITIAL_PRODUCTS[0],
            quantity: 1,
          },
          {
            id: 'periph-matrix-cyberdeck-75',
            product: INITIAL_PRODUCTS.find(p => p.id === 'periph-matrix-cyberdeck-75') || INITIAL_PRODUCTS[0],
            quantity: 1,
          },
        ],
        totalAmountPKR: 88000,
        paymentMethod: 'cod',
        paymentStatus: 'pending',
        fulfillmentStatus: 'shipped',
        trackingNumber: 'TCS-PK-551982',
        createdAt: '2026-10-04T09:45:00Z',
      },
    ];
  });

  // Modal visibility states
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [isSavedBuildsOpen, setIsSavedBuildsOpen] = useState(false);
  const [isTrackingOpen, setIsTrackingOpen] = useState(false);

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem('gm_cart', JSON.stringify(cartItems));
  }, [cartItems]);

  useEffect(() => {
    localStorage.setItem('gm_saved_builds', JSON.stringify(savedBuilds));
  }, [savedBuilds]);

  useEffect(() => {
    localStorage.setItem('gm_orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('gm_inventory', JSON.stringify(products));
  }, [products]);

  // Handler: Update current rig build
  const handleUpdateBuild = (updated: Partial<RigBuild>) => {
    setCurrentBuild(prev => ({
      ...prev,
      ...updated,
    }));
  };

  // Handler: Add to cart
  const handleAddToCart = (itemOrProduct: CartItem | Product) => {
    if ('quantity' in itemOrProduct) {
      // It's a CartItem
      const existing = cartItems.find(i => i.id === itemOrProduct.id);
      if (existing) {
        setCartItems(
          cartItems.map(i =>
            i.id === itemOrProduct.id ? { ...i, quantity: i.quantity + itemOrProduct.quantity } : i
          )
        );
      } else {
        setCartItems([itemOrProduct, ...cartItems]);
      }
    } else {
      // It's a single product
      const product = itemOrProduct;
      const existing = cartItems.find(i => i.id === product.id && !i.isCustomRig);
      if (existing) {
        setCartItems(
          cartItems.map(i =>
            i.id === product.id && !i.isCustomRig ? { ...i, quantity: i.quantity + 1 } : i
          )
        );
      } else {
        setCartItems([
          {
            id: product.id,
            product,
            quantity: 1,
          },
          ...cartItems,
        ]);
      }
    }
    setIsCartOpen(true);
  };

  // Handler: Equip product directly into rig builder
  const handleEquipToBuilder = (product: Product) => {
    playMountSound();
    const cat = product.category;
    if (['gpu', 'cpu', 'motherboard', 'ram', 'storage', 'cooler', 'psu', 'case'].includes(cat)) {
      handleUpdateBuild({
        [cat]: product,
      });
      // Smooth scroll to builder
      const el = document.getElementById('rig-builder');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  // Handler: Cart quantity change
  const handleUpdateQuantity = (id: string, delta: number) => {
    setCartItems(prev =>
      prev
        .map(item => {
          if (item.id === id) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  // Handler: Remove item from cart
  const handleRemoveItem = (id: string) => {
    setCartItems(prev => prev.filter(i => i.id !== id));
  };

  // Handler: Save build to SavedBuilds collection
  const handleSaveBuild = (build: RigBuild) => {
    playClickSound();
    const newBuildId = `BLD-${Math.floor(1000 + Math.random() * 9000)}`;
    const newSavedBuild: SavedBuild = {
      buildId: newBuildId,
      customerId: 'usr-bilal-khan-pk',
      buildName: build.name || `Custom Rig ${savedBuilds.length + 1}`,
      components: {
        cpuId: build.cpu?.id,
        gpuId: build.gpu?.id,
        motherboardId: build.motherboard?.id,
        ramId: build.ram?.id,
        storageId: build.storage?.id,
        coolerId: build.cooler?.id,
        psuId: build.psu?.id,
        caseId: build.case?.id,
      },
      totalPricePKR:
        (build.cpu?.pricePKR || 0) +
        (build.gpu?.pricePKR || 0) +
        (build.motherboard?.pricePKR || 0) +
        (build.ram?.pricePKR || 0) +
        (build.storage?.pricePKR || 0) +
        (build.cooler?.pricePKR || 0) +
        (build.psu?.pricePKR || 0) +
        (build.case?.pricePKR || 0),
      createdAt: new Date().toISOString(),
    };

    setSavedBuilds([newSavedBuild, ...savedBuilds]);
    setIsSavedBuildsOpen(true);
  };

  // Handler: Delete saved build
  const handleDeleteSavedBuild = (buildId: string) => {
    setSavedBuilds(prev => prev.filter(b => b.buildId !== buildId));
  };

  // Handler: Order completed from checkout
  const handleOrderCompleted = (newOrder: Order) => {
    setOrders([newOrder, ...orders]);
    setCartItems([]); // clear cart
  };

  // Handler: Admin update stock
  const handleUpdateProductStock = (productId: string, newStock: number) => {
    setProducts(prev =>
      prev.map(p => (p.id === productId ? { ...p, stockCount: newStock, inStock: newStock > 0 } : p))
    );
  };

  // Handler: Admin update order status
  const handleUpdateOrderStatus = (
    orderId: string,
    fulfillment: FulfillmentStatus,
    payment: PaymentStatus
  ) => {
    setOrders(prev =>
      prev.map(o =>
        o.orderId === orderId ? { ...o, fulfillmentStatus: fulfillment, paymentStatus: payment } : o
      )
    );
  };

  const totalCartCount = cartItems.reduce((s, i) => s + i.quantity, 0);

  return (
    <div className="min-h-screen bg-[#0B0B0F] text-slate-100 flex flex-col font-sans selection:bg-cyan-500 selection:text-black">
      {/* Top Bar Contract Navigation */}
      <Navbar
        cartCount={totalCartCount}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenAdmin={() => setIsAdminOpen(true)}
        onOpenSavedBuilds={() => setIsSavedBuildsOpen(true)}
        onOpenTracking={() => setIsTrackingOpen(true)}
        savedBuildsCount={savedBuilds.length}
      />

      {/* Main Content Area */}
      <main className="flex-1">
        {/* Hero Section */}
        <HeroBanner
          onExploreCatalog={() => {
            const el = document.getElementById('catalog');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }}
          onLaunchBuilder={() => {
            const el = document.getElementById('rig-builder');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }}
        />

        {/* Live PC Setup Previewer (Interactive Rig Builder) */}
        <RigBuilder
          products={products}
          currentBuild={currentBuild}
          onUpdateBuild={handleUpdateBuild}
          onAddToCart={handleAddToCart}
          onSaveBuild={handleSaveBuild}
        />

        {/* Comprehensive Product Catalog & Specifications */}
        <ProductCatalog
          products={products}
          onAddToCart={handleAddToCart}
          onEquipToBuilder={handleEquipToBuilder}
        />
      </main>

      {/* Footer */}
      <Footer />

      {/* Slide-Over Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onProceedToCheckout={() => {
          setIsCartOpen(false);
          setIsCheckoutOpen(true);
        }}
      />

      {/* Secure Pakistani Checkout Modal */}
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        items={cartItems}
        onOrderCompleted={handleOrderCompleted}
      />

      {/* Store Administrator Console */}
      <AdminPortal
        isOpen={isAdminOpen}
        onClose={() => setIsAdminOpen(false)}
        products={products}
        onUpdateProductStock={handleUpdateProductStock}
        orders={orders}
        onUpdateOrderStatus={handleUpdateOrderStatus}
        savedBuilds={savedBuilds}
      />

      {/* Saved Builds Profile Modal */}
      <SavedBuildsModal
        isOpen={isSavedBuildsOpen}
        onClose={() => setIsSavedBuildsOpen(false)}
        savedBuilds={savedBuilds}
        products={products}
        onLoadBuild={reconstituted => {
          setCurrentBuild(reconstituted);
          const el = document.getElementById('rig-builder');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }}
        onDeleteBuild={handleDeleteSavedBuild}
      />

      {/* Order Tracking Modal */}
      <OrderTrackingModal
        isOpen={isTrackingOpen}
        onClose={() => setIsTrackingOpen(false)}
        orders={orders}
      />
    </div>
  );
}
