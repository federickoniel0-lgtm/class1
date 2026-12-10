import {
  ArrowRight,
  ChevronDown,
  Lock,
  Search,
  ShieldCheck,
  Truck,
  UserCheck,
} from 'lucide-react';
import React, { useState } from 'react';
import { NicotineWarningBanner } from '../components/NicotineWarningBanner';
import { ProductCard } from '../components/ProductCard';
import { Link, useRouter } from '../context/RouterContext';
import { FEATURED_CATEGORIES, HOME_FAQS, PRODUCTS, STORE_IMAGES } from '../data/products';
import { Product } from '../types/store';

interface HomePageProps {
  onQuickView: (product: Product) => void;
}

export function HomePage({ onQuickView }: HomePageProps) {
  const { navigate } = useRouter();
  const [heroQuery, setHeroQuery] = useState('');
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  const bestSellers = PRODUCTS.filter((p) => p.isBestSeller).slice(0, 6);

  const handleHeroSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = heroQuery.trim();
    navigate(trimmed ? `/shop?q=${encodeURIComponent(trimmed)}` : '/shop');
  };

  return (
    <div>
      {/* 1. Dark Contrast Hero Split Section */}
      <section className="bg-[#0F1115] text-white">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-stretch lg:grid-cols-12">
          <div className="flex flex-col justify-center px-4 py-14 sm:px-6 lg:col-span-6 lg:py-20 lg:pr-12 lg:pl-8">
            <p className="text-xs font-medium tracking-wider text-[#2DD4BF] uppercase">
              UK TPD &amp; MHRA Notified Retailer · Strictly 18+
            </p>
            <h1 className="mt-4 font-display text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl">
              Precision UK Vaping Hardware &amp; TPD-Compliant E-Liquids
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300">
              Engineered for adult UK smokers transitioning away from tobacco. Shop authentic
              2ml pod kits, sealed prefilled cartridges, and clean 10ml nic salts with same-day UK
              dispatch.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to="/shop"
                className="inline-flex items-center gap-2 rounded-lg bg-[#0F766E] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#0D9488] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2DD4BF] whitespace-nowrap"
              >
                <span>Shop Best Sellers</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/shop?category=Pod+Systems"
                className="inline-flex items-center gap-2 rounded-lg border border-[#2D3340] bg-[#161920] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:border-slate-500 hover:bg-[#1E222B] whitespace-nowrap"
              >
                Explore Vape Kits
              </Link>
            </div>

            {/* Functional Storefront Search Bar */}
            <form onSubmit={handleHeroSearch} className="mt-8 max-w-md" role="search">
              <label htmlFor="home-search" className="sr-only">
                Search UK vape kits, pods, and nic salts
              </label>
              <div className="flex items-center overflow-hidden rounded-lg border border-[#2D3340] bg-[#161920] focus-within:border-[#2DD4BF]">
                <Search className="ml-3.5 h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                <input
                  id="home-search"
                  type="search"
                  value={heroQuery}
                  onChange={(e) => setHeroQuery(e.target.value)}
                  placeholder="Search pods, 20mg nic salts, mesh coils..."
                  className="w-full bg-transparent px-3 py-2.5 text-sm text-white placeholder:text-slate-400 focus:outline-none"
                />
                <button
                  type="submit"
                  className="cursor-pointer border-l border-[#2D3340] px-4 py-2.5 text-xs font-semibold text-slate-200 transition-colors hover:bg-[#222630] whitespace-nowrap"
                >
                  Search
                </button>
              </div>
            </form>
          </div>

          {/* Right Hero Photography */}
          <div className="relative min-h-[320px] lg:col-span-6 lg:min-h-[540px]">
            <img
              src={STORE_IMAGES.heroHardware}
              alt="Anodised matte black and brushed titanium U Vape Cart pod hardware on basalt and travertine plinth"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0F1115]/60 via-transparent to-transparent lg:bg-gradient-to-r lg:from-[#0F1115]/50 lg:via-transparent"
              aria-hidden="true"
            />
          </div>
        </div>

        {/* 4-Column Trust Signal Strip */}
        <div className="border-t border-[#222630] bg-[#13161C]">
          <div className="mx-auto grid max-w-7xl grid-cols-1 divide-y divide-[#222630] sm:grid-cols-2 sm:divide-y-0 sm:divide-x lg:grid-cols-4">
            <div className="flex items-center gap-3.5 px-4 py-4 sm:px-6">
              <Truck className="h-5 w-5 shrink-0 text-[#2DD4BF]" aria-hidden="true" />
              <div>
                <p className="text-xs font-semibold text-white">UK Next-Day Delivery</p>
                <p className="text-xs text-slate-400">Free Tracked 24 over £25</p>
              </div>
            </div>
            <div className="flex items-center gap-3.5 px-4 py-4 sm:px-6">
              <ShieldCheck className="h-5 w-5 shrink-0 text-[#2DD4BF]" aria-hidden="true" />
              <div>
                <p className="text-xs font-semibold text-white">100% TPD Compliant</p>
                <p className="text-xs text-slate-400">MHRA-notified 2ml / 20mg max</p>
              </div>
            </div>
            <div className="flex items-center gap-3.5 px-4 py-4 sm:px-6">
              <UserCheck className="h-5 w-5 shrink-0 text-[#2DD4BF]" aria-hidden="true" />
              <div>
                <p className="text-xs font-semibold text-white">18+ Age Verified</p>
                <p className="text-xs text-slate-400">Automated + Challenge 25</p>
              </div>
            </div>
            <div className="flex items-center gap-3.5 px-4 py-4 sm:px-6">
              <Lock className="h-5 w-5 shrink-0 text-[#2DD4BF]" aria-hidden="true" />
              <div>
                <p className="text-xs font-semibold text-white">Authentic Hardware</p>
                <p className="text-xs text-slate-400">Prices in GBP (£) inc. 20% VAT</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Featured Categories */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-medium tracking-wider text-[#0F766E] uppercase">
              Curated UK Collections
            </p>
            <h2 className="mt-1.5 text-2xl font-bold text-[#111318] sm:text-3xl">
              Shop by Vaping Category
            </h2>
          </div>
          <Link
            to="/shop"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F766E] hover:underline underline-offset-4 whitespace-nowrap"
          >
            <span>View Full Catalogue</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURED_CATEGORIES.map((cat) => (
            <Link
              key={cat.category}
              to={`/shop?category=${encodeURIComponent(cat.category)}`}
              className="group flex flex-col overflow-hidden rounded-xl border border-[#E2E5E9] bg-white transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#F1F3F5]">
                <img
                  src={cat.image}
                  alt={cat.alt}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <p className="font-mono text-[11px] font-medium text-slate-500">{cat.spec}</p>
                <h3 className="mt-1.5 text-base font-semibold text-[#111318] group-hover:text-[#0F766E]">
                  {cat.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{cat.subtitle}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 3. Best Sellers Grid */}
      <section className="border-y border-[#E2E5E9] bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-medium tracking-wider text-[#0F766E] uppercase">
                Verified UK Best Sellers
              </p>
              <h2 className="mt-1.5 text-2xl font-bold text-[#111318] sm:text-3xl">
                Most Popular Kits, Pods &amp; Nic Salts
              </h2>
            </div>
            <p className="text-xs text-slate-500">
              All prices in GBP (£) inclusive of 20% UK VAT
            </p>
          </div>

          <div className="mt-6">
            <NicotineWarningBanner />
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {bestSellers.map((product) => (
              <ProductCard key={product.id} product={product} onQuickView={onQuickView} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. SEO Content Block & FAQ Accordion */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* UK Vaping Standards SEO Editorial Block */}
          <div className="lg:col-span-5">
            <p className="text-xs font-medium tracking-wider text-[#0F766E] uppercase">
              UK Compliance &amp; Quality Standards
            </p>
            <h2 className="mt-2 text-2xl font-bold text-[#111318] sm:text-3xl">
              Why Adult UK Vapers Choose U Vape Cart
            </h2>
            <div className="mt-5 space-y-4 text-sm leading-relaxed text-slate-600">
              <p>
                Purchasing vaping hardware and e-liquids online in the United Kingdom requires
                complete transparency around product provenance and statutory compliance. Every
                device, prefilled cartridge, and 10ml nic salt stocked by{' '}
                <strong className="font-semibold text-[#111318]">U Vape Cart</strong> is sourced
                exclusively through authorised UK distributors and verified against the{' '}
                <strong className="font-semibold text-[#111318]">MHRA</strong> notified product
                register.
              </p>
              <p>
                Under the UK Tobacco and Related Products Regulations (TRPR), nicotine-containing
                tanks and pods are strictly limited to a <strong>2ml maximum capacity</strong>,
                bottles to <strong>10ml</strong>, and nicotine strengths to{' '}
                <strong>20mg/ml (2%)</strong>. Whether you are transitioning from disposable vapes
                to a rechargeable pod system or restocking 50/50 bar salts, our Manchester
                fulfilment hub dispatches same-day before 15:00 GMT/BST.
              </p>
            </div>
            <div className="mt-6">
              <Link
                to="/about"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F766E] hover:underline underline-offset-4"
              >
                <span>Read our UK Quality &amp; Authenticity Charter</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Interactive FAQ Accordion (paired with FAQPage JSON-LD schema) */}
          <div className="lg:col-span-7">
            <h3 className="text-xl font-bold text-[#111318]">
              Frequently Asked Questions (UK Vaping &amp; Delivery)
            </h3>
            <div className="mt-5 divide-y divide-[#E2E5E9] rounded-xl border border-[#E2E5E9] bg-white">
              {HOME_FAQS.map((faq, idx) => {
                const isOpen = openFaqIdx === idx;
                return (
                  <div key={faq.question}>
                    <button
                      type="button"
                      onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold text-[#111318] transition-colors hover:bg-[#F8F9FA]"
                    >
                      <span>{faq.question}</span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-slate-500 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-4 text-sm leading-relaxed text-slate-600">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
