import React, { useEffect } from 'react';
import { ArrowRight, Bookmark, Check, Trash2, X } from 'lucide-react';
import type { ProblemNode } from '../types';
import { DIFFICULTY_STYLES, PATTERN_STAGES } from '../data/stages';
import { PROBLEM_STUDY_GUIDES } from '../data/problemGuides';

interface RevisitDrawerProps {
  isOpen: boolean;
  revisitProblems: ProblemNode[];
  completedSet: Set<number>;
  onClose: () => void;
  onJumpToProblem: (problem: ProblemNode) => void;
  onRemoveRevisit: (problemId: number) => void;
}

export const RevisitDrawer: React.FC<RevisitDrawerProps> = ({
  isOpen,
  revisitProblems,
  completedSet,
  onClose,
  onJumpToProblem,
  onRemoveRevisit,
}) => {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <aside
      aria-label="Spaced repetition revisit queue"
      className="fixed right-4 md:right-6 top-[76px] z-[80] w-[420px] max-w-[calc(100vw-32px)] max-h-[calc(100vh-160px)] flex flex-col bg-white border-[2.5px] border-[#1D1A4A] rounded-none"
      style={{ boxShadow: '8px 8px 0 #FF4F9A' }}
    >
      {/* Header Band */}
      <div className="px-4 py-3 bg-[#1D1A4A] text-white border-b-[2.5px] border-[#1D1A4A] flex items-center justify-between gap-3 shrink-0">
        <div className="flex items-center gap-2 min-w-0">
          <Bookmark className="w-4 h-4 text-[#FF4F9A] shrink-0" strokeWidth={2.75} />
          <span className="font-display italic text-sm tracking-tight truncate">
            Revisit Queue ({revisitProblems.length})
          </span>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="w-8 h-8 bg-white text-[#1D1A4A] border-2 border-[#1D1A4A] rounded-none flex items-center justify-center shrink-0 hover:bg-[#F5F3FF] cursor-pointer"
          aria-label="Close revisit queue"
        >
          <X className="w-4 h-4" strokeWidth={2.75} />
        </button>
      </div>

      {/* Body */}
      <div className="flex-1 overflow-y-auto bg-white">
        {revisitProblems.length === 0 ? (
          <div className="p-6 text-center">
            <div className="w-11 h-11 mx-auto bg-[#F7F7FF] border-2 border-[#1D1A4A] flex items-center justify-center">
              <Bookmark className="w-5 h-5 text-[#5B5AF7]" strokeWidth={2.5} />
            </div>
            <h3 className="mt-3 font-display italic text-base text-[#1D1A4A]">
              No problems flagged yet
            </h3>
            <p className="mt-1.5 text-xs font-semibold text-[#6C6799] leading-relaxed">
              Whenever a problem took a tutorial or felt tricky, click{' '}
              <strong className="text-[#1D1A4A]">Mark for Revisit</strong> inside its inspector.
              Re-solving it 2–3 days later locks the pattern into long-term memory.
            </p>
          </div>
        ) : (
          <div className="divide-y-2 divide-[#E6E5FA]">
            {revisitProblems.map((problem) => {
              const stage = PATTERN_STAGES[problem.stageId - 1];
              const guide = PROBLEM_STUDY_GUIDES[problem.id];
              const diffStyle = DIFFICULTY_STYLES[problem.difficulty];
              const isSolved = completedSet.has(problem.id);

              return (
                <div key={problem.id} className="p-4 hover:bg-[#FAF9FF] transition-colors">
                  <div className="flex items-center justify-between gap-2 text-xs font-extrabold text-[#6C6799]">
                    <div className="flex items-center gap-2 min-w-0">
                      <span
                        className="font-display italic px-1.5 py-0.5 border border-[#1D1A4A] rounded-none text-[11px] shrink-0"
                        style={{
                          backgroundColor: stage?.theme.primary ?? '#5B5AF7',
                          color: '#FFFFFF',
                        }}
                      >
                        {stage?.code}
                      </span>
                      <span className="font-mono-num text-[#1D1A4A]">LC #{problem.lcNumber}</span>
                      <span aria-hidden="true">·</span>
                      <span style={{ color: diffStyle.text }}>{diffStyle.label}</span>
                      {isSolved && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="inline-flex items-center gap-0.5 text-[#059669]">
                            <Check className="w-3 h-3" strokeWidth={3} />
                            <span>Solved</span>
                          </span>
                        </>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => onRemoveRevisit(problem.id)}
                      className="p-1 text-[#6C6799] hover:text-[#E11D48] cursor-pointer"
                      aria-label={`Remove LC ${problem.lcNumber} from revisit queue`}
                      title="Remove from revisit queue"
                    >
                      <Trash2 className="w-3.5 h-3.5" strokeWidth={2.5} />
                    </button>
                  </div>

                  <h4 className="mt-1.5 text-sm font-extrabold text-[#1D1A4A] leading-snug">
                    {problem.title}
                  </h4>

                  {guide && (
                    <p className="mt-0.5 text-xs font-semibold text-[#6C6799] truncate">
                      {guide.story.episodeTitle}
                    </p>
                  )}

                  <div className="mt-2.5 flex items-center justify-between gap-2">
                    <span className="text-[11px] font-bold text-[#6C6799] truncate">
                      {stage?.name}
                    </span>
                    <button
                      type="button"
                      onClick={() => onJumpToProblem(problem)}
                      className="sakuga-btn px-2.5 py-1 bg-white text-[#1D1A4A] text-xs font-extrabold inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>Open</span>
                      <ArrowRight className="w-3.5 h-3.5" strokeWidth={2.5} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </aside>
  );
};
