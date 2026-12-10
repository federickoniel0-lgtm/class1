import { Star, X } from 'lucide-react';
import { useState } from 'react';
import { useCart } from '../context/CartContext';
import { NicotineStrength, Product } from '../types/store';
import { calculateUkVatBreakdown, formatGbp } from '../utils/currency';
import { NicotineWarningBanner } from './NicotineWarningBanner';

interface QuickViewModalProps {
  product: Product | null;
  onClose: () => void;
}

export function QuickViewModal({ product, onClose }: QuickViewModalProps) {
  const { addItem } = useCart();
  const [selectedFlavour, setSelectedFlavour] = useState<string>('');
  const [selectedStrength, setSelectedStrength] = useState<NicotineStrength>('0mg');

  if (!product) {
    return null;
  }

  const activeFlavour = product.flavours.includes(selectedFlavour)
    ? selectedFlavour
    : product.flavours[0];
  const activeStrength = product.nicotineStrengths.includes(selectedStrength)
    ? selectedStrength
    : product.nicotineStrengths[0];
  const vat = calculateUkVatBreakdown(product.priceGbp);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quick-view-title"
    >
      <div className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-white text-[#111318] shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product quick view"
          className="absolute right-4 top-4 z-10 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-[#E2E5E9] bg-white text-slate-600 hover:bg-slate-100 hover:text-[#111318]"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2">
          {/* Product Image */}
          <div className="aspect-[4/3] bg-[#F1F3F5] md:aspect-auto md:h-full">
            <img
              src={product.image}
              alt={product.alt}
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
          </div>

          {/* Contiguous Purchase Module */}
          <div className="flex flex-col p-6 sm:p-7">
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <span className="font-medium uppercase tracking-wider">{product.brand}</span>
              <span aria-hidden="true">·</span>
              <span>{product.category}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono">{product.sku}</span>
            </div>

            <h2 id="quick-view-title" className="mt-2 text-2xl font-bold text-[#111318]">
              {product.name}
            </h2>

            <div className="mt-2 flex items-center gap-3">
              <span className="font-mono text-2xl font-bold tabular-nums text-[#111318]">
                {formatGbp(product.priceGbp)}
              </span>
              <span className="text-xs text-slate-500">
                Inc. 20% UK VAT ({formatGbp(vat.vat)})
              </span>
            </div>

            <div className="mt-2 flex items-center gap-1.5 text-xs text-slate-600">
              <Star className="h-4 w-4 fill-amber-400 text-amber-400" aria-hidden="true" />
              <span className="font-mono font-semibold tabular-nums">
                {product.rating.toFixed(1)}
              </span>
              <span>({product.reviewCount} verified UK buyer reviews)</span>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-slate-600">{product.description}</p>

            {/* Technical UK TPD Specs */}
            <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 border-y border-[#E2E5E9] py-3 text-xs">
              <div>
                <dt className="text-slate-500">MHRA EC-ID</dt>
                <dd className="font-mono font-medium text-[#111318]">{product.mhraEcId}</dd>
              </div>
              {product.capacityMl && (
                <div>
                  <dt className="text-slate-500">TPD Volume</dt>
                  <dd className="font-mono font-medium text-[#111318]">{product.capacityMl}ml</dd>
                </div>
              )}
              {product.pgVgRatio && (
                <div>
                  <dt className="text-slate-500">PG / VG Ratio</dt>
                  <dd className="font-mono font-medium text-[#111318]">{product.pgVgRatio}</dd>
                </div>
              )}
              {product.coilResistance && (
                <div>
                  <dt className="text-slate-500">Resistance</dt>
                  <dd className="font-mono font-medium text-[#111318]">
                    {product.coilResistance}
                  </dd>
                </div>
              )}
            </dl>

            {/* Selectors */}
            <div className="mt-4 space-y-3">
              <div>
                <label
                  htmlFor="qv-flavour"
                  className="mb-1 block text-xs font-semibold text-slate-700"
                >
                  Select Flavour / Finish
                </label>
                <select
                  id="qv-flavour"
                  value={activeFlavour}
                  onChange={(e) => setSelectedFlavour(e.target.value)}
                  className="w-full rounded-lg border border-[#E2E5E9] bg-[#F8F9FA] px-3 py-2 text-sm focus:border-[#0F766E] focus:outline-none"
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
                  <span className="mb-1 block text-xs font-semibold text-slate-700">
                    Nicotine Strength
                  </span>
                  <div className="flex gap-2">
                    {product.nicotineStrengths.map((str) => (
                      <button
                        key={str}
                        type="button"
                        onClick={() => setSelectedStrength(str)}
                        className={`flex-1 cursor-pointer rounded-lg border px-3 py-2 font-mono text-xs font-semibold transition-colors ${
                          activeStrength === str
                            ? 'border-[#0F766E] bg-[#0F766E] text-white'
                            : 'border-[#E2E5E9] bg-white text-slate-700 hover:border-slate-400'
                        }`}
                      >
                        {str}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {(product.containsNicotine || activeStrength !== '0mg') && (
              <div className="mt-4">
                <NicotineWarningBanner compact />
              </div>
            )}

            <button
              type="button"
              onClick={() => {
                addItem(product, activeFlavour, activeStrength, 1);
                onClose();
              }}
              className="mt-5 w-full cursor-pointer rounded-lg bg-[#0F766E] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0D9488]"
            >
              Add to Cart — {formatGbp(product.priceGbp)}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
