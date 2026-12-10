import React, { useEffect, useRef } from 'react';
import { Check, ChevronLeft, ChevronRight } from 'lucide-react';
import { PATTERN_STAGES } from '../data/stages';
import { SakugaTooltip } from './SakugaControls';

interface StageJumpBarProps {
  activeStageId: number;
  completedSet: Set<number>;
  onJumpToStage: (stageId: number) => void;
}

export const StageJumpBar: React.FC<StageJumpBarProps> = ({
  activeStageId,
  completedSet,
  onJumpToStage,
}) => {
  const buttonRefs = useRef<Record<number, HTMLButtonElement | null>>({});

  useEffect(() => {
    const activeBtn = buttonRefs.current[activeStageId];
    if (activeBtn) {
      activeBtn.scrollIntoView({
        behavior: 'smooth',
        inline: 'nearest',
        block: 'nearest',
      });
    }
  }, [activeStageId]);

  const canPrev = activeStageId > 1;
  const canNext = activeStageId < PATTERN_STAGES.length;

  return (
    <nav
      aria-label="Pattern stage jump bar"
      className="relative z-30 h-[70px] bg-white border-t-2 border-[#1D1A4A] px-3 md:px-5 flex items-center gap-3 shrink-0 overflow-visible"
    >
      {/* Left Stage Prev/Next Stepper (provides safe left margin so tooltip bubble never overflows left screen edge) */}
      <div className="flex items-center gap-1.5 shrink-0">
        <button
          type="button"
          onClick={() => canPrev && onJumpToStage(activeStageId - 1)}
          disabled={!canPrev}
          className="sakuga-btn h-9 w-9 bg-white text-[#1D1A4A] hover:bg-[#EEF2FF] disabled:bg-[#F1F5F9] disabled:text-[#94A3B8] flex items-center justify-center rounded-none cursor-pointer disabled:cursor-not-allowed"
          aria-label="Previous stage"
          title="Previous stage"
        >
          <ChevronLeft className="w-4 h-4" strokeWidth={2.75} />
        </button>
        <button
          type="button"
          onClick={() => canNext && onJumpToStage(activeStageId + 1)}
          disabled={!canNext}
          className="sakuga-btn h-9 w-9 bg-white text-[#1D1A4A] hover:bg-[#EEF2FF] disabled:bg-[#F1F5F9] disabled:text-[#94A3B8] flex items-center justify-center rounded-none cursor-pointer disabled:cursor-not-allowed"
          aria-label="Next stage"
          title="Next stage"
        >
          <ChevronRight className="w-4 h-4" strokeWidth={2.75} />
        </button>
      </div>

      {/* Official Sakuga Tooltip safely inset from left edge */}
      <div className="sakuga-tooltip-slot shrink-0 pl-2 pr-3 border-r-2 border-[#E4E3F8]">
        <SakugaTooltip
          label="Map Controls"
          text="Drag or scroll across all 12 chapters. Open Prerequisites on any stage first, then click any problem for its story, approaches, hint, and 20m/30m timer."
        />
      </div>

      {/* Scrollable 12-Stage Sharp Jump Strip (Per-Stage Status Only, Zero Global Score) */}
      <div className="flex-1 flex items-center gap-2 overflow-x-auto no-scrollbar py-1.5">
        {PATTERN_STAGES.map((stage) => {
          const solved = stage.problems.filter((p) => completedSet.has(p.id)).length;
          const total = stage.problems.length;
          const isCleared = solved === total;
          const isActive = stage.id === activeStageId;

          return (
            <button
              key={stage.id}
              ref={(el) => {
                buttonRefs.current[stage.id] = el;
              }}
              type="button"
              onClick={() => onJumpToStage(stage.id)}
              className="sakuga-btn shrink-0 inline-flex items-center gap-2 px-2.5 py-1.5 rounded-none whitespace-nowrap cursor-pointer"
              style={{
                backgroundColor: isActive ? stage.theme.skyBg : '#FFFFFF',
                borderColor: '#1D1A4A',
                boxShadow: isActive
                  ? `4px 4px 0 ${stage.theme.primary}`
                  : `3px 3px 0 ${stage.theme.softShadow}`,
              }}
              aria-current={isActive ? 'step' : undefined}
              title={`Stage ${stage.code}: ${stage.name}`}
            >
              <span
                className="font-display italic text-xs px-1.5 py-0.5 border border-[#1D1A4A] rounded-none leading-none"
                style={{
                  backgroundColor: stage.theme.primary,
                  color: stage.theme.onPrimary,
                }}
              >
                {stage.code}
              </span>

              <span className="text-xs font-extrabold text-[#1D1A4A]">
                {stage.shortName}
              </span>

              {isCleared && (
                <span className="inline-flex items-center justify-center w-5 h-5 bg-[#FF4F9A] text-white border border-[#1D1A4A] rounded-none">
                  <Check className="w-3 h-3" strokeWidth={3.25} />
                </span>
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
};
