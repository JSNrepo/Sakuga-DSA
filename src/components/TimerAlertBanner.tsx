import React from 'react';
import { BellRing, RotateCcw, X } from 'lucide-react';
import type { ProblemNode } from '../types';

interface TimerAlertBannerProps {
  problem: ProblemNode | null;
  onOpenProblem: (problem: ProblemNode) => void;
  onRestartTimer: (problem: ProblemNode) => void;
  onDismiss: () => void;
}

export const TimerAlertBanner: React.FC<TimerAlertBannerProps> = ({
  problem,
  onOpenProblem,
  onRestartTimer,
  onDismiss,
}) => {
  if (!problem) return null;

  return (
    <div
      role="alert"
      aria-live="assertive"
      className="fixed top-[74px] left-1/2 -translate-x-1/2 z-[95] w-[min(640px,calc(100vw-24px))] bg-white border-[2.5px] border-[#1D1A4A] rounded-none"
      style={{ boxShadow: '6px 6px 0 #FF4F9A' }}
    >
      <div className="bg-[#FF4F9A] text-white px-4 py-2 border-b-2 border-[#1D1A4A] flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 min-w-0">
          <BellRing className="w-4 h-4 shrink-0" strokeWidth={2.75} />
          <span className="font-display italic text-sm tracking-tight truncate">
            Time&apos;s Up — Go Watch a Tutorial!
          </span>
        </div>
        <button
          type="button"
          onClick={onDismiss}
          className="w-6 h-6 bg-white text-[#1D1A4A] border-2 border-[#1D1A4A] rounded-none flex items-center justify-center shrink-0 hover:bg-[#FFF1F7] cursor-pointer"
          aria-label="Dismiss timer alert"
        >
          <X className="w-3.5 h-3.5" strokeWidth={2.75} />
        </button>
      </div>

      <div className="px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white">
        <p className="text-xs sm:text-sm font-bold text-[#1D1A4A] leading-snug">
          You gave <span className="font-mono-num font-extrabold">LC #{problem.lcNumber}</span>{' '}
          ({problem.title}) a solid think. Step back and go watch a tutorial now to unlock the aha moment.
        </p>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => onOpenProblem(problem)}
            className="sakuga-btn px-3 py-1.5 bg-[#5B5AF7] text-white text-xs font-extrabold whitespace-nowrap cursor-pointer"
          >
            Inspect
          </button>
          <button
            type="button"
            onClick={() => onRestartTimer(problem)}
            className="sakuga-btn px-3 py-1.5 bg-white text-[#1D1A4A] text-xs font-extrabold inline-flex items-center gap-1 whitespace-nowrap cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" strokeWidth={2.5} />
            <span>Restart</span>
          </button>
          <button
            type="button"
            onClick={onDismiss}
            className="sakuga-btn px-3 py-1.5 bg-[#F7F7FF] text-[#1D1A4A] text-xs font-extrabold whitespace-nowrap cursor-pointer"
          >
            Got It
          </button>
        </div>
      </div>
    </div>
  );
};
