import { ShieldAlert } from 'lucide-react';
import { useEffect, useState } from 'react';

const AGE_STORAGE_KEY = 'uvapecart_age_verified';

export function AgeGateModal() {
  const [status, setStatus] = useState<'pending' | 'verified' | 'exited'>(() => {
    try {
      return localStorage.getItem(AGE_STORAGE_KEY) === 'true' ? 'verified' : 'pending';
    } catch {
      return 'pending';
    }
  });

  useEffect(() => {
    if (status !== 'verified') {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [status]);

  if (status === 'verified') {
    return null;
  }

  const handleConfirm = () => {
    try {
      localStorage.setItem(AGE_STORAGE_KEY, 'true');
    } catch {
      // Ignore storage failures
    }
    setStatus('verified');
  };

  const handleExit = () => {
    setStatus('exited');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F1115]/90 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="age-gate-title"
    >
      <div className="w-full max-w-md border border-[#262A34] bg-[#161920] p-8 text-[#F8F9FA] shadow-2xl rounded-xl">
        <div className="mb-5 flex items-center gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[#2D3340] bg-[#0F1115] font-mono text-sm font-semibold text-[#2DD4BF]">
            18+
          </div>
          <div>
            <p className="text-xs font-medium tracking-wider text-slate-400 uppercase">
              UK Statutory Compliance
            </p>
            <h2 id="age-gate-title" className="text-xl font-semibold text-white">
              Age Verification Required
            </h2>
          </div>
        </div>

        {status === 'pending' ? (
          <>
            <p className="text-sm leading-relaxed text-slate-300">
              U Vape Cart sells nicotine-containing e-liquids and vaping hardware strictly to
              adults aged <strong className="font-semibold text-white">18 years or older</strong>{' '}
              in accordance with the UK Children and Families Act 2014 and TRPR regulations.
            </p>

            <div className="mt-5 rounded-lg border border-[#2D3340] bg-[#0F1115] p-3.5 text-xs leading-relaxed text-slate-300">
              All orders undergo automated UK age verification at checkout and{' '}
              <span className="font-medium text-white">Challenge 25</span> photo ID checks on
              delivery.
            </div>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={handleConfirm}
                className="flex-1 cursor-pointer rounded-lg bg-[#0F766E] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0D9488] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2DD4BF] whitespace-nowrap"
              >
                I am 18 or older
              </button>
              <button
                type="button"
                onClick={handleExit}
                className="cursor-pointer rounded-lg border border-[#2D3340] bg-transparent px-5 py-3 text-sm font-medium text-slate-300 transition-colors hover:border-slate-500 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-400 whitespace-nowrap"
              >
                Exit
              </button>
            </div>
          </>
        ) : (
          <div className="space-y-4">
            <div className="flex items-start gap-3 rounded-lg border border-amber-500/30 bg-amber-950/30 p-4 text-sm text-amber-100">
              <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" aria-hidden="true" />
              <p>
                Access is restricted to adults aged 18 and over under United Kingdom law. You have
                elected not to enter U Vape Cart.
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <a
                href="https://www.nhs.uk/better-health/quit-smoking/"
                rel="noopener noreferrer"
                className="text-sm font-medium text-[#2DD4BF] underline underline-offset-4 hover:text-white"
              >
                Visit NHS Better Health
              </a>
              <button
                type="button"
                onClick={() => setStatus('pending')}
                className="cursor-pointer rounded-lg border border-[#2D3340] px-4 py-2 text-xs font-medium text-slate-300 hover:text-white"
              >
                Re-verify age
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
