import { CheckCircle2, Minus, Plus, ShieldCheck, ShoppingBag, Trash2, Truck, X } from 'lucide-react';
import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { Link } from '../context/RouterContext';
import { formatGbp, FREE_UK_SHIPPING_THRESHOLD } from '../utils/currency';
import { NicotineWarningBanner } from './NicotineWarningBanner';

export function CartDrawer() {
  const {
    items,
    isDrawerOpen,
    closeDrawer,
    updateQuantity,
    removeItem,
    clearCart,
    totalItems,
    subtotalGbp,
    shippingGbp,
    totalGbp,
    amountToFreeShipping,
    freeShippingProgressPct,
    vatBreakdown,
    hasNicotineItems,
  } = useCart();

  const [checkoutMode, setCheckoutMode] = useState(false);
  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [postcode, setPostcode] = useState('');
  const [ageConfirmed, setAgeConfirmed] = useState(false);
  const [checkoutError, setCheckoutError] = useState('');
  const [confirmedOrderRef, setConfirmedOrderRef] = useState<string | null>(null);

  if (!isDrawerOpen) {
    return null;
  }

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !customerEmail.includes('@') || postcode.trim().length < 5) {
      setCheckoutError('Please enter your full name, valid email, and UK postcode.');
      return;
    }
    if (!ageConfirmed) {
      setCheckoutError('You must confirm you are 18+ and consent to UK age verification.');
      return;
    }
    setCheckoutError('');
    const ref = `UVC-${Math.floor(100000 + Math.random() * 900000)}`;
    setConfirmedOrderRef(ref);
    clearCart();
  };

  const handleClose = () => {
    setCheckoutMode(false);
    setConfirmedOrderRef(null);
    setCheckoutError('');
    closeDrawer();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cart-drawer-title"
    >
      {/* Backdrop click */}
      <div className="flex-1" onClick={handleClose} aria-hidden="true" />

      <aside className="flex h-full w-full max-w-md flex-col bg-white text-[#111318] shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#E2E5E9] px-6 py-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-[#0F766E]" aria-hidden="true" />
            <h2 id="cart-drawer-title" className="text-lg font-semibold">
              Your Cart <span className="font-mono text-sm text-slate-500">({totalItems})</span>
            </h2>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close shopping cart"
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-slate-100 hover:text-[#111318]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Free UK Shipping Progress Bar */}
        {!confirmedOrderRef && (
          <div className="border-b border-[#E2E5E9] bg-[#F8F9FA] px-6 py-3.5">
            <div className="mb-2 flex items-center justify-between text-xs font-medium">
              <span className="flex items-center gap-1.5 text-slate-700">
                <Truck className="h-4 w-4 text-[#0F766E]" aria-hidden="true" />
                {amountToFreeShipping === 0 && subtotalGbp > 0 ? (
                  <span className="text-[#0F766E] font-semibold">
                    Unlocked Free UK Tracked 24 Delivery
                  </span>
                ) : (
                  <span>
                    Add <strong className="tabular-nums">{formatGbp(amountToFreeShipping)}</strong>{' '}
                    for free UK delivery (over {formatGbp(FREE_UK_SHIPPING_THRESHOLD)})
                  </span>
                )}
              </span>
              <span className="font-mono tabular-nums text-slate-500">
                {freeShippingProgressPct}%
              </span>
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-200">
              <div
                className="h-full bg-[#0F766E] transition-all duration-200"
                style={{ width: `${freeShippingProgressPct}%` }}
              />
            </div>
          </div>
        )}

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {confirmedOrderRef ? (
            <div className="space-y-5 py-6">
              <div className="flex items-center gap-3 text-[#0F766E]">
                <CheckCircle2 className="h-7 w-7 shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
                    Order Confirmed
                  </p>
                  <h3 className="text-xl font-bold text-[#111318]">
                    Reference #{confirmedOrderRef}
                  </h3>
                </div>
              </div>
              <p className="text-sm leading-relaxed text-slate-600">
                Thank you, <strong>{customerName}</strong>. Your UK age-verification check passed and
                your dispatch confirmation has been prepared for <strong>{customerEmail}</strong>{' '}
                (Postcode: <span className="font-mono uppercase">{postcode}</span>).
              </p>
              <div className="rounded-lg border border-[#E2E5E9] bg-[#F8F9FA] p-4 text-xs leading-relaxed text-slate-600">
                Royal Mail Tracked 24 operates Challenge 25 at the doorstep. Please keep photo ID
                ready upon delivery.
              </div>
              <button
                type="button"
                onClick={handleClose}
                className="w-full cursor-pointer rounded-lg bg-[#111318] px-5 py-3 text-sm font-semibold text-white hover:bg-[#0F766E]"
              >
                Continue Shopping
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-12 text-center">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-slate-100 text-slate-400">
                <ShoppingBag className="h-6 w-6" aria-hidden="true" />
              </div>
              <p className="text-base font-semibold text-[#111318]">Your cart is empty</p>
              <p className="mt-1 max-w-xs text-sm text-slate-500">
                Explore TPD-compliant vape kits, 2ml prefilled pods, and UK nic salts.
              </p>
              <Link
                to="/shop"
                onClick={handleClose}
                className="mt-6 inline-flex items-center justify-center rounded-lg bg-[#0F766E] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0D9488]"
              >
                Browse UK Shop
              </Link>
            </div>
          ) : checkoutMode ? (
            <form onSubmit={handleCheckoutSubmit} className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-semibold">UK Express Verification &amp; Order</h3>
                <button
                  type="button"
                  onClick={() => setCheckoutMode(false)}
                  className="cursor-pointer text-xs font-medium text-[#0F766E] underline"
                >
                  Back to cart
                </button>
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-slate-700" htmlFor="co-name">
                  Full Legal Name (for Age Check)
                </label>
                <input
                  id="co-name"
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="e.g. Oliver Bennett"
                  className="w-full rounded-lg border border-[#E2E5E9] px-3.5 py-2.5 text-sm focus:border-[#0F766E] focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-slate-700" htmlFor="co-email">
                  Email Address
                </label>
                <input
                  id="co-email"
                  type="email"
                  required
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                  placeholder="name@example.co.uk"
                  className="w-full rounded-lg border border-[#E2E5E9] px-3.5 py-2.5 text-sm focus:border-[#0F766E] focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-slate-700" htmlFor="co-post">
                  UK Delivery Postcode
                </label>
                <input
                  id="co-post"
                  type="text"
                  required
                  value={postcode}
                  onChange={(e) => setPostcode(e.target.value)}
                  placeholder="e.g. M17 1AB"
                  className="w-full rounded-lg border border-[#E2E5E9] px-3.5 py-2.5 font-mono text-sm uppercase focus:border-[#0F766E] focus:outline-none"
                />
              </div>

              <label className="flex items-start gap-2.5 rounded-lg border border-[#E2E5E9] bg-[#F8F9FA] p-3 text-xs leading-relaxed text-slate-700">
                <input
                  type="checkbox"
                  checked={ageConfirmed}
                  onChange={(e) => setAgeConfirmed(e.target.checked)}
                  className="mt-0.5 h-4 w-4 accent-[#0F766E]"
                />
                <span>
                  I confirm I am aged 18+ and consent to automated UK Age Verification and Challenge
                  25 courier checks.
                </span>
              </label>

              {checkoutError && (
                <p className="text-xs font-medium text-red-600" role="alert">
                  {checkoutError}
                </p>
              )}

              <button
                type="submit"
                className="w-full cursor-pointer rounded-lg bg-[#0F766E] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0D9488]"
              >
                Place Order · <span className="tabular-nums">{formatGbp(totalGbp)}</span>
              </button>
            </form>
          ) : (
            <div className="space-y-5">
              {hasNicotineItems && <NicotineWarningBanner compact />}

              <ul className="divide-y divide-[#E2E5E9]">
                {items.map((item) => (
                  <li key={item.key} className="flex gap-4 py-4 first:pt-0">
                    <div className="h-20 w-24 shrink-0 overflow-hidden rounded-lg border border-[#E2E5E9] bg-[#F1F3F5]">
                      <img
                        src={item.image}
                        alt={item.alt}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover"
                      />
                    </div>

                    <div className="flex min-w-0 flex-1 flex-col justify-between">
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <p className="truncate text-sm font-semibold text-[#111318]">
                            {item.name}
                          </p>
                          <button
                            type="button"
                            onClick={() => removeItem(item.key)}
                            aria-label={`Remove ${item.name} from cart`}
                            className="cursor-pointer p-1 text-slate-400 hover:text-red-600"
                          >
                            <Trash2 className="h-4 w-4" aria-hidden="true" />
                          </button>
                        </div>
                        <p className="mt-0.5 truncate text-xs text-slate-500">
                          {item.flavour} · {item.nicotineStrength}
                        </p>
                      </div>

                      <div className="mt-3 flex items-center justify-between">
                        <div className="inline-flex items-center rounded-lg border border-[#E2E5E9]">
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.key, -1)}
                            aria-label="Decrease quantity"
                            className="flex h-8 w-8 cursor-pointer items-center justify-center text-slate-600 hover:bg-slate-100"
                          >
                            <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                          <span className="w-8 text-center font-mono text-xs font-medium tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.key, 1)}
                            aria-label="Increase quantity"
                            className="flex h-8 w-8 cursor-pointer items-center justify-center text-slate-600 hover:bg-slate-100"
                          >
                            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </div>

                        <p className="font-mono text-sm font-semibold tabular-nums text-[#111318]">
                          {formatGbp(item.priceGbp * item.quantity)}
                        </p>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Footer Totals */}
        {items.length > 0 && !checkoutMode && !confirmedOrderRef && (
          <div className="border-t border-[#E2E5E9] bg-[#F8F9FA] px-6 py-5">
            <dl className="space-y-1.5 text-sm">
              <div className="flex justify-between text-slate-600">
                <dt>Subtotal (Net ex-VAT)</dt>
                <dd className="font-mono tabular-nums">{formatGbp(vatBreakdown.net)}</dd>
              </div>
              <div className="flex justify-between text-slate-600">
                <dt>UK VAT (20%)</dt>
                <dd className="font-mono tabular-nums">{formatGbp(vatBreakdown.vat)}</dd>
              </div>
              <div className="flex justify-between text-slate-600">
                <dt>UK Tracked 24 Delivery</dt>
                <dd className="font-mono tabular-nums">
                  {shippingGbp === 0 ? 'FREE' : formatGbp(shippingGbp)}
                </dd>
              </div>
              <div className="flex justify-between border-t border-[#E2E5E9] pt-2.5 text-base font-bold text-[#111318]">
                <dt>Total (Inc. VAT)</dt>
                <dd className="font-mono tabular-nums">{formatGbp(totalGbp)}</dd>
              </div>
            </dl>

            <button
              type="button"
              onClick={() => setCheckoutMode(true)}
              className="mt-4 flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#0F766E] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0D9488]"
            >
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              Proceed to 18+ Verified Checkout
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
