import { Link } from '../context/RouterContext';

export function PrivacyPage() {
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
          <li className="font-medium text-[#111318]">Privacy Policy</li>
        </ol>
      </nav>

      <header className="border-b border-[#E2E5E9] pb-6">
        <p className="font-mono text-xs font-medium text-[#0F766E]">
          UK GDPR &amp; Data Protection Act 2018 Compliant
        </p>
        <h1 className="mt-2 text-3xl font-bold text-[#111318] sm:text-4xl">
          Privacy Policy
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-600">
          U Vape Cart Ltd is committed to protecting and respecting your personal data in full
          compliance with the UK General Data Protection Regulation (UK GDPR) and the Data
          Protection Act 2018.
        </p>
      </header>

      <div className="mt-8 space-y-8 text-sm leading-relaxed text-slate-700">
        <section>
          <h2 className="text-lg font-bold text-[#111318]">1. Data Controller Information</h2>
          <p className="mt-2">
            The Data Controller responsible for your personal information is{' '}
            <strong>U Vape Cart Ltd</strong>, Unit 4, Trafford Park Logistics Hub, Manchester, M17
            1AB, United Kingdom. Data protection enquiries can be sent to{' '}
            <a href="mailto:support@uvapecart.co.uk" className="text-[#0F766E] underline">
              support@uvapecart.co.uk
            </a>
            .
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-[#111318]">
            2. Personal Data We Collect (Including 18+ Age Verification)
          </h2>
          <ul className="mt-2 list-disc space-y-1.5 pl-5">
            <li>
              <strong>Identity &amp; Contact Data:</strong> Full legal name, UK billing/delivery
              address, postcode, email address, and telephone number.
            </li>
            <li>
              <strong>Mandatory Age Verification Data:</strong> Date of birth and verification
              tokens processed via accredited UK third-party age-check providers against UK
              electoral roll and credit reference headers. Where photo ID is supplied manually, it
              is permanently deleted immediately once verification completes.
            </li>
            <li>
              <strong>Transaction &amp; Technical Data:</strong> Order history, VAT invoices, browser
              cart persistence (<code className="font-mono text-xs">localStorage</code>), and
              essential session state.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-[#111318]">3. Lawful Bases for Processing</h2>
          <ul className="mt-2 list-disc space-y-1.5 pl-5">
            <li>
              <strong>Performance of a Contract:</strong> Fulfilling your order, dispatching via
              Royal Mail, and handling warranty returns.
            </li>
            <li>
              <strong>Legal Obligation:</strong> Conducting mandatory 18+ age verification under UK
              vaping sale laws and retaining VAT accounting records for HMRC (6 years).
            </li>
            <li>
              <strong>Legitimate Interests:</strong> Fraud prevention, anti-counterfeit warranty
              validation, and responding to customer support enquiries.
            </li>
            <li>
              <strong>Consent:</strong> Optional marketing communications (which you may withdraw at
              any time).
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-[#111318]">4. Payment Security &amp; Cookies</h2>
          <p className="mt-2">
            All payment transactions are encrypted via TLS 1.3 and processed through PCI-DSS Level 1
            compliant payment gateways. U Vape Cart never stores raw card numbers or CVV codes on our
            servers. We use strictly necessary cookies and local browser storage to remember your
            18+ age gate confirmation and shopping cart items.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-[#111318]">
            5. Your UK GDPR Rights &amp; ICO Complaints
          </h2>
          <p className="mt-2">Under UK data protection law, you hold the following rights:</p>
          <ul className="mt-2 list-disc space-y-1.5 pl-5">
            <li>
              <strong>Right of Access:</strong> Request a copy of the personal data we hold about
              you (Subject Access Request).
            </li>
            <li>
              <strong>Right to Rectification &amp; Erasure:</strong> Correct inaccurate records or
              request deletion where no statutory retention obligation applies.
            </li>
            <li>
              <strong>Right to Data Portability &amp; Restriction:</strong> Receive structured
              electronic records or restrict processing in specific circumstances.
            </li>
          </ul>
          <p className="mt-3">
            You also have the right to lodge a complaint with the UK supervisory authority, the{' '}
            <strong>Information Commissioner&apos;s Office (ICO)</strong>, at{' '}
            <a
              href="https://ico.org.uk"
              rel="noopener noreferrer"
              className="text-[#0F766E] underline"
            >
              ico.org.uk
            </a>{' '}
            or by calling 0303 123 1113.
          </p>
        </section>
      </div>
    </div>
  );
}
