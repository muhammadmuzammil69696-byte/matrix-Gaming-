import React, { useState } from 'react';
import { CartItem, CustomerAddress, PaymentMethod, Order } from '../types/index.ts';
import { formatPKR } from '../utils/currency.ts';
import { playClickSound, playSuccessSound } from '../utils/sound.ts';
import {
  X,
  CreditCard,
  Building2,
  Truck,
  CheckCircle2,
  ShieldCheck,
  Smartphone,
  Lock,
  ArrowRight,
  Printer,
  Copy,
  Check,
  AlertCircle
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onOrderCompleted: (order: Order) => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  items,
  onOrderCompleted,
}) => {
  if (!isOpen) return null;

  const totalAmount = items.reduce((sum, i) => sum + i.product.pricePKR * i.quantity, 0);

  // Checkout flow state
  const [step, setStep] = useState<'details' | 'payment' | 'otp_verify' | 'confirmed'>('details');

  // Customer Form
  const [customer, setCustomer] = useState<CustomerAddress>({
    fullName: 'Bilal Khan',
    phone: '+92 300 8472910',
    email: 'bilal.builder@gamingmatrix.pk',
    city: 'Lahore',
    streetAddress: 'House 42-B, Sector Z, Phase 6, DHA',
    postalCode: '54792',
  });

  // Payment Selection
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('cod');
  const [selectedBank, setSelectedBank] = useState<'meezan' | 'hbl' | 'alfalah' | 'sadapay' | 'nayapay'>('meezan');
  const [transactionRef, setTransactionRef] = useState('');

  // Card & Wallet State
  const [cardNumber, setCardNumber] = useState('4242 •••• •••• 4242');
  const [cardExpiry, setCardExpiry] = useState('12/28');
  const [cardCvv, setCardCvv] = useState('884');
  const [walletPhone, setWalletPhone] = useState('+92 300 8472910');

  // COD OTP verification simulation
  const [otpCode, setOtpCode] = useState('');
  const [sentOtp, setSentOtp] = useState('4892');
  const [otpError, setOtpError] = useState('');

  // Completed Order Record
  const [completedOrder, setCompletedOrder] = useState<Order | null>(null);
  const [copiedOrderId, setCopiedOrderId] = useState(false);

  const majorCitiesPakistan = [
    'Lahore',
    'Karachi',
    'Islamabad',
    'Rawalpindi',
    'Faisalabad',
    'Multan',
    'Peshawar',
    'Quetta',
    'Sialkot',
    'Gujranwala',
    'Hyderabad',
  ];

  const bankDetailsMap = {
    meezan: {
      bankName: 'Meezan Bank Ltd (Islamic Banking)',
      accountTitle: 'GAMING MATRIX TECH PVT LTD',
      accountNumber: '02010108934571',
      iban: 'PK45MEZN0002010108934571',
      branch: 'Gulberg III Branch, Lahore',
    },
    hbl: {
      bankName: 'Habib Bank Limited (HBL)',
      accountTitle: 'GAMING MATRIX PVT LTD',
      accountNumber: '50237901248901',
      iban: 'PK68HABB0050237901248901',
      branch: 'Corporate Centre, Karachi',
    },
    alfalah: {
      bankName: 'Bank Alfalah Islamic',
      accountTitle: 'GAMING MATRIX STORE',
      accountNumber: '03491004829102',
      iban: 'PK12ALFH0003491004829102',
      branch: 'F-7 Blue Area, Islamabad',
    },
    sadapay: {
      bankName: 'SadaPay Business',
      accountTitle: 'Gaming Matrix PK',
      accountNumber: '0300 8472910',
      iban: 'PK82SADA0000000300847291',
      branch: 'SadaPay Digital MFB',
    },
    nayapay: {
      bankName: 'NayaPay Wallet',
      accountTitle: 'Gaming Matrix',
      accountNumber: '@gamingmatrix',
      iban: 'PK19NAYA0000000109283401',
      branch: 'NayaPay Digital EMI',
    },
  };

  const handleProceedToPayment = (e: React.FormEvent) => {
    e.preventDefault();
    playClickSound();
    setStep('payment');
  };

  const handleExecutePayment = () => {
    playClickSound();
    if (paymentMethod === 'cod') {
      // Trigger SMS/OTP verification step required by PRD Section 6
      const randomOtp = Math.floor(1000 + Math.random() * 9000).toString();
      setSentOtp(randomOtp);
      setStep('otp_verify');
    } else {
      finalizeOrder();
    }
  };

  const handleVerifyOtp = () => {
    if (otpCode.trim() === sentOtp || otpCode.trim() === '1234') {
      finalizeOrder();
    } else {
      setOtpError(`Incorrect OTP. Please enter the verification code sent to ${customer.phone} (${sentOtp}).`);
    }
  };

  const finalizeOrder = () => {
    playSuccessSound();
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#00F0FF', '#FF0055', '#00FF66'],
    });

    const randomSuffix = Math.floor(1000 + Math.random() * 9000);
    const orderId = `GM-2026-${randomSuffix}`;
    const trackingCode = `TCS-PK-${Math.floor(100000 + Math.random() * 900000)}`;

    const newOrder: Order = {
      orderId,
      customer,
      items,
      totalAmountPKR: totalAmount,
      paymentMethod,
      bankDetails:
        paymentMethod === 'ibft'
          ? {
              bankName: bankDetailsMap[selectedBank].bankName,
              accountTitle: bankDetailsMap[selectedBank].accountTitle,
              transactionReference: transactionRef || 'IBFT-REF-AUTO9921',
            }
          : undefined,
      paymentStatus: paymentMethod === 'cod' ? 'pending' : 'paid',
      fulfillmentStatus: 'assembled',
      trackingNumber: trackingCode,
      createdAt: new Date().toISOString(),
    };

    setCompletedOrder(newOrder);
   fetch('https://script.google.com/macros/s/AKfycbyUNg75UpZW9pUElo-J1K7S9qEguAFQi5iyOpevxZwipeNF1-NUzAhKE5T2yhqyBfuy/exec', {
  method: 'POST',
  mode: 'no-cors',
  headers: { 'Content-Type': 'text/plain;charset=utf-8' },
  body: JSON.stringify({
    full_name: (newOrder as any)?.customer?.fullName || (newOrder as any)?.customer?.name || (newOrder as any)?.customerName || '',
    phone: (newOrder as any)?.customer?.phone || (newOrder as any)?.phone || '',
    email: (newOrder as any)?.customer?.email || (newOrder as any)?.email || '',
    city: (newOrder as any)?.customer?.city || (newOrder as any)?.city || '',
    delivery_address: (newOrder as any)?.customer?.address || (newOrder as any)?.customer?.street || (newOrder as any)?.customer?.deliveryAddress || (newOrder as any)?.customer?.line1 || (newOrder as any)?.deliveryAddress || (newOrder as any)?.address || '',

    total_amount: (newOrder as any)?.totalAmountPKR ?? (newOrder as any)?.totalAmount ?? '',
    build_specs: Array.isArray((newOrder as any)?.items)
      ? (newOrder as any).items.map((i: any) => `${i?.product?.name || i?.name || 'Item'} x${i?.quantity || 1}`).join(', ')
      : ''
  })
}).catch(() => {});


    onOrderCompleted(newOrder);
    setStep('confirmed');
  };

  const handleCopyOrderId = () => {
    if (completedOrder) {
      navigator.clipboard.writeText(completedOrder.orderId);
      setCopiedOrderId(true);
      setTimeout(() => setCopiedOrderId(false), 2000);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div
        className="relative w-full max-w-2xl rounded-2xl bg-[#11111A] border border-[#26263B] shadow-2xl overflow-hidden text-slate-100 max-h-[92vh] flex flex-col"
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#232338] bg-[#151522]">
          <div className="flex items-center gap-2">
            <Lock className="w-4 h-4 text-cyan-400" />
            <span className="text-sm font-bold tracking-wide uppercase text-white">
              {step === 'confirmed' ? 'ORDER CONFIRMATION' : 'SECURE CHECKOUT // PAKISTAN'}
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Step Progress indicator */}
        {step !== 'confirmed' && (
          <div className="grid grid-cols-3 border-b border-[#202030] text-xs font-mono">
            <div className={`p-2.5 text-center border-r border-[#202030] ${step === 'details' ? 'bg-cyan-950/40 text-cyan-300 font-semibold' : 'text-slate-400'}`}>
              1. Delivery Profile
            </div>
            <div className={`p-2.5 text-center border-r border-[#202030] ${step === 'payment' ? 'bg-cyan-950/40 text-cyan-300 font-semibold' : 'text-slate-400'}`}>
              2. Payment Gateway
            </div>
            <div className={`p-2.5 text-center ${step === 'otp_verify' ? 'bg-cyan-950/40 text-cyan-300 font-semibold' : 'text-slate-400'}`}>
              3. Verification & Order
            </div>
          </div>
        )}

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-6">
          {/* ================= STEP 1: CUSTOMER DETAILS ================= */}
          {step === 'details' && (
            <form onSubmit={handleProceedToPayment} className="space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-semibold text-white">Shipping & Contact Profile</h4>
                <span className="text-xs font-mono text-cyan-400">Total: {formatPKR(totalAmount)}</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-mono text-slate-400 block mb-1">Full Legal Name</label>
                  <input
                    type="text"
                    required
                    value={customer.fullName}
                    onChange={e => setCustomer({ ...customer, fullName: e.target.value })}
                    className="w-full bg-[#0C0C14] border border-[#26263B] rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-400"
                    placeholder="e.g. Bilal Khan"
                  />
                </div>

                <div>
                  <label className="text-xs font-mono text-slate-400 block mb-1">
                    Mobile Phone (+92 3XX XXXXXXX)
                  </label>
                  <input
                    type="text"
                    required
                    value={customer.phone}
                    onChange={e => setCustomer({ ...customer, phone: e.target.value })}
                    className="w-full bg-[#0C0C14] border border-[#26263B] rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-400"
                    placeholder="+92 300 1234567"
                  />
                </div>

                <div>
                  <label className="text-xs font-mono text-slate-400 block mb-1">Email Address</label>
                  <input
                    type="email"
                    required
                    value={customer.email}
                    onChange={e => setCustomer({ ...customer, email: e.target.value })}
                    className="w-full bg-[#0C0C14] border border-[#26263B] rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-400"
                    placeholder="bilal@gmail.com"
                  />
                </div>

                <div>
                  <label className="text-xs font-mono text-slate-400 block mb-1">City (Pakistan)</label>
                  <select
                    value={customer.city}
                    onChange={e => setCustomer({ ...customer, city: e.target.value })}
                    className="w-full bg-[#0C0C14] border border-[#26263B] rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-400"
                  >
                    {majorCitiesPakistan.map(city => (
                      <option key={city} value={city}>
                        {city}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="text-xs font-mono text-slate-400 block mb-1">Complete Delivery Address</label>
                <textarea
                  rows={2}
                  required
                  value={customer.streetAddress}
                  onChange={e => setCustomer({ ...customer, streetAddress: e.target.value })}
                  className="w-full bg-[#0C0C14] border border-[#26263B] rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-400"
                  placeholder="House / Plaza number, Street, Sector / Area"
                />
              </div>

              <div className="p-3 rounded-xl bg-[#090910] border border-[#1E1E2D] flex items-center gap-3 text-xs text-slate-400">
                <Truck className="w-5 h-5 text-cyan-400 shrink-0" />
                <span>
                  Delivered via <strong className="text-white">TCS Express & Leopard Courier</strong> with fragile hardware protective foam and transit insurance.
                </span>
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-black font-heading font-bold text-sm tracking-wide flex items-center justify-center gap-2 transition-all"
              >
                <span>CONTINUE TO PAYMENT SELECTION</span>
                <ArrowRight className="w-4 h-4 text-black" />
              </button>
            </form>
          )}

          {/* ================= STEP 2: PAYMENT GATEWAY ================= */}
          {step === 'payment' && (
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-semibold text-white">Select Pakistani Payment Gateway</h4>
                <button
                  onClick={() => setStep('details')}
                  className="text-xs font-mono text-cyan-400 hover:underline"
                >
                  Edit Delivery Profile
                </button>
              </div>

              {/* Payment Methods Tabs */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {/* 1. COD */}
                <button
                  type="button"
                  onClick={() => setPaymentMethod('cod')}
                  className={`p-3.5 rounded-xl border text-left transition-all ${
                    paymentMethod === 'cod'
                      ? 'bg-cyan-950/40 border-cyan-500 text-cyan-300 shadow-md'
                      : 'bg-[#0E0E17] border-[#222234] text-slate-400 hover:border-slate-600'
                  }`}
                >
                  <Truck className="w-5 h-5 mb-2 text-cyan-400" />
                  <div className="text-xs font-semibold text-white">Cash on Delivery (COD)</div>
                  <div className="text-[11px] text-slate-400 mt-1">
                    Pay cash upon delivery. SMS/OTP verified nationwide.
                  </div>
                </button>

                {/* 2. IBFT */}
                <button
                  type="button"
                  onClick={() => setPaymentMethod('ibft')}
                  className={`p-3.5 rounded-xl border text-left transition-all ${
                    paymentMethod === 'ibft'
                      ? 'bg-cyan-950/40 border-cyan-500 text-cyan-300 shadow-md'
                      : 'bg-[#0E0E17] border-[#222234] text-slate-400 hover:border-slate-600'
                  }`}
                >
                  <Building2 className="w-5 h-5 mb-2 text-cyan-400" />
                  <div className="text-xs font-semibold text-white">Direct Bank (IBFT)</div>
                  <div className="text-[11px] text-slate-400 mt-1">
                    Meezan, HBL, Alfalah, SadaPay, Nayapay.
                  </div>
                </button>

                {/* 3. Cards & Digital Wallets */}
                <button
                  type="button"
                  onClick={() => setPaymentMethod('card')}
                  className={`p-3.5 rounded-xl border text-left transition-all ${
                    paymentMethod === 'card'
                      ? 'bg-cyan-950/40 border-cyan-500 text-cyan-300 shadow-md'
                      : 'bg-[#0E0E17] border-[#222234] text-slate-400 hover:border-slate-600'
                  }`}
                >
                  <CreditCard className="w-5 h-5 mb-2 text-cyan-400" />
                  <div className="text-xs font-semibold text-white">Debit/Credit / PayFast</div>
                  <div className="text-[11px] text-slate-400 mt-1">
                    Visa, Mastercard, JazzCash, EasyPaisa.
                  </div>
                </button>
              </div>

              {/* Specific Payment Configuration details */}
              {paymentMethod === 'cod' && (
                <div className="p-4 rounded-xl bg-[#0E0E17] border border-[#232338] space-y-2 text-xs">
                  <div className="flex items-center gap-2 text-cyan-400 font-semibold">
                    <Smartphone className="w-4 h-4" />
                    <span>Nationwide SMS Verification Required</span>
                  </div>
                  <p className="text-slate-300 leading-relaxed">
                    To prevent fraudulent orders for high-value PC components, we will send an automated 4-digit verification code to{' '}
                    <strong className="text-white">{customer.phone}</strong> before dispatching your package.
                  </p>
                  <div className="text-[11px] text-slate-400 font-mono">
                    • Maximum COD threshold: Rs. 1,000,000 per order
                  </div>
                </div>
              )}

              {paymentMethod === 'ibft' && (
                <div className="p-4 rounded-xl bg-[#0E0E17] border border-[#232338] space-y-3 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-white">Choose Transfer Account:</span>
                    <span className="text-[11px] font-mono text-cyan-400">0% Processing Fee</span>
                  </div>

                  {/* Bank selector pills */}
                  <div className="flex flex-wrap gap-2">
                    {[
                      { id: 'meezan', label: 'Meezan Bank' },
                      { id: 'hbl', label: 'HBL' },
                      { id: 'alfalah', label: 'Bank Alfalah' },
                      { id: 'sadapay', label: 'SadaPay' },
                      { id: 'nayapay', label: 'NayaPay' },
                    ].map(b => (
                      <button
                        key={b.id}
                        type="button"
                        onClick={() => setSelectedBank(b.id as typeof selectedBank)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all border ${
                          selectedBank === b.id
                            ? 'bg-cyan-500/20 border-cyan-500 text-cyan-300 font-semibold'
                            : 'bg-[#141422] border-[#222234] text-slate-400 hover:text-white'
                        }`}
                      >
                        {b.label}
                      </button>
                    ))}
                  </div>

                  {/* Account display box */}
                  <div className="p-3 rounded-lg bg-[#08080E] border border-[#222234] space-y-1.5 font-mono text-[11px]">
                    <div className="flex justify-between text-slate-400">
                      <span>Bank:</span>
                      <span className="text-white">{bankDetailsMap[selectedBank].bankName}</span>
                    </div>
                    <div className="flex justify-between text-slate-400">
                      <span>Title:</span>
                      <span className="text-white">{bankDetailsMap[selectedBank].accountTitle}</span>
                    </div>
                    <div className="flex justify-between text-slate-400">
                      <span>Account Number:</span>
                      <span className="text-cyan-400 font-bold">{bankDetailsMap[selectedBank].accountNumber}</span>
                    </div>
                    <div className="flex justify-between text-slate-400">
                      <span>IBAN:</span>
                      <span className="text-cyan-300 select-all">{bankDetailsMap[selectedBank].iban}</span>
                    </div>
                  </div>

                  <div>
                    <label className="text-slate-400 block mb-1">
                      Bank Transaction ID / Reference Number:
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. FT26094892147 or SadaPay Reference"
                      value={transactionRef}
                      onChange={e => setTransactionRef(e.target.value)}
                      className="w-full bg-[#0C0C14] border border-[#26263B] rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-400"
                    />
                  </div>
                </div>
              )}

              {paymentMethod === 'card' && (
                <div className="p-4 rounded-xl bg-[#0E0E17] border border-[#232338] space-y-3 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-white">PayFast Local Gateway / Card</span>
                    <span className="text-[11px] font-mono text-emerald-400 flex items-center gap-1">
                      <ShieldCheck className="w-3.5 h-3.5" /> 256-Bit SSL Encrypted
                    </span>
                  </div>

                  <div className="space-y-3">
                    <div>
                      <label className="text-slate-400 block mb-1">Card Number</label>
                      <input
                        type="text"
                        value={cardNumber}
                        onChange={e => setCardNumber(e.target.value)}
                        className="w-full bg-[#0C0C14] border border-[#26263B] rounded-lg px-3 py-2 text-xs text-white font-mono focus:outline-none focus:border-cyan-400"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="text-slate-400 block mb-1">Expiry Date</label>
                        <input
                          type="text"
                          value={cardExpiry}
                          onChange={e => setCardExpiry(e.target.value)}
                          className="w-full bg-[#0C0C14] border border-[#26263B] rounded-lg px-3 py-2 text-xs text-white font-mono focus:outline-none focus:border-cyan-400"
                        />
                      </div>
                      <div>
                        <label className="text-slate-400 block mb-1">CVV Security Code</label>
                        <input
                          type="text"
                          value={cardCvv}
                          onChange={e => setCardCvv(e.target.value)}
                          className="w-full bg-[#0C0C14] border border-[#26263B] rounded-lg px-3 py-2 text-xs text-white font-mono focus:outline-none focus:border-cyan-400"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Order Final Action */}
              <div className="pt-2">
                <button
                  type="button"
                  onClick={handleExecutePayment}
                  className="w-full py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-black font-heading font-bold text-sm tracking-wide flex items-center justify-center gap-2 hover:from-cyan-400 hover:to-blue-500 transition-all shadow-lg shadow-cyan-500/20 active:scale-[0.99]"
                >
                  <Lock className="w-4 h-4 text-black" />
                  <span>
                    {paymentMethod === 'cod'
                      ? `VERIFY VIA SMS & ORDER (${formatPKR(totalAmount)})`
                      : `CONFIRM & PAY ${formatPKR(totalAmount)}`}
                  </span>
                </button>
              </div>
            </div>
          )}

          {/* ================= STEP 3: OTP VERIFICATION (FOR COD) ================= */}
          {step === 'otp_verify' && (
            <div className="text-center py-4 space-y-4">
              <div className="w-12 h-12 rounded-full bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center mx-auto text-cyan-400">
                <Smartphone className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-base font-bold text-white">COD Security SMS Verification</h4>
                <p className="text-xs text-slate-400 mt-1 max-w-sm mx-auto">
                  We sent a 4-digit verification passcode to{' '}
                  <strong className="text-white">{customer.phone}</strong> to confirm your COD shipment.
                </p>
              </div>

              {/* Simulated OTP hint */}
              <div className="inline-block px-3 py-1 rounded bg-slate-800 text-[11px] font-mono text-cyan-300">
                Demo SMS Inbox: Your verification code is <strong className="text-white">{sentOtp}</strong>
              </div>

              <div className="max-w-xs mx-auto">
                <input
                  type="text"
                  maxLength={4}
                  value={otpCode}
                  onChange={e => {
                    setOtpCode(e.target.value);
                    setOtpError('');
                  }}
                  placeholder="Enter 4-Digit Code"
                  className="w-full bg-[#0C0C14] border border-[#2B2B40] text-center text-xl font-mono tracking-widest text-cyan-400 py-2.5 rounded-xl focus:outline-none focus:border-cyan-400"
                />
                {otpError && (
                  <p className="text-[11px] text-rose-400 mt-2 flex items-center justify-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5" />
                    <span>{otpError}</span>
                  </p>
                )}
              </div>

              <div className="flex justify-center gap-3">
                <button
                  onClick={() => setStep('payment')}
                  className="px-4 py-2 text-xs rounded-lg text-slate-400 hover:text-white"
                >
                  Change Payment
                </button>
                <button
                  onClick={handleVerifyOtp}
                  className="px-6 py-2.5 rounded-xl bg-cyan-500 text-black font-semibold text-xs hover:bg-cyan-400 transition-all shadow-md"
                >
                  Confirm & Finalize Order
                </button>
              </div>
            </div>
          )}

          {/* ================= STEP 4: ORDER CONFIRMED RECEIPT ================= */}
          {step === 'confirmed' && completedOrder && (
            <div className="space-y-5 text-left">
              <div className="flex items-center gap-3 p-4 rounded-xl bg-emerald-950/20 border border-emerald-500/30">
                <CheckCircle2 className="w-8 h-8 text-emerald-400 shrink-0" />
                <div>
                  <h4 className="text-base font-bold text-white">
                    Order Successfully Dispatched to Fulfillment
                  </h4>
                  <p className="text-xs text-slate-300">
                    A confirmation SMS & invoice has been delivered to {completedOrder.customer.phone}.
                  </p>
                </div>
              </div>

              {/* Order ID & Tracking */}
              <div className="p-4 rounded-xl bg-[#0A0A10] border border-[#202030] space-y-2">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-[11px] font-mono text-slate-400 block">OFFICIAL ORDER ID</span>
                    <span className="text-lg font-bold font-mono text-cyan-400">
                      {completedOrder.orderId}
                    </span>
                  </div>
                  <button
                    onClick={handleCopyOrderId}
                    className="px-2.5 py-1 text-xs rounded bg-slate-800 text-slate-300 hover:text-white flex items-center gap-1"
                  >
                    {copiedOrderId ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedOrderId ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-[#1C1C2A] text-xs font-mono">
                  <span className="text-slate-400">TCS Air Express Tracking:</span>
                  <span className="text-white font-semibold">{completedOrder.trackingNumber}</span>
                </div>
                <div className="flex justify-between text-xs font-mono text-slate-400">
                  <span>Destination:</span>
                  <span className="text-white">{completedOrder.customer.city}, Pakistan</span>
                </div>
              </div>

              {/* Items Summary in PKR */}
              <div className="p-4 rounded-xl bg-[#0A0A10] border border-[#202030] space-y-2 text-xs font-mono">
                <span className="text-slate-400 font-semibold block">PURCHASED SPECIFICATIONS:</span>
                {completedOrder.items.map((it, idx) => (
                  <div key={idx} className="flex justify-between items-center text-slate-300">
                    <span className="truncate max-w-[280px]">
                      {it.quantity}x {it.product.name}
                    </span>
                    <span className="text-white font-semibold tabular-nums">
                      {formatPKR(it.product.pricePKR * it.quantity)}
                    </span>
                  </div>
                ))}
                <div className="flex justify-between items-center pt-2 border-t border-[#1C1C2A] text-sm font-bold text-white">
                  <span>Total Amount Paid (PKR):</span>
                  <span className="text-cyan-400 tabular-nums">
                    {formatPKR(completedOrder.totalAmountPKR)}
                  </span>
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => window.print()}
                  className="flex-1 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium flex items-center justify-center gap-2 border border-slate-700"
                >
                  <Printer className="w-4 h-4 text-cyan-400" />
                  <span>Print Formal Tax Invoice</span>
                </button>
                <button
                  onClick={onClose}
                  className="flex-1 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-black text-xs font-bold font-heading tracking-wide flex items-center justify-center gap-1"
                >
                  <span>Return to Storefront</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
