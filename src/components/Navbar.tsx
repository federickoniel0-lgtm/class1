import { Menu, ShoppingBag, X } from 'lucide-react';
import { useState } from 'react';
import { useCart } from '../context/CartContext';
import { Link, useRouter } from '../context/RouterContext';
import { RoutePath } from '../types/store';
import { formatGbp } from '../utils/currency';

const NAV_ITEMS: { label: string; to: RoutePath }[] = [
  { label: 'Home', to: '/' },
  { label: 'Shop', to: '/shop' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export function Navbar() {
  const { path } = useRouter();
  const { totalItems, subtotalGbp, openDrawer } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <>
      {/* Non-sticky slim UK compliance & dispatch strip (scrolls away to honour 15% mobile sticky cap) */}
      <div className="border-b border-[#222630] bg-[#0F1115] px-4 py-2 text-center text-xs text-slate-300">
        <p className="mx-auto max-w-7xl truncate">
          UK Next-Day Dispatch · Free Delivery Over £25 · 100% TPD Compliant · Strictly 18+ Only
        </p>
      </div>

      {/* Sticky 3-Zone Top Bar Contract: [Brand] — [4 single-line links] — [1 Cart action] */}
      <header className="sticky top-0 z-40 border-b border-[#E2E5E9] bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
          {/* Zone 1: Single text element wordmark */}
          <Link
            to="/"
            className="font-display text-lg font-bold tracking-tight text-[#111318] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E]"
          >
            U Vape Cart
          </Link>

          {/* Zone 2: 4 concise single-line text links */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-7 md:flex"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = path === item.to;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`relative py-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E] ${
                    isActive
                      ? 'text-[#0F766E] underline decoration-2 underline-offset-8'
                      : 'text-slate-600 hover:text-[#111318] hover:underline hover:decoration-slate-300 hover:underline-offset-8'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Zone 3: 1 Primary Action (Cart Drawer Trigger) + Mobile Nav Drawer Button */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={openDrawer}
              aria-label={`Open shopping cart with ${totalItems} items`}
              className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#111318] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#0F766E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E] whitespace-nowrap shrink-0"
            >
              <ShoppingBag className="h-4 w-4" aria-hidden="true" />
              <span className="tabular-nums">
                Cart ({totalItems}) · {formatGbp(subtotalGbp)}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-[#E2E5E9] text-[#111318] hover:bg-slate-100 md:hidden"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="border-t border-[#E2E5E9] bg-white px-4 py-4 md:hidden"
          >
            <div className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive = path === item.to;
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`rounded-lg px-3 py-2.5 text-sm font-medium ${
                      isActive
                        ? 'bg-[#0F766E]/10 text-[#0F766E]'
                        : 'text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <div className="mt-2 border-t border-[#E2E5E9] pt-2 flex flex-col gap-1">
                <Link
                  to="/terms-and-conditions"
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-lg px-3 py-2 text-xs text-slate-600 hover:bg-slate-100"
                >
                  Terms &amp; Conditions
                </Link>
                <Link
                  to="/privacy-policy"
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-lg px-3 py-2 text-xs text-slate-600 hover:bg-slate-100"
                >
                  Privacy Policy (UK GDPR)
                </Link>
              </div>
            </div>
          </nav>
        )}
      </header>
    </>
  );
}
