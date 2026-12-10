import { Award, CheckCircle2, Headphones, ShieldCheck, UserCheck } from 'lucide-react';
import { Link } from '../context/RouterContext';
import { STORE_IMAGES } from '../data/products';

const CORE_VALUES = [
  {
    icon: ShieldCheck,
    title: 'Authenticity Guarantee',
    description:
      'Every hardware kit and e-liquid batch carries an anti-counterfeit manufacturer security code and verified UK MHRA EC-ID registration.',
  },
  {
    icon: UserCheck,
    title: 'Strict 18+ Challenge 25 Policy',
    description:
      'We enforce automated UK electoral-roll age checks at checkout paired with mandatory Challenge 25 courier verification on every doorstep delivery.',
  },
  {
    icon: Award,
    title: 'TRPR & TPD Quality Assurance',
    description:
      'Zero non-compliant oversized disposables or grey-market imports. Every liquid adheres strictly to the UK 10ml / 20mg/ml and 2ml tank rules.',
  },
  {
    icon: Headphones,
    title: 'UK-Based Customer Support',
    description:
      'Our Manchester support specialists provide honest coil guidance, flavour pairing, and 6-month hardware warranty help Monday to Friday.',
  },
];

export function AboutPage() {
  return (
    <div>
      {/* Dark Contrast Header */}
      <section className="bg-[#0F1115] py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-4 text-xs text-slate-400">
            <ol className="flex items-center gap-2">
              <li>
                <Link to="/" className="hover:text-white">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="text-slate-200">About Us</li>
            </ol>
          </nav>

          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-medium tracking-wider text-[#2DD4BF] uppercase">
                Our Mission · Manchester, United Kingdom
              </p>
              <h1 className="mt-3 text-3xl font-bold leading-tight text-white sm:text-5xl">
                Helping Adult UK Smokers Switch with Confidence
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300">
                U Vape Cart was founded in the UK with one straightforward standard: supply adult
                smokers and experienced vapers with genuine, lab-tested, MHRA-notified hardware
                and e-liquids without grey-market compromises.
              </p>
            </div>
            <div className="overflow-hidden rounded-xl border border-[#262A34] lg:col-span-5">
              <img
                src={STORE_IMAGES.podSystem}
                alt="Precision-engineered UK pod vape kit inspected by U Vape Cart"
                referrerPolicy="no-referrer"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Brand Story & Standards */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="text-2xl font-bold text-[#111318] sm:text-3xl">
              Built Around UK Safety &amp; Transparency
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-600">
              In a market crowded with unverified imports, U Vape Cart audits every supplier batch
              prior to warehousing at our Trafford Park logistics facility. From pharmaceutical-grade
              50/50 nic salts to reusable 2ml pod systems that replace wasteful single-use vapes,
              our catalogue reflects best-in-class British retail compliance.
            </p>
            <ul className="mt-6 space-y-3 text-sm text-slate-700">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0F766E]" aria-hidden="true" />
                <span>Direct-from-brand anti-counterfeit sourcing</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0F766E]" aria-hidden="true" />
                <span>Emissions-tested UK TPD compliant formulations</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0F766E]" aria-hidden="true" />
                <span>Transparent GBP pricing inclusive of 20% UK VAT</span>
              </li>
            </ul>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-7">
            {CORE_VALUES.map((val) => {
              const Icon = val.icon;
              return (
                <article
                  key={val.title}
                  className="rounded-xl border border-[#E2E5E9] bg-white p-6"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#0F766E]/10 text-[#0F766E]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 text-base font-semibold text-[#111318]">{val.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{val.description}</p>
                </article>
              );
            })}
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-xl border border-[#E2E5E9] bg-white p-8 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-xl font-bold text-[#111318]">
              Ready to explore our UK TPD-compliant range?
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Free Royal Mail Tracked 24 delivery on all UK orders over £25.00.
            </p>
          </div>
          <Link
            to="/shop"
            className="rounded-lg bg-[#0F766E] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0D9488] whitespace-nowrap"
          >
            Browse the Shop
          </Link>
        </div>
      </section>
    </div>
  );
}
