import React from 'react';
import { X } from 'lucide-react';

interface HowToPlayModalProps {
  isOpen: boolean;
  onClose: () => void;
  onResetDemoBalance: () => void;
}

export const HowToPlayModal: React.FC<HowToPlayModalProps> = ({
  isOpen,
  onClose,
  onResetDemoBalance,
}) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="how-to-play-title"
    >
      <div className="w-full max-w-lg rounded-xl bg-[#141822] border border-white/15 shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
          <h2 id="how-to-play-title" className="text-base font-bold text-white">
            How to Play Aviator
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close rules modal"
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 flex flex-col gap-4 text-sm text-slate-300 leading-relaxed">
          <div className="flex gap-3">
            <span className="font-mono-tabular text-xs font-bold text-rose-400 pt-0.5 shrink-0">
              01.
            </span>
            <div>
              <strong className="text-white block mb-0.5">Place One or Two Bets</strong>
              Choose your stake on Bet Panel 1, Bet Panel 2, or both before takeoff. You can also
              queue a bet mid-flight for the next round.
            </div>
          </div>

          <div className="flex gap-3">
            <span className="font-mono-tabular text-xs font-bold text-rose-400 pt-0.5 shrink-0">
              02.
            </span>
            <div>
              <strong className="text-white block mb-0.5">Watch the Multiplier Climb</strong>
              As the aircraft ascends, the multiplier increases from 1.00x upward. Your live
              payout equals your stake multiplied by the current multiplier.
            </div>
          </div>

          <div className="flex gap-3">
            <span className="font-mono-tabular text-xs font-bold text-rose-400 pt-0.5 shrink-0">
              03.
            </span>
            <div>
              <strong className="text-white block mb-0.5">Cash Out Before It Flies Away</strong>
              Click Cash Out before the plane flies away to lock in your winnings. Use Auto mode
              to automatically place bets or cash out at a target multiplier.
            </div>
          </div>

          <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs text-slate-400">
              Simulated practice balance stored locally in your browser.
            </span>
            <div className="flex items-center gap-2">
              <a
                href="/aviator.html"
                download="aviator-game.html"
                className="px-3.5 py-2 rounded-lg bg-[#1E2433] hover:bg-[#272F42] border border-white/10 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-colors"
              >
                Download HTML
              </a>
              <button
                type="button"
                onClick={() => {
                  onResetDemoBalance();
                  onClose();
                }}
                className="px-3.5 py-2 rounded-lg bg-[#1E2433] hover:bg-[#272F42] border border-white/10 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-colors cursor-pointer"
              >
                Reset to ₹5,000
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
