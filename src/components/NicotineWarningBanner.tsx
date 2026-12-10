import { AlertTriangle } from 'lucide-react';

interface NicotineWarningBannerProps {
  compact?: boolean;
  tone?: 'light' | 'dark';
}

export function NicotineWarningBanner({
  compact = false,
  tone = 'light',
}: NicotineWarningBannerProps) {
  const containerClasses =
    tone === 'dark'
      ? 'border-[#2D3340] bg-[#161920] text-slate-100'
      : 'border-[#111318] bg-white text-[#111318]';

  const subtextClasses = tone === 'dark' ? 'text-slate-400' : 'text-slate-600';

  if (compact) {
    return (
      <div
        className={`rounded-lg border p-3 text-xs leading-relaxed ${containerClasses}`}
        role="note"
        aria-label="UK Nicotine Health Warning"
      >
        <div className="flex items-start gap-2.5">
          <AlertTriangle
            className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400"
            aria-hidden="true"
          />
          <div>
            <p className="font-semibold">
              This product contains nicotine which is a highly addictive substance.
            </p>
            <p className={`mt-1 ${subtextClasses}`}>
              UK TPD Compliant · Max 2ml pod/tank · Max 20mg/ml strength · 18+ Only.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <section
      aria-label="UK Statutory Nicotine Warning and TPD Notice"
      className={`rounded-xl border-2 p-5 sm:p-6 ${containerClasses}`}
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" aria-hidden="true" />
          <div>
            <p className="text-sm font-bold tracking-tight sm:text-base">
              WARNING: This product contains nicotine which is a highly addictive substance.
            </p>
            <p className={`mt-1 text-xs sm:text-sm ${subtextClasses}`}>
              Sold strictly to UK adults 18+. Compliant with UK Tobacco and Related Products
              Regulations (TRPR): 2ml maximum tank/pod capacity, 10ml maximum nicotine bottle size,
              and 20mg/ml (2%) maximum nicotine strength.
            </p>
          </div>
        </div>
        <span
          className={`shrink-0 font-mono text-xs font-medium ${subtextClasses} whitespace-nowrap`}
        >
          MHRA · TRPR UK
        </span>
      </div>
    </section>
  );
}
