import { Eye, Package, Star } from 'lucide-react';
import { useState } from 'react';
import { useCart } from '../context/CartContext';
import { NicotineStrength, Product } from '../types/store';
import { formatGbp } from '../utils/currency';

interface ProductCardProps {
  product: Product;
  onQuickView: (product: Product) => void;
}

export function ProductCard({ product, onQuickView }: ProductCardProps) {
  const { addItem } = useCart();
  const [selectedFlavour, setSelectedFlavour] = useState<string>(product.flavours[0]);
  const [selectedStrength, setSelectedStrength] = useState<NicotineStrength>(
    product.nicotineStrengths[0],
  );
  const [imgError, setImgError] = useState(false);

  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-[#E2E5E9] bg-white transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
      {/* 4:3 Product Media Surface */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F1F3F5]">
        {!imgError ? (
          <img
            src={product.image}
            alt={product.alt}
            referrerPolicy="no-referrer"
            loading="lazy"
            onError={() => setImgError(true)}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-slate-100 to-slate-200 p-6 text-center text-slate-500">
            <Package className="mb-2 h-8 w-8 text-slate-400" aria-hidden="true" />
            <span className="text-xs font-medium">{product.name}</span>
          </div>
        )}

        <button
          type="button"
          onClick={() => onQuickView(product)}
          aria-label={`Quick view ${product.name}`}
          className="absolute right-3 top-3 inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#E2E5E9] bg-white/95 px-2.5 py-1.5 text-xs font-medium text-[#111318] shadow-sm transition-colors hover:bg-[#111318] hover:text-white focus-visible:outline-2 focus-visible:outline-[#0F766E]"
        >
          <Eye className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Quick View</span>
        </button>
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-5">
        {/* Clean unboxed metadata with typographic separator */}
        <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
          <span className="font-medium uppercase tracking-wider truncate">
            {product.brand} · {product.category}
          </span>
          <span className="inline-flex shrink-0 items-center gap-1 font-mono tabular-nums text-[#111318]">
            <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" aria-hidden="true" />
            {product.rating.toFixed(1)}
            <span className="text-slate-400">({product.reviewCount})</span>
          </span>
        </div>

        <h3 className="mt-2 text-base font-semibold leading-snug text-[#111318]">
          <button
            type="button"
            onClick={() => onQuickView(product)}
            className="cursor-pointer text-left hover:text-[#0F766E] focus-visible:outline-2 focus-visible:outline-[#0F766E]"
          >
            {product.name}
          </button>
        </h3>

        <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-slate-600">
          {product.shortDescription}
        </p>

        {/* Variant Selectors */}
        <div className="mt-4 space-y-2.5">
          <div>
            <label
              htmlFor={`flavour-${product.id}`}
              className="mb-1 block text-[11px] font-medium text-slate-500"
            >
              Option / Flavour
            </label>
            <select
              id={`flavour-${product.id}`}
              value={selectedFlavour}
              onChange={(e) => setSelectedFlavour(e.target.value)}
              className="w-full rounded-lg border border-[#E2E5E9] bg-[#F8F9FA] px-2.5 py-1.5 text-xs font-medium text-[#111318] focus:border-[#0F766E] focus:outline-none"
            >
              {product.flavours.map((flavour) => (
                <option key={flavour} value={flavour}>
                  {flavour}
                </option>
              ))}
            </select>
          </div>

          {product.nicotineStrengths.length > 1 && (
            <div>
              <span className="mb-1 block text-[11px] font-medium text-slate-500">
                Nicotine Strength (TPD Max 20mg)
              </span>
              <div className="flex items-center gap-1.5">
                {product.nicotineStrengths.map((strength) => (
                  <button
                    key={strength}
                    type="button"
                    onClick={() => setSelectedStrength(strength)}
                    className={`flex-1 cursor-pointer rounded-md border px-2 py-1 font-mono text-xs font-medium transition-colors whitespace-nowrap ${
                      selectedStrength === strength
                        ? 'border-[#0F766E] bg-[#0F766E] text-white'
                        : 'border-[#E2E5E9] bg-white text-slate-700 hover:border-slate-400'
                    }`}
                  >
                    {strength}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Price & CTA Baseline */}
        <div className="mt-auto flex items-end justify-between gap-3 border-t border-[#E2E5E9] pt-4 mt-5">
          <div>
            <div className="flex items-baseline gap-2">
              <span className="font-mono text-base font-bold tabular-nums text-[#111318]">
                {formatGbp(product.priceGbp)}
              </span>
              {product.compareAtGbp && (
                <span className="font-mono text-xs tabular-nums text-slate-400 line-through">
                  {formatGbp(product.compareAtGbp)}
                </span>
              )}
            </div>
            <p className="text-[11px] text-slate-500">Inc. 20% UK VAT</p>
          </div>

          <button
            type="button"
            onClick={() => addItem(product, selectedFlavour, selectedStrength, 1)}
            className="cursor-pointer rounded-lg bg-[#111318] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#0F766E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E] whitespace-nowrap shrink-0"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </article>
  );
}
