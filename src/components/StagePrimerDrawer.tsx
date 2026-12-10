import React, { useEffect } from 'react';
import { ArrowRight, BookOpen, Check, Compass, Sparkles, X, Zap } from 'lucide-react';
import type { PatternStage, ProblemNode } from '../types';
import { STAGE_STUDY_GUIDES } from '../data/stageGuides';

interface StagePrimerDrawerProps {
  stage: PatternStage | null;
  learnedConceptSet: Set<string>;
  returnProblem: ProblemNode | null;
  onToggleConcept: (conceptId: string) => void;
  onClose: () => void;
  onOpenProblem: (problem: ProblemNode) => void;
}

export const StagePrimerDrawer: React.FC<StagePrimerDrawerProps> = ({
  stage,
  learnedConceptSet,
  returnProblem,
  onToggleConcept,
  onClose,
  onOpenProblem,
}) => {
  useEffect(() => {
    if (!stage) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [stage, onClose]);

  if (!stage) return null;
  const guide = STAGE_STUDY_GUIDES[stage.id];
  if (!guide) return null;

  const learnedCount = guide.prerequisites.filter((p) => learnedConceptSet.has(p.id)).length;
  const totalConcepts = guide.prerequisites.length;
  const targetProblem = returnProblem ?? stage.problems[0] ?? null;

  return (
    <aside
      aria-label={`Stage ${stage.code} beginner prerequisites and story prologue`}
      className="fixed right-4 md:right-6 top-[76px] z-[80] w-[444px] max-w-[calc(100vw-32px)] max-h-[calc(100vh-160px)] flex flex-col bg-white border-[2.5px] border-[#1D1A4A] rounded-none"
      style={{ boxShadow: `8px 8px 0 ${stage.theme.softShadow}` }}
    >
      {/* Fixed Sharp Stage Header Band */}
      <div
        className="px-4 py-3 border-b-[2.5px] border-[#1D1A4A] flex items-center justify-between gap-3 shrink-0"
        style={{
          backgroundColor: stage.theme.primary,
          color: stage.theme.onPrimary,
        }}
      >
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="font-display italic text-xs px-2 py-0.5 bg-white text-[#1D1A4A] border-2 border-[#1D1A4A] rounded-none shrink-0">
            {stage.code}
          </span>
          <div className="min-w-0">
            <span className="font-extrabold text-sm block truncate pr-1">
              {stage.name}
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="w-8 h-8 bg-white text-[#1D1A4A] border-2 border-[#1D1A4A] rounded-none flex items-center justify-center shrink-0 hover:bg-[#F5F3FF] cursor-pointer"
          aria-label="Close stage prerequisites"
        >
          <X className="w-4 h-4" strokeWidth={2.75} />
        </button>
      </div>

      {/* Scrollable Beginner Primer Body */}
      <div className="flex-1 overflow-y-auto bg-white divide-y-2 divide-[#E6E5FA]">
        {/* Chapter Story Prologue */}
        <section className="p-4 sm:p-5 bg-[#F8F8FF]">
          <div className="flex items-center gap-2 text-xs font-extrabold text-[#5B5AF7]">
            <Sparkles className="w-3.5 h-3.5 shrink-0" strokeWidth={2.5} />
            <span>{guide.chapterTitle}</span>
          </div>
          <p className="mt-2 text-sm font-semibold text-[#1D1A4A] leading-relaxed">
            {guide.storyPrologue}
          </p>

          <div className="mt-3 pt-2.5 border-t border-[#DCD9FA] flex items-start gap-2 text-xs font-bold text-[#1D1A4A]">
            <Zap className="w-4 h-4 shrink-0 text-[#FF4F9A] mt-0.5" strokeWidth={2.5} />
            <span>
              <strong className="font-extrabold">Why learn this:</strong> {guide.speedUpgrade}
            </span>
          </div>
        </section>

        {/* Ground-Up Beginner Prerequisites Checklist */}
        <section className="p-4 sm:p-5">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-[#5B5AF7] shrink-0" strokeWidth={2.5} />
              <h3 className="font-display italic text-sm sm:text-base text-[#1D1A4A]">
                Learn First (Zero-to-One Basics)
              </h3>
            </div>
            <span className="font-mono-num text-xs font-extrabold text-[#6C6799] whitespace-nowrap">
              {learnedCount}/{totalConcepts} read
            </span>
          </div>

          <p className="mt-1 text-xs font-semibold text-[#6C6799]">
            Check off each concept before attempting this chapter&apos;s problems.
          </p>

          <div className="mt-3.5 space-y-3.5">
            {guide.prerequisites.map((concept, idx) => {
              const checked = learnedConceptSet.has(concept.id);
              return (
                <div
                  key={concept.id}
                  className={`pb-3.5 ${
                    idx < guide.prerequisites.length - 1 ? 'border-b border-[#ECEBFC]' : ''
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => onToggleConcept(concept.id)}
                    className="w-full text-left flex items-start gap-3 group cursor-pointer"
                    aria-pressed={checked}
                  >
                    <span
                      className="mt-0.5 w-5 h-5 border-2 border-[#1D1A4A] rounded-none flex items-center justify-center shrink-0 transition-colors"
                      style={{
                        backgroundColor: checked ? stage.theme.primary : '#FFFFFF',
                        color: '#FFFFFF',
                      }}
                    >
                      {checked && <Check className="w-3.5 h-3.5" strokeWidth={3.25} />}
                    </span>
                    <div className="min-w-0 flex-1">
                      <span
                        className={`text-sm font-extrabold block leading-snug ${
                          checked ? 'text-[#6C6799] line-through' : 'text-[#1D1A4A]'
                        }`}
                      >
                        {idx + 1}. {concept.title}
                      </span>
                      <p className="mt-1 text-xs font-semibold text-[#5B5AF7] leading-relaxed">
                        Analogy: {concept.analogy}
                      </p>
                      <p className="mt-1 text-xs font-medium text-[#1D1A4A] leading-relaxed">
                        {concept.explanation}
                      </p>
                    </div>
                  </button>
                </div>
              );
            })}
          </div>
        </section>

        {/* Interview Pattern Recognition Triggers */}
        <section className="p-4 sm:p-5">
          <div className="flex items-center gap-2">
            <Compass className="w-4 h-4 text-[#FF4F9A] shrink-0" strokeWidth={2.5} />
            <h3 className="font-display italic text-sm sm:text-base text-[#1D1A4A]">
              How to Spot This Pattern in Interviews
            </h3>
          </div>

          <div className="mt-3 space-y-2.5">
            {guide.triggers.map((trigger, i) => (
              <div
                key={i}
                className="p-3 bg-[#F7F7FF] border border-[#D4D3F5] rounded-none"
              >
                <div className="text-xs font-extrabold text-[#6C6799]">
                  When the prompt says:
                </div>
                <div className="mt-0.5 text-xs sm:text-sm font-bold text-[#1D1A4A] leading-snug">
                  {trigger.cue}
                </div>
                <div className="mt-1.5 text-xs font-bold text-[#1D1A4A] leading-snug">
                  <span style={{ color: stage.theme.primary }} className="font-extrabold">
                    Reach for:{' '}
                  </span>
                  {trigger.action}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Fixed Bottom Action Bar */}
      {targetProblem && (
        <div className="px-4 py-3 bg-[#F7F7FF] border-t-2 border-[#1D1A4A] flex items-center justify-between gap-3 shrink-0">
          <span className="text-xs font-bold text-[#6C6799] truncate">
            {returnProblem
              ? `Return to LC #${returnProblem.lcNumber}`
              : `First up: LC #${targetProblem.lcNumber} ${targetProblem.shortTitle}`}
          </span>
          <button
            type="button"
            onClick={() => onOpenProblem(targetProblem)}
            className="sakuga-btn px-3.5 py-2 text-xs font-extrabold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
            style={{
              backgroundColor: stage.theme.primary,
              color: stage.theme.onPrimary,
              boxShadow: `3px 3px 0 ${stage.theme.softShadow}`,
            }}
          >
            <span>{returnProblem ? 'Back to Problem' : 'Start First Problem'}</span>
            <ArrowRight className="w-3.5 h-3.5" strokeWidth={2.75} />
          </button>
        </div>
      )}
    </aside>
  );
};
