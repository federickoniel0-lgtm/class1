import { Link } from '../context/RouterContext';

export function Footer() {
  return (
    <footer className="border-t border-[#222630] bg-[#0F1115] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div>
            <p className="font-display text-lg font-bold text-white">U Vape Cart</p>
            <p className="mt-3 text-sm leading-relaxed text-slate-400">
              Dedicated UK retailer of authentic, MHRA-notified vaping kits, 2ml prefilled pods,
              and pharmaceutical-grade nic salts.
            </p>
            <address className="mt-4 not-italic text-xs leading-relaxed text-slate-400">
              Unit 4, Trafford Park Logistics Hub
              <br />
              Manchester, M17 1AB, United Kingdom
              <br />
              Support: support@uvapecart.co.uk
            </address>
          </div>

          {/* Shop Links */}
          <div>
            <h3 className="text-sm font-semibold text-white">Shop UK Range</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link to="/shop" className="hover:text-white transition-colors">
                  All Products
                </Link>
              </li>
              <li>
                <Link
                  to="/shop?category=Pod+Systems"
                  className="hover:text-white transition-colors"
                >
                  Pod Systems &amp; Kits
                </Link>
              </li>
              <li>
                <Link
                  to="/shop?category=Vape+Cartridges"
                  className="hover:text-white transition-colors"
                >
                  Prefilled Vape Carts
                </Link>
              </li>
              <li>
                <Link
                  to="/shop?category=Nic+Salts"
                  className="hover:text-white transition-colors"
                >
                  10ml UK Nic Salts
                </Link>
              </li>
              <li>
                <Link to="/shop?category=Coils" className="hover:text-white transition-colors">
                  Mesh Coils &amp; Pods
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer & Company */}
          <div>
            <h3 className="text-sm font-semibold text-white">Company &amp; Support</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link to="/about" className="hover:text-white transition-colors">
                  About U Vape Cart
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition-colors">
                  Contact Support
                </Link>
              </li>
              <li>
                <Link to="/terms-and-conditions" className="hover:text-white transition-colors">
                  UK Delivery &amp; Returns
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal & UK Compliance */}
          <div>
            <h3 className="text-sm font-semibold text-white">Legal &amp; Compliance</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link to="/terms-and-conditions" className="hover:text-white transition-colors">
                  Terms &amp; Conditions
                </Link>
              </li>
              <li>
                <Link to="/privacy-policy" className="hover:text-white transition-colors">
                  Privacy Policy (UK GDPR)
                </Link>
              </li>
            </ul>
            <p className="mt-4 rounded-lg border border-[#262A34] bg-[#161920] p-3 text-xs leading-relaxed text-slate-400">
              18+ Only. Products containing nicotine are addictive. All prices in GBP (£) include
              20% UK VAT.
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[#222630] pt-8 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} U Vape Cart Ltd. Registered in England &amp; Wales.</p>
          <p>Challenge 25 Age Verification Enforced · TRPR / TPD Compliant Retailer</p>
        </div>
      </div>
    </footer>
  );
}
