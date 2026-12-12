import React from 'react';
import { Bookmark, Clock, Pause, Play, Volume2, VolumeX, X } from 'lucide-react';
import type { ActiveTimerState, ProblemNode } from '../types';
import { SakugaToggle } from './SakugaControls';
import { formatTimerSeconds } from '../utils/notifications';

interface TopBarProps {
  freeSkip: boolean;
  onFreeSkipChange: (enabled: boolean) => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
  revisitCount: number;
  isRevisitOpen: boolean;
  onToggleRevisitDrawer: () => void;
  activeTimer: ActiveTimerState | null;
  activeTimerProblem: ProblemNode | null;
  onOpenTimerProblem: (problem: ProblemNode) => void;
  onPauseTimer: () => void;
  onResumeTimer: () => void;
  onClearTimer: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  freeSkip,
  onFreeSkipChange,
  soundEnabled,
  onToggleSound,
  revisitCount,
  isRevisitOpen,
  onToggleRevisitDrawer,
  activeTimer,
  activeTimerProblem,
  onOpenTimerProblem,
  onPauseTimer,
  onResumeTimer,
  onClearTimer,
}) => {
  return (
    <header className="relative z-30 h-16 bg-white border-b-2 border-[#1D1A4A] px-4 md:px-6 flex items-center justify-between gap-3 shrink-0 overflow-visible">
      {/* Left: Crisp Single-Line Display Brand Wordmark */}
      <div className="flex items-center gap-3 min-w-0 shrink-0">
        <div
          className="w-10 h-9 bg-[#7B78F8] border-2 border-[#1D1A4A] rounded-none flex items-center justify-center shrink-0"
          style={{ boxShadow: '3px 3px 0 #B8B3FF' }}
          aria-hidden="true"
        >
          <span className="font-display italic text-white text-xs leading-none pr-0.5">DSA</span>
        </div>
        <h1 className="font-display italic text-lg sm:text-xl md:text-2xl text-[#1D1A4A] tracking-tight whitespace-nowrap pr-1">
          Sakuga DSA Trail
        </h1>
      </div>

      {/* Center: Compact Live Active Think Timer (Only Shown When Running / Paused / Expired) */}
      {activeTimer && activeTimerProblem && (
        <div
          className="hidden md:flex items-center gap-2 border-2 border-[#1D1A4A] rounded-none px-2.5 py-1 shrink-0"
          style={{
            backgroundColor: activeTimer.status === 'expired' ? '#FFF1F5' : '#F7F7FF',
            boxShadow:
              activeTimer.status === 'expired' ? '3px 3px 0 #FF4F9A' : '3px 3px 0 #B8B3FF',
          }}
        >
          <button
            type="button"
            onClick={() => onOpenTimerProblem(activeTimerProblem)}
            className="inline-flex items-center gap-2 text-xs font-extrabold text-[#1D1A4A] hover:text-[#5B5AF7] whitespace-nowrap cursor-pointer"
            title={`Open LC #${activeTimerProblem.lcNumber} ${activeTimerProblem.title}`}
          >
            <Clock
              className={`w-3.5 h-3.5 shrink-0 ${
                activeTimer.status === 'expired' ? 'text-[#E11D48]' : 'text-[#5B5AF7]'
              }`}
              strokeWidth={2.75}
            />
            <span className="font-mono-num">LC #{activeTimerProblem.lcNumber}</span>
            <span aria-hidden="true" className="text-[#8580B0]">·</span>
            <span
              className={`font-mono-num ${
                activeTimer.status === 'expired' ? 'text-[#E11D48]' : 'text-[#5B5AF7]'
              }`}
            >
              {activeTimer.status === 'expired'
                ? "Time's Up"
                : formatTimerSeconds(activeTimer.remainingSec)}
            </span>
          </button>

          {activeTimer.status === 'running' && (
            <button
              type="button"
              onClick={onPauseTimer}
              className="w-6 h-6 bg-white border border-[#1D1A4A] flex items-center justify-center hover:bg-[#EEF2FF] cursor-pointer"
              aria-label="Pause timer"
              title="Pause timer"
            >
              <Pause className="w-3 h-3 text-[#1D1A4A]" strokeWidth={2.75} />
            </button>
          )}
          {activeTimer.status === 'paused' && (
            <button
              type="button"
              onClick={onResumeTimer}
              className="w-6 h-6 bg-[#5B5AF7] text-white border border-[#1D1A4A] flex items-center justify-center hover:bg-[#4F46E5] cursor-pointer"
              aria-label="Resume timer"
              title="Resume timer"
            >
              <Play className="w-3 h-3" strokeWidth={2.75} />
            </button>
          )}
          <button
            type="button"
            onClick={onClearTimer}
            className="w-6 h-6 bg-white border border-[#1D1A4A] flex items-center justify-center hover:bg-[#FFF1F5] cursor-pointer"
            aria-label="Stop and clear timer"
            title="Stop timer"
          >
            <X className="w-3 h-3 text-[#1D1A4A]" strokeWidth={2.75} />
          </button>
        </div>
      )}

      {/* Right: Revisit Queue, Official Sakuga Free-Skip Toggle, and Sharp SFX Mute Control */}
      <div className="flex items-center gap-2.5 shrink-0 overflow-visible">
        <button
          type="button"
          onClick={onToggleRevisitDrawer}
          className="sakuga-btn h-10 px-3 inline-flex items-center gap-1.5 text-xs font-extrabold whitespace-nowrap cursor-pointer"
          style={{
            backgroundColor: isRevisitOpen ? '#FF4F9A' : '#FFFFFF',
            color: isRevisitOpen ? '#FFFFFF' : '#1D1A4A',
          }}
          aria-expanded={isRevisitOpen}
          title="Open spaced-repetition Revisit Queue"
        >
          <Bookmark
            className={`w-4 h-4 shrink-0 ${
              isRevisitOpen ? 'text-white fill-current' : 'text-[#FF4F9A]'
            }`}
            strokeWidth={2.5}
          />
          <span className="hidden sm:inline">Revisit</span>
          {revisitCount > 0 && (
            <span className="font-mono-num">({revisitCount})</span>
          )}
        </button>

        <div
          className="flex items-center gap-2 bg-[#F7F7FF] border-2 border-[#1D1A4A] rounded-none px-2.5 py-1 overflow-visible shrink-0"
          style={{ boxShadow: '3px 3px 0 #B8B3FF' }}
        >
          <span className="text-xs sm:text-sm font-extrabold text-[#1D1A4A] whitespace-nowrap">
            Free-Skip
          </span>
          <div className="sakuga-toggle-slot">
            <SakugaToggle
              label="Toggle Free-Skip mode to unlock all nodes"
              checked={freeSkip}
              onChange={onFreeSkipChange}
            />
          </div>
          <span
            className="hidden lg:inline-block text-xs font-extrabold px-2 py-0.5 border-2 border-[#1D1A4A] rounded-none whitespace-nowrap"
            style={{
              backgroundColor: freeSkip ? '#7B78F8' : '#FFFFFF',
              color: freeSkip ? '#FFFFFF' : '#1D1A4A',
            }}
          >
            {freeSkip ? 'All Open' : 'Sequential'}
          </span>
        </div>

        <button
          type="button"
          onClick={onToggleSound}
          className="sakuga-btn h-10 px-3 inline-flex items-center gap-1.5 text-xs font-extrabold whitespace-nowrap cursor-pointer"
          style={{
            backgroundColor: soundEnabled ? '#FFFFFF' : '#E2E4F5',
            color: '#1D1A4A',
          }}
          aria-pressed={soundEnabled}
          aria-label={soundEnabled ? 'Mute sound effects' : 'Enable sound effects'}
          title={soundEnabled ? 'Mute sound effects' : 'Enable sound effects'}
        >
          {soundEnabled ? (
            <Volume2 className="w-4 h-4 text-[#5B5AF7] shrink-0" strokeWidth={2.5} />
          ) : (
            <VolumeX className="w-4 h-4 text-[#6C6799] shrink-0" strokeWidth={2.5} />
          )}
          <span className="hidden sm:inline">{soundEnabled ? 'SFX On' : 'Muted'}</span>
        </button>
      </div>
    </header>
  );
};
