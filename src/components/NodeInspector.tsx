import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Bell,
  BellOff,
  Bookmark,
  BookOpen,
  Building2,
  Check,
  Clock,
  ExternalLink,
  Eye,
  EyeOff,
  Lightbulb,
  Lock,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  X,
  Zap,
} from 'lucide-react';
import type { ActiveTimerState, PatternStage, ProblemNode } from '../types';
import { DIFFICULTY_STYLES, PROBLEM_BY_ID } from '../data/stages';
import { PROBLEM_STUDY_GUIDES } from '../data/problemGuides';
import { SakugaButton, SakugaCheckbox } from './SakugaControls';
import { sakugaSound } from '../utils/sakugaSound';
import {
  type BrowserNotificationState,
  formatTimerSeconds,
  getDefaultTimerSeconds,
} from '../utils/notifications';

interface NodeInspectorProps {
  problem: ProblemNode | null;
  stage: PatternStage | null;
  completedSet: Set<number>;
  isCompleted: boolean;
  isRevisit: boolean;
  isUnlocked: boolean;
  previousProblem: ProblemNode | null;
  nextProblem: ProblemNode | null;
  activeTimer: ActiveTimerState | null;
  notificationState: BrowserNotificationState;
  onClose: () => void;
  onToggleComplete: (problem: ProblemNode) => void;
  onToggleRevisit: (problem: ProblemNode) => void;
  onEnableFreeSkip: () => void;
  onInspectProblem: (problem: ProblemNode) => void;
  onOpenStagePrimer: (stageId: number, fromProblemId: number) => void;
  onStartTimer: (problem: ProblemNode) => void;
  onPauseTimer: () => void;
  onResumeTimer: () => void;
  onResetTimer: (problem: ProblemNode) => void;
  onClearTimer: () => void;
  onRequestNotifications: () => void;
}

export const NodeInspector: React.FC<NodeInspectorProps> = ({
  problem,
  stage,
  completedSet,
  isCompleted,
  isRevisit,
  isUnlocked,
  previousProblem,
  nextProblem,
  activeTimer,
  notificationState,
  onClose,
  onToggleComplete,
  onToggleRevisit,
  onEnableFreeSkip,
  onInspectProblem,
  onOpenStagePrimer,
  onStartTimer,
  onPauseTimer,
  onResumeTimer,
  onResetTimer,
  onClearTimer,
  onRequestNotifications,
}) => {
  const [doneTrigger, setDoneTrigger] = useState(false);
  const [hintRevealed, setHintRevealed] = useState(false);

  useEffect(() => {
    if (!problem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [problem, onClose]);

  // Reset per-problem UI state whenever switching nodes so hints never leak
  useEffect(() => {
    setDoneTrigger(false);
    setHintRevealed(false);
  }, [problem?.id]);

  if (!problem || !stage) return null;

  const diffStyle = DIFFICULTY_STYLES[problem.difficulty];
  const guide = PROBLEM_STUDY_GUIDES[problem.id];
  const defaultDurationSec = getDefaultTimerSeconds(problem.difficulty, problem.isWarmup);
  const defaultMinutes = Math.round(defaultDurationSec / 60);

  const stageWarmups = stage.problems.filter((p) => p.isWarmup);
  const preparedMainProblems = problem.preparesForLc
    ? stage.problems.filter((p) => !p.isWarmup && problem.preparesForLc?.includes(p.lcNumber))
    : [];
  const clearedWarmupsCount = stageWarmups.filter((w) => completedSet.has(w.id)).length;

  const isThisProblemTimer = activeTimer?.problemId === problem.id;
  const otherTimerProblem =
    activeTimer && activeTimer.problemId !== problem.id
      ? PROBLEM_BY_ID.get(activeTimer.problemId) ?? null
      : null;

  const displayedSeconds = isThisProblemTimer ? activeTimer.remainingSec : defaultDurationSec;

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
      aria-label={`Problem study guide for ${problem.title}`}
      className="fixed right-4 md:right-6 top-[76px] z-[80] w-[444px] max-w-[calc(100vw-32px)] max-h-[calc(100vh-160px)] flex flex-col bg-white border-[2.5px] border-[#1D1A4A] rounded-none"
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
      {/* Fixed Sharp Stage Header Band */}
      <div
        className="px-4 py-2.5 border-b-[2.5px] border-[#1D1A4A] flex items-center justify-between gap-2 shrink-0"
        style={{
          backgroundColor: stage.theme.primary,
          color: stage.theme.onPrimary,
        }}
      >
        <div className="flex items-center gap-2 min-w-0">
          <span className="font-display italic text-xs px-2 py-0.5 bg-white text-[#1D1A4A] border-2 border-[#1D1A4A] rounded-none shrink-0">
            {stage.code}
          </span>
          <span className="font-extrabold text-xs sm:text-sm truncate">{stage.name}</span>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => onOpenStagePrimer(stage.id, problem.id)}
            className="h-8 px-2.5 bg-white text-[#1D1A4A] border-2 border-[#1D1A4A] rounded-none inline-flex items-center gap-1.5 text-xs font-extrabold hover:bg-[#F5F3FF] whitespace-nowrap cursor-pointer"
            title={`Open prerequisite concepts for ${stage.name}`}
          >
            <BookOpen className="w-3.5 h-3.5 text-[#5B5AF7] shrink-0" strokeWidth={2.5} />
            <span>Prerequisites</span>
          </button>

          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 bg-white text-[#1D1A4A] border-2 border-[#1D1A4A] rounded-none flex items-center justify-center shrink-0 hover:bg-[#F5F3FF] cursor-pointer"
            aria-label="Close problem inspector"
          >
            <X className="w-4 h-4" strokeWidth={2.75} />
          </button>
        </div>
      </div>

      {/* Scrollable Study Content Body */}
      <div className="flex-1 overflow-y-auto bg-white divide-y-2 divide-[#E6E5FA]">
        {/* Section 1: Problem Identity & Companies */}
        <section className="p-4 sm:p-5">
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
            {problem.isWarmup && (
              <>
                <span aria-hidden="true" className="text-[#8580B0]">·</span>
                <span className="inline-flex items-center gap-1 text-[#15803D]">
                  <Zap className="w-3 h-3 fill-[#22C55E] text-[#14532D]" strokeWidth={2.5} />
                  <span>Warm-Up Mini-Level</span>
                </span>
              </>
            )}
            {problem.isPremium && (
              <>
                <span aria-hidden="true" className="text-[#8580B0]">·</span>
                <span className="text-[#B45309]">Premium</span>
              </>
            )}
            {isRevisit && (
              <>
                <span aria-hidden="true" className="text-[#8580B0]">·</span>
                <span className="text-[#FF4F9A] inline-flex items-center gap-1">
                  <Bookmark className="w-3 h-3 fill-current" strokeWidth={2.5} />
                  <span>Revisit</span>
                </span>
              </>
            )}
          </div>

          <h3 className="mt-2 font-display italic text-xl text-[#1D1A4A] leading-snug pr-1">
            {problem.title}
          </h3>

          <div className="mt-2.5 flex items-start gap-2 text-xs font-bold text-[#6C6799]">
            <Building2 className="w-3.5 h-3.5 shrink-0 text-[#5B5AF7] mt-0.5" strokeWidth={2.5} />
            <span className="leading-relaxed text-[#1D1A4A]">
              {problem.companies.join('  ·  ')}
            </span>
          </div>
        </section>

        {/* Section 2: Serialized Story Episode */}
        {guide && (
          <section className="p-4 sm:p-5 bg-[#F8F8FF]">
            <div className="flex items-center gap-1.5 text-xs font-extrabold text-[#5B5AF7]">
              <Sparkles className="w-3.5 h-3.5 shrink-0" strokeWidth={2.5} />
              <span>{guide.story.episodeTitle}</span>
            </div>
            <p className="mt-1.5 text-xs sm:text-sm font-semibold text-[#1D1A4A] leading-relaxed">
              {guide.story.setup}
            </p>
            {isCompleted && (
              <div className="mt-2.5 pt-2 border-t border-[#DCD9FA] flex items-start gap-1.5 text-xs font-extrabold text-[#059669]">
                <Check className="w-3.5 h-3.5 shrink-0 mt-0.5" strokeWidth={3} />
                <span>{guide.story.victoryBeat}</span>
              </div>
            )}

            {/* Direct Bridge Between Easy Warm-Ups and Main Chapter Problems */}
            {problem.isWarmup && preparedMainProblems.length > 0 && (
              <div className="mt-3 pt-2.5 border-t border-[#DCD9FA]">
                <div className="text-[11px] font-extrabold text-[#6C6799]">
                  Builds muscle memory directly for:
                </div>
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  {preparedMainProblems.map((target) => (
                    <button
                      key={target.id}
                      type="button"
                      onClick={() => onInspectProblem(target)}
                      className="sakuga-btn px-2 py-1 bg-white text-[#1D1A4A] text-[11px] font-extrabold inline-flex items-center gap-1 whitespace-nowrap cursor-pointer"
                    >
                      <span className="font-mono-num text-[#5B5AF7]">LC #{target.lcNumber}</span>
                      <span>{target.shortTitle}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {!problem.isWarmup && stageWarmups.length > 0 && (
              <div className="mt-3 pt-2.5 border-t border-[#DCD9FA]">
                <div className="flex items-center justify-between gap-2 text-[11px] font-extrabold text-[#6C6799]">
                  <span>Chapter Warm-Ups ({clearedWarmupsCount}/{stageWarmups.length} cleared)</span>
                  <span className="text-[#15803D]">Quick wins first</span>
                </div>
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  {stageWarmups.map((w) => {
                    const done = completedSet.has(w.id);
                    return (
                      <button
                        key={w.id}
                        type="button"
                        onClick={() => onInspectProblem(w)}
                        className="sakuga-btn px-2 py-1 text-[11px] font-extrabold inline-flex items-center gap-1 whitespace-nowrap cursor-pointer"
                        style={{
                          backgroundColor: done ? '#DCFCE7' : '#FFFFFF',
                          color: '#1D1A4A',
                        }}
                      >
                        {done ? (
                          <Check className="w-3 h-3 text-[#15803D]" strokeWidth={3} />
                        ) : (
                          <Zap className="w-3 h-3 text-[#15803D]" strokeWidth={2.5} />
                        )}
                        <span className="font-mono-num">LC #{w.lcNumber}</span>
                        <span>{w.shortTitle}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </section>
        )}

        {/* Section 3: Unlocked Study Content OR Locked Message */}
        {isUnlocked ? (
          <>
            {/* Think Timer Panel (20m Easy/Med, 30m Hard + Browser Push Notifications) */}
            <section className="p-4 sm:p-5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#5B5AF7] shrink-0" strokeWidth={2.5} />
                  <h4 className="font-display italic text-sm text-[#1D1A4A]">
                    Aha-Moment Think Timer
                  </h4>
                </div>
                <span className="text-[11px] font-bold text-[#6C6799]">
                  {defaultMinutes}m{' '}
                  {problem.isWarmup
                    ? 'warm-up sprint'
                    : problem.difficulty === 'Hard'
                    ? 'Hard limit'
                    : 'focus cap'}
                </span>
              </div>

              <div className="mt-2.5 flex items-center justify-between gap-3">
                <div
                  className={`font-mono-num text-2xl font-extrabold tracking-tight ${
                    isThisProblemTimer && activeTimer.status === 'expired'
                      ? 'text-[#E11D48]'
                      : isThisProblemTimer && activeTimer.status === 'running'
                      ? 'text-[#5B5AF7]'
                      : 'text-[#1D1A4A]'
                  }`}
                >
                  {formatTimerSeconds(displayedSeconds)}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {isThisProblemTimer ? (
                    <>
                      {activeTimer.status === 'running' && (
                        <button
                          type="button"
                          onClick={onPauseTimer}
                          className="sakuga-btn px-3 py-1.5 bg-white text-[#1D1A4A] text-xs font-extrabold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
                        >
                          <Pause className="w-3.5 h-3.5" strokeWidth={2.5} />
                          <span>Pause</span>
                        </button>
                      )}
                      {activeTimer.status === 'paused' && (
                        <button
                          type="button"
                          onClick={onResumeTimer}
                          className="sakuga-btn px-3 py-1.5 text-white text-xs font-extrabold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
                          style={{ backgroundColor: stage.theme.primary }}
                        >
                          <Play className="w-3.5 h-3.5" strokeWidth={2.5} />
                          <span>Resume</span>
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => onResetTimer(problem)}
                        className="sakuga-btn px-2.5 py-1.5 bg-white text-[#1D1A4A] text-xs font-extrabold inline-flex items-center gap-1 whitespace-nowrap cursor-pointer"
                        title={`Reset timer to ${defaultMinutes}:00`}
                      >
                        <RotateCcw className="w-3.5 h-3.5" strokeWidth={2.5} />
                        <span>Reset</span>
                      </button>
                      <button
                        type="button"
                        onClick={onClearTimer}
                        className="sakuga-btn px-2.5 py-1.5 bg-[#F7F7FF] text-[#6C6799] hover:text-[#1D1A4A] text-xs font-extrabold whitespace-nowrap cursor-pointer"
                      >
                        Stop
                      </button>
                    </>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onStartTimer(problem)}
                      className="sakuga-btn px-3.5 py-1.5 text-white text-xs font-extrabold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
                      style={{
                        backgroundColor: stage.theme.primary,
                        boxShadow: `3px 3px 0 ${stage.theme.softShadow}`,
                      }}
                    >
                      <Play className="w-3.5 h-3.5" strokeWidth={2.75} />
                      <span>
                        {otherTimerProblem
                          ? `Switch Timer (${defaultMinutes}m)`
                          : `Start ${defaultMinutes}m Timer`}
                      </span>
                    </button>
                  )}
                </div>
              </div>

              {isThisProblemTimer && activeTimer.status === 'expired' && (
                <div className="mt-2.5 p-2.5 bg-[#FFF1F5] border-2 border-[#1D1A4A] text-xs font-extrabold text-[#9F1239]">
                  Time&apos;s up — stop spinning your wheels and go watch a tutorial to unlock the aha moment!
                </div>
              )}

              {otherTimerProblem && (
                <p className="mt-2 text-[11px] font-bold text-[#6C6799]">
                  Active timer is currently running on{' '}
                  <button
                    type="button"
                    onClick={() => onInspectProblem(otherTimerProblem)}
                    className="underline text-[#5B5AF7] hover:text-[#1D1A4A] cursor-pointer"
                  >
                    LC #{otherTimerProblem.lcNumber} {otherTimerProblem.shortTitle}
                  </button>
                  .
                </p>
              )}

              {/* Honest Browser Push Notification Status */}
              <div className="mt-2.5 flex items-center justify-between gap-2 text-[11px] font-bold text-[#6C6799]">
                <span className="inline-flex items-center gap-1.5 min-w-0">
                  {notificationState === 'granted' ? (
                    <>
                      <Bell className="w-3.5 h-3.5 text-[#059669] shrink-0" strokeWidth={2.5} />
                      <span className="text-[#059669]">
                        Browser push alerts ready (notifies across tabs &amp; minimized windows)
                      </span>
                    </>
                  ) : notificationState === 'denied' ? (
                    <>
                      <BellOff className="w-3.5 h-3.5 text-[#B45309] shrink-0" strokeWidth={2.5} />
                      <span>
                        Browser notifications blocked — enable in browser site settings for minimized alerts
                      </span>
                    </>
                  ) : notificationState === 'unsupported' ? (
                    <>
                      <BellOff className="w-3.5 h-3.5 text-[#6C6799] shrink-0" strokeWidth={2.5} />
                      <span>Tab alert &amp; chime active (OS push unavailable in this browser view)</span>
                    </>
                  ) : (
                    <>
                      <Bell className="w-3.5 h-3.5 text-[#5B5AF7] shrink-0" strokeWidth={2.5} />
                      <span>Starting timer requests browser push notifications for background alerts</span>
                    </>
                  )}
                </span>

                {notificationState === 'default' && (
                  <button
                    type="button"
                    onClick={onRequestNotifications}
                    className="text-[#5B5AF7] underline hover:text-[#1D1A4A] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Allow now
                  </button>
                )}
              </div>
            </section>

            {/* Solving Approaches (Shown Immediately per User Choice) */}
            {guide && (
              <section className="p-4 sm:p-5">
                <div className="flex items-center justify-between gap-2">
                  <h4 className="font-display italic text-sm text-[#1D1A4A]">
                    Solving Approaches
                  </h4>
                  <span className="font-mono-num text-xs font-extrabold text-[#5B5AF7]">
                    {guide.approaches.length}{' '}
                    {guide.approaches.length === 1 ? 'Approach' : 'Approaches'}
                  </span>
                </div>

                <div className="mt-3 space-y-2.5">
                  {guide.approaches.map((approach, idx) => (
                    <div
                      key={idx}
                      className={`p-3 border-2 rounded-none ${
                        approach.isOptimal
                          ? 'border-[#1D1A4A] bg-[#F5F4FF]'
                          : 'border-[#D9D8F5] bg-white'
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-1.5">
                        <span className="text-xs sm:text-sm font-extrabold text-[#1D1A4A]">
                          {idx + 1}. {approach.name}
                        </span>
                        {approach.isOptimal && (
                          <span
                            className="px-1.5 py-0.5 text-[10px] font-extrabold border border-[#1D1A4A] rounded-none leading-none whitespace-nowrap"
                            style={{
                              backgroundColor: '#FF4F9A',
                              color: '#FFFFFF',
                            }}
                          >
                            Most Efficient
                          </span>
                        )}
                      </div>

                      <div className="mt-1 font-mono-num text-[11px] font-bold text-[#5B5AF7]">
                        Time: {approach.timeComplexity} &nbsp;·&nbsp; Space: {approach.spaceComplexity}
                      </div>

                      <p className="mt-1.5 text-xs font-medium text-[#1D1A4A] leading-relaxed">
                        {approach.summary}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Small Hint (Hidden Behind Reveal Button per User Choice) */}
            {guide && (
              <section className="p-4 sm:p-5">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Lightbulb className="w-4 h-4 text-[#D97706] shrink-0" strokeWidth={2.5} />
                    <h4 className="font-display italic text-sm text-[#1D1A4A]">
                      Small Hint
                    </h4>
                  </div>

                  <button
                    type="button"
                    onClick={() => setHintRevealed((v) => !v)}
                    className="sakuga-btn px-2.5 py-1 bg-white text-[#1D1A4A] text-xs font-extrabold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
                    aria-expanded={hintRevealed}
                  >
                    {hintRevealed ? (
                      <>
                        <EyeOff className="w-3.5 h-3.5" strokeWidth={2.5} />
                        <span>Hide Hint</span>
                      </>
                    ) : (
                      <>
                        <Eye className="w-3.5 h-3.5" strokeWidth={2.5} />
                        <span>Reveal Hint</span>
                      </>
                    )}
                  </button>
                </div>

                {hintRevealed ? (
                  <p className="mt-2.5 p-3 bg-[#FFFBEB] border-2 border-[#1D1A4A] text-xs sm:text-sm font-semibold text-[#1D1A4A] leading-relaxed">
                    {guide.hint}
                  </p>
                ) : (
                  <p className="mt-1.5 text-xs font-semibold text-[#6C6799]">
                    Try thinking on your own first—reveal this nudge only if you need a spark.
                  </p>
                )}
              </section>
            )}

            {/* Common Beginner Pitfalls & Edge Cases */}
            {guide && (
              <section className="p-4 sm:p-5">
                <div className="flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-[#E11D48] shrink-0" strokeWidth={2.5} />
                  <h4 className="font-display italic text-sm text-[#1D1A4A]">
                    Beginner Pitfalls &amp; Edge Cases
                  </h4>
                </div>

                <ul className="mt-2.5 space-y-2 list-disc pl-4 text-xs font-medium text-[#1D1A4A] leading-relaxed">
                  {guide.pitfalls.map((pitfall, idx) => (
                    <li key={idx}>{pitfall}</li>
                  ))}
                </ul>
              </section>
            )}
          </>
        ) : (
          <section className="p-4 sm:p-5 space-y-3.5">
            <div className="p-3 bg-[#F7F7FF] border-2 border-[#1D1A4A] rounded-none flex items-start gap-3">
              <Lock className="w-4 h-4 shrink-0 text-[#5B5AF7] mt-0.5" strokeWidth={2.5} />
              <div className="text-xs font-bold text-[#1D1A4A] leading-relaxed">
                {previousProblem ? (
                  <>
                    Complete{' '}
                    <strong>
                      LC #{previousProblem.lcNumber} {previousProblem.shortTitle}
                    </strong>{' '}
                    first to unlock this episode&apos;s approaches and timer, or enable Free-Skip mode to open all 50 nodes immediately.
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
                  className="sakuga-btn px-3.5 py-2 bg-white text-[#1D1A4A] text-xs font-extrabold cursor-pointer"
                >
                  Go to LC #{previousProblem.lcNumber}
                </button>
              )}
              <SakugaButton variant="primary" onClick={onEnableFreeSkip}>
                Enable Free-Skip
              </SakugaButton>
            </div>
          </section>
        )}
      </div>

      {/* Fixed Bottom Action Bar (overflow-visible so Sakuga VFX bursts never clip) */}
      {isUnlocked && (
        <div className="p-4 bg-[#F7F7FF] border-t-2 border-[#1D1A4A] space-y-3 shrink-0 overflow-visible">
          <div className="flex items-center justify-between gap-2 overflow-visible">
            <div className="flex items-center overflow-visible">
              <SakugaCheckbox
                checked={isCompleted}
                onChange={() => onToggleComplete(problem)}
              >
                <span className="font-extrabold text-xs sm:text-sm text-[#1D1A4A]">
                  {isCompleted ? 'Solved' : 'Mark Completed'}
                </span>
              </SakugaCheckbox>
            </div>

            <button
              type="button"
              onClick={() => onToggleRevisit(problem)}
              className="sakuga-btn px-2.5 py-1.5 text-xs font-extrabold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
              style={{
                backgroundColor: isRevisit ? '#FF4F9A' : '#FFFFFF',
                color: isRevisit ? '#FFFFFF' : '#1D1A4A',
              }}
              aria-pressed={isRevisit}
            >
              <Bookmark
                className={`w-3.5 h-3.5 shrink-0 ${isRevisit ? 'fill-current' : ''}`}
                strokeWidth={2.5}
              />
              <span>{isRevisit ? 'Marked Revisit' : 'Mark for Revisit'}</span>
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 overflow-visible">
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
                  <ExternalLink className="w-3.5 h-3.5 inline" strokeWidth={2.5} />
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

          {nextProblem && (
            <div className="pt-2.5 border-t border-[#DCD9FA] flex items-center justify-between gap-2">
              <span className="text-xs font-bold text-[#6C6799] truncate">
                Next Episode: LC #{nextProblem.lcNumber} {nextProblem.shortTitle}
              </span>
              <button
                type="button"
                onClick={() => onInspectProblem(nextProblem)}
                className="sakuga-btn px-2.5 py-1 bg-white text-[#1D1A4A] text-xs font-extrabold inline-flex items-center gap-1 shrink-0 cursor-pointer"
              >
                <span>Next</span>
                <ArrowRight className="w-3.5 h-3.5" strokeWidth={2.5} />
              </button>
            </div>
          )}
        </div>
      )}
    </aside>
  );
};
