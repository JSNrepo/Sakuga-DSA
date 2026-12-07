import React, { useEffect, useState } from 'react';
import { ArrowRight, Building2, ExternalLink, Lock, X } from 'lucide-react';
import type { PatternStage, ProblemNode } from '../types';
import { DIFFICULTY_STYLES } from '../data/stages';
import { SakugaButton, SakugaCheckbox } from './SakugaControls';
import { sakugaSound } from '../utils/sakugaSound';

interface NodeInspectorProps {
  problem: ProblemNode | null;
  stage: PatternStage | null;
  isCompleted: boolean;
  isUnlocked: boolean;
  previousProblem: ProblemNode | null;
  nextProblem: ProblemNode | null;
  onClose: () => void;
  onToggleComplete: (problem: ProblemNode) => void;
  onEnableFreeSkip: () => void;
  onInspectProblem: (problem: ProblemNode) => void;
}

export const NodeInspector: React.FC<NodeInspectorProps> = ({
  problem,
  stage,
  isCompleted,
  isUnlocked,
  previousProblem,
  nextProblem,
  onClose,
  onToggleComplete,
  onEnableFreeSkip,
  onInspectProblem,
}) => {
  const [doneTrigger, setDoneTrigger] = useState(false);

  useEffect(() => {
    if (!problem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [problem, onClose]);

  useEffect(() => {
    setDoneTrigger(false);
  }, [problem?.id]);

  if (!problem || !stage) return null;

  const diffStyle = DIFFICULTY_STYLES[problem.difficulty];

  const handleMarkClick = () => {
    const becomingComplete = !isCompleted;
    onToggleComplete(problem);
    if (becomingComplete) {
      setDoneTrigger(false);
      window.setTimeout(() => setDoneTrigger(true), 10);
    }
  };

  return (
    <aside
      aria-label={`Problem details for ${problem.title}`}
      className="fixed right-4 md:right-6 top-[78px] z-[80] w-[396px] max-w-[calc(100vw-32px)] max-h-[calc(100vh-164px)] bg-white border-[2.5px] border-[#1D1A4A] rounded-none overflow-visible"
      style={
        {
          boxShadow: `8px 8px 0 ${stage.theme.softShadow}`,
          '--sk-pri': stage.theme.primary,
          '--sk-fill': stage.theme.primary,
          '--sk-acc': '#FF4F9A',
          '--sk-tick': stage.theme.primary,
          '--sk-ink': '#1D1A4A',
          '--sk-soft': stage.theme.softShadow,
          '--sk-card': '#FFFFFF',
          '--sk-on-pri': stage.theme.onPrimary,
          '--sk-r': '0px',
          '--sk-sh': `4px 4px 0 ${stage.theme.softShadow}`,
          '--sk-btn-sh': `4px 4px 0 ${stage.theme.softShadow}`,
          '--sk-alt-sh': `4px 4px 0 ${stage.theme.softShadow}`,
        } as React.CSSProperties
      }
    >
      {/* Sharp Solid Stage Header Band */}
      <div
        className="px-4 py-3 border-b-[2.5px] border-[#1D1A4A] flex items-center justify-between gap-3"
        style={{
          backgroundColor: stage.theme.primary,
          color: stage.theme.onPrimary,
        }}
      >
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="font-display italic text-xs px-2 py-0.5 bg-white text-[#1D1A4A] border-2 border-[#1D1A4A] rounded-none shrink-0">
            {stage.code}
          </span>
          <span className="font-extrabold text-sm truncate pr-1">{stage.name}</span>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="w-8 h-8 bg-white text-[#1D1A4A] border-2 border-[#1D1A4A] rounded-none flex items-center justify-center shrink-0 hover:bg-[#F5F3FF] cursor-pointer"
          aria-label="Close problem inspector"
        >
          <X className="w-4 h-4" strokeWidth={2.75} />
        </button>
      </div>

      {/* Main Inspector Body */}
      <div className="p-5 overflow-visible bg-white">
        {/* Clean Metadata Strip */}
        <div className="flex flex-wrap items-center gap-2 text-xs font-extrabold text-[#1D1A4A]">
          <span className="font-mono-num">LC #{problem.lcNumber}</span>
          <span aria-hidden="true" className="text-[#8580B0]">·</span>
          <span
            className="px-2 py-0.5 border-2 border-[#1D1A4A] rounded-none leading-none"
            style={{
              backgroundColor: diffStyle.bg,
              color: diffStyle.text,
            }}
          >
            {diffStyle.label}
          </span>
          {problem.isPremium && (
            <>
              <span aria-hidden="true" className="text-[#8580B0]">·</span>
              <span className="text-[#B45309]">Premium</span>
            </>
          )}
        </div>

        {/* Problem Title */}
        <h3 className="mt-2.5 font-display italic text-xl sm:text-2xl text-[#1D1A4A] leading-snug pr-1">
          {problem.title}
        </h3>

        {/* Top Companies Block */}
        <div className="mt-3.5 p-3 bg-[#F7F7FF] border-2 border-[#1D1A4A] rounded-none">
          <div className="flex items-center gap-2 text-xs font-extrabold text-[#1D1A4A]">
            <Building2 className="w-4 h-4 shrink-0 text-[#5B5AF7]" strokeWidth={2.5} />
            <span>Top Companies</span>
          </div>
          <p className="mt-1.5 text-xs sm:text-sm font-bold text-[#1D1A4A] leading-relaxed">
            {problem.companies.join('  ·  ')}
          </p>
        </div>

        {/* Unlocked vs Locked Action Zone */}
        {isUnlocked ? (
          <div className="mt-4 space-y-3.5 overflow-visible">
            {/* Single-Tick Official Sakuga Checkbox */}
            <div className="flex items-center px-3.5 py-2.5 bg-white border-2 border-[#1D1A4A] rounded-none overflow-visible">
              <SakugaCheckbox
                checked={isCompleted}
                onChange={() => onToggleComplete(problem)}
              >
                <span className="font-extrabold text-sm text-[#1D1A4A]">
                  {isCompleted ? 'Solved' : 'Mark Completed'}
                </span>
              </SakugaCheckbox>
            </div>

            {/* Official Sakuga VFX Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-1 overflow-visible">
              <a
                href={problem.url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => sakugaSound.playExternalLink()}
                className="inline-block no-underline overflow-visible"
              >
                <SakugaButton variant="secondary">
                  <span className="inline-flex items-center gap-1.5">
                    <span>Solve on LeetCode</span>
                    <ExternalLink className="w-4 h-4 inline" strokeWidth={2.5} />
                  </span>
                </SakugaButton>
              </a>

              <SakugaButton
                variant="primary"
                showDone={doneTrigger}
                onClick={handleMarkClick}
              >
                {isCompleted ? 'Mark Unsolved' : 'Complete Node'}
              </SakugaButton>
            </div>

            {/* Quick Step to Next Problem */}
            {nextProblem && (
              <div className="pt-3 border-t-2 border-[#E4E3F8] flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-[#6C6799] truncate">
                  Next: LC {nextProblem.lcNumber} {nextProblem.shortTitle}
                </span>
                <button
                  type="button"
                  onClick={() => onInspectProblem(nextProblem)}
                  className="sakuga-btn px-2.5 py-1.5 bg-white text-[#1D1A4A] text-xs font-extrabold inline-flex items-center gap-1 shrink-0 cursor-pointer"
                >
                  <span>Inspect</span>
                  <ArrowRight className="w-3.5 h-3.5" strokeWidth={2.5} />
                </button>
              </div>
            )}
          </div>
        ) : (
          <div className="mt-4 space-y-3.5 overflow-visible">
            <div className="p-3 bg-[#F7F7FF] border-2 border-[#1D1A4A] rounded-none flex items-start gap-3">
              <Lock className="w-4 h-4 shrink-0 text-[#5B5AF7] mt-0.5" strokeWidth={2.5} />
              <div className="text-xs font-bold text-[#1D1A4A] leading-relaxed">
                {previousProblem ? (
                  <>
                    Complete <strong>LC {previousProblem.lcNumber} {previousProblem.shortTitle}</strong> first to unlock this path node, or enable Free-Skip mode to open all 50 nodes immediately.
                  </>
                ) : (
                  <>Turn on Free-Skip mode to open this node immediately.</>
                )}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 overflow-visible">
              {previousProblem && (
                <button
                  type="button"
                  onClick={() => onInspectProblem(previousProblem)}
                  className="sakuga-btn px-3.5 py-2.5 bg-white text-[#1D1A4A] text-xs font-extrabold cursor-pointer"
                >
                  Go to LC {previousProblem.lcNumber}
                </button>
              )}
              <SakugaButton variant="primary" onClick={onEnableFreeSkip}>
                Enable Free-Skip
              </SakugaButton>
            </div>
          </div>
        )}
      </div>
    </aside>
  );
};
