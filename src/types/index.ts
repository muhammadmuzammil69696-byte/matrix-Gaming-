export type ProductCategory = 
  | 'gpu' 
  | 'cpu' 
  | 'motherboard' 
  | 'ram' 
  | 'storage' 
  | 'cooler' 
  | 'psu' 
  | 'case' 
  | 'peripherals' 
  | 'furniture';

export interface ProductSpecs {
  // GPU specs
  vram?: string;
  boostClock?: string;
  tdp?: number; // Watts
  dimensions?: string; // e.g. "336 x 140 x 61 mm"
  gpuLengthMm?: number;
  slots?: number;

  // CPU specs
  socketType?: 'LGA1700' | 'AM5' | 'Other';
  coresThreads?: string;
  baseClock?: string;
  maxBoostClock?: string;

  // Motherboard specs
  formFactor?: 'ATX' | 'Micro-ATX' | 'Mini-ITX';
  ramSlots?: number;
  ramType?: 'DDR5' | 'DDR4';
  nvmeBays?: number;
  hasWifi?: boolean;
  wifiVersion?: string;

  // RAM specs
  capacityGb?: number;
  speedMhz?: number;
  hasRgb?: boolean;
  casLatency?: string;

  // Storage specs
  storageCapacity?: string;
  readSpeed?: string;
  writeSpeed?: string;
  interface?: string;

  // Cooler specs
  coolerType?: 'AIO Liquid 360mm' | 'AIO Liquid 240mm' | 'Dual Tower Air';
  tdpRating?: number; // Max heat dissipation
  fanRpm?: string;

  // PSU specs
  wattage?: number;
  efficiencyRating?: '80+ Gold' | '80+ Platinum' | '80+ Titanium';
  modularType?: 'Full Modular' | 'Semi-Modular';
  pcieGen5?: boolean;

  // Case specs
  caseType?: 'Dual-Chamber ATX' | 'Mid Tower Panoramic' | 'Mini-ITX Cube';
  supportedFormFactors?: ('ATX' | 'Micro-ATX' | 'Mini-ITX')[];
  maxGpuLengthMm?: number;
  radiatorSupport?: string;

  // Peripherals specs
  switchType?: 'Linear Magnetic Hall-Effect' | 'Clicky Optical' | 'Tactile Mechanical';
  dpi?: number;
  pollingRate?: string;
  batteryLife?: string;
  soundProfile?: string; // 7.1 Surround

  // Furniture specs
  weightCapacityKg?: number;
  deskDimensions?: string;
  hasRgbStrips?: boolean;
  isMotorized?: boolean;
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: ProductCategory;
  pricePKR: number; // e.g. 485000
  originalPricePKR?: number;
  inStock: boolean;
  stockCount: number;
  image: string;
  description: string;
  specs: ProductSpecs;
  featured?: boolean;
  rating: number;
  reviewsCount: number;
  tags?: string[];
}

export interface RigBuild {
  id?: string;
  name: string;
  cpu?: Product;
  gpu?: Product;
  motherboard?: Product;
  ram?: Product;
  storage?: Product;
  cooler?: Product;
  psu?: Product;
  case?: Product;
  peripherals?: Product[];
  rgbColor: 'cyan' | 'magenta' | 'emerald' | 'amber' | 'rainbow';
  sidePanelGlass: boolean;
  animatedFans: boolean;
}

export interface CompatibilityCheck {
  isCompatible: boolean;
  socketMatch: {
    compatible: boolean;
    message: string;
  };
  formFactorMatch: {
    compatible: boolean;
    message: string;
  };
  gpuClearanceMatch: {
    compatible: boolean;
    message: string;
  };
  psuWattageMatch: {
    compatible: boolean;
    message: string;
    totalSystemTdp: number;
    recommendedWattage: number;
    selectedWattage: number;
    safetyHeadroom: number;
  };
  allIssues: string[];
}

export interface CartItem {
  id: string; // product id or build id
  product: Product;
  quantity: number;
  isCustomRig?: boolean;
  rigComponents?: {
    categoryName: string;
    name: string;
    price: number;
  }[];
}

export type PaymentMethod = 'cod' | 'ibft' | 'card';
export type PaymentStatus = 'pending' | 'verified' | 'paid';
export type FulfillmentStatus = 'pending' | 'assembled' | 'quality_checked' | 'shipped' | 'delivered';

export interface CustomerAddress {
  fullName: string;
  phone: string; // +92 3XX XXXXXXX
  email: string;
  city: string;
  streetAddress: string;
  postalCode?: string;
}

export interface Order {
  orderId: string; // GM-2026-XXXX
  customer: CustomerAddress;
  items: CartItem[];
  totalAmountPKR: number;
  paymentMethod: PaymentMethod;
  bankDetails?: {
    bankName: string;
    accountTitle: string;
    transactionReference: string;
  };
  paymentStatus: PaymentStatus;
  fulfillmentStatus: FulfillmentStatus;
  trackingNumber: string;
  createdAt: string;
}

export interface SavedBuild {
  buildId: string; // BLD-XXXX
  customerId: string;
  buildName: string;
  components: {
    cpuId?: string;
    gpuId?: string;
    motherboardId?: string;
    ramId?: string;
    storageId?: string;
    coolerId?: string;
    psuId?: string;
    caseId?: string;
  };
  totalPricePKR: number;
  createdAt: string;
}
