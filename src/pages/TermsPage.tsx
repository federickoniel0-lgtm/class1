import { Link } from '../context/RouterContext';

export function TermsPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <nav aria-label="Breadcrumb" className="mb-4 text-xs text-slate-500">
        <ol className="flex items-center gap-2">
          <li>
            <Link to="/" className="hover:text-[#111318]">
              Home
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li className="font-medium text-[#111318]">Terms &amp; Conditions</li>
        </ol>
      </nav>

      <header className="border-b border-[#E2E5E9] pb-6">
        <p className="font-mono text-xs font-medium text-[#0F766E]">
          Effective Date: 10 December 2026 · England &amp; Wales
        </p>
        <h1 className="mt-2 text-3xl font-bold text-[#111318] sm:text-4xl">
          Terms &amp; Conditions of Sale (United Kingdom)
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-600">
          Please read these Terms &amp; Conditions carefully before placing an order with U Vape
          Cart Ltd. By accessing our website or purchasing products, you agree to be legally bound
          by these terms.
        </p>
      </header>

      <div className="mt-8 space-y-8 text-sm leading-relaxed text-slate-700">
        <section>
          <h2 className="text-lg font-bold text-[#111318]">
            1. Eligibility &amp; Mandatory 18+ Age Verification
          </h2>
          <p className="mt-2">
            Under the UK Children and Families Act 2014 and the Nicotine Inhaling Products (Age of
            Sale and Proxy Purchasing) Regulations 2015, it is a criminal offence to sell vaping
            hardware or nicotine-containing e-liquids to persons under the age of 18, or for an
            adult to purchase such products on behalf of a minor.
          </p>
          <ul className="mt-3 list-disc space-y-1.5 pl-5">
            <li>
              By placing an order, you confirm that you are at least 18 years old and residing in
              the United Kingdom.
            </li>
            <li>
              All orders are subject to automated electronic age verification at checkout. If
              automated checks cannot confirm your age, we will request government-issued photo ID
              before dispatching your parcel.
            </li>
            <li>
              Royal Mail and our UK courier partners enforce a strict <strong>Challenge 25</strong>{' '}
              policy upon delivery. Parcels cannot be left in safe places or delivered to minors.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-[#111318]">
            2. UK Product Compliance (TRPR &amp; TPD)
          </h2>
          <p className="mt-2">
            All nicotine-containing products sold by U Vape Cart comply with the UK Tobacco and
            Related Products Regulations 2016 (TRPR). Tanks and prefilled pods do not exceed{' '}
            <strong>2ml</strong> capacity, nicotine-containing e-liquid bottles do not exceed{' '}
            <strong>10ml</strong>, and nicotine concentration never exceeds{' '}
            <strong>20mg/ml (2%)</strong>. Every regulated SKU is notified to the UK Medicines and
            Healthcare products Regulatory Agency (MHRA).
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-[#111318]">
            3. Ordering, Pricing (GBP £) &amp; UK VAT
          </h2>
          <p className="mt-2">
            All prices displayed on U Vape Cart are quoted strictly in{' '}
            <strong>British Pounds Sterling (GBP £)</strong> and are inclusive of standard{' '}
            <strong>20% UK Value Added Tax (VAT)</strong>. Delivery charges (Free on orders over
            £25.00; £3.49 for orders under £25.00) are clearly displayed in your cart prior to
            checkout completion.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-[#111318]">
            4. UK Delivery, Cancellations &amp; Returns (Consumer Rights Act 2015)
          </h2>
          <p className="mt-2">
            Orders placed Monday to Friday before 15:00 GMT/BST are dispatched the same working day
            via Royal Mail Tracked 24. Under the Consumer Contracts (Information, Cancellation and
            Additional Charges) Regulations 2013, you have 14 calendar days from receipt to cancel
            unopened, unused items in original factory-sealed packaging.
          </p>
          <p className="mt-2">
            <strong>Hygiene &amp; Safety Exception:</strong> For health protection and hygiene
            reasons, opened e-liquids, unsealed prefilled pods, replacement coils, and used
            mouthpieces/tanks cannot be returned once their tamper-evident seal is broken unless
            proven faulty.
          </p>
          <p className="mt-2">
            Under the <strong>Consumer Rights Act 2015</strong>, goods must be as described, fit for
            purpose, and of satisfactory quality. Faulty items reported within 30 days of delivery
            qualify for a full refund or replacement.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-[#111318]">
            5. Hardware Warranty &amp; Dead-on-Arrival (DOA)
          </h2>
          <p className="mt-2">
            Regulated pod kits and box mods include a <strong>6-month UK warranty</strong> covering
            internal chipset or charging-port manufacturing defects (excluding accidental impact,
            e-liquid ingress, or normal coil/pod wear). Dead-on-Arrival hardware must be reported to{' '}
            <a href="mailto:support@uvapecart.co.uk" className="text-[#0F766E] underline">
              support@uvapecart.co.uk
            </a>{' '}
            within 48 hours of delivery.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-[#111318]">6. Governing Law &amp; Jurisdiction</h2>
          <p className="mt-2">
            These Terms &amp; Conditions and any dispute arising out of or in connection with them
            are governed by and construed in accordance with the laws of{' '}
            <strong>England and Wales</strong>, and are subject to the exclusive jurisdiction of the
            courts of England and Wales.
          </p>
        </section>
      </div>
    </div>
  );
}
