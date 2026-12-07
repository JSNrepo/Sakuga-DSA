import React from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { SakugaToggle } from './SakugaControls';

interface TopBarProps {
  freeSkip: boolean;
  onFreeSkipChange: (enabled: boolean) => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  freeSkip,
  onFreeSkipChange,
  soundEnabled,
  onToggleSound,
}) => {
  return (
    <header className="relative z-30 h-16 bg-white border-b-2 border-[#1D1A4A] px-4 md:px-6 flex items-center justify-between gap-4 shrink-0 overflow-visible">
      {/* Left: Crisp Single-Line Display Brand Wordmark */}
      <div className="flex items-center gap-3 min-w-0 shrink-0">
        <div
          className="w-9 h-9 bg-[#7B78F8] border-2 border-[#1D1A4A] rounded-none flex items-center justify-center shrink-0"
          style={{ boxShadow: '3px 3px 0 #B8B3FF' }}
          aria-hidden="true"
        >
          <span className="font-display italic text-white text-sm leading-none pr-0.5">50</span>
        </div>
        <h1 className="font-display italic text-lg sm:text-xl md:text-2xl text-[#1D1A4A] tracking-tight whitespace-nowrap pr-2">
          Sakuga DSA Trail
        </h1>
      </div>

      {/* Right: Official Sakuga Free-Skip Toggle + Sharp SFX Mute Control */}
      <div className="flex items-center gap-3 shrink-0 overflow-visible">
        <div
          className="flex items-center gap-2.5 bg-[#F7F7FF] border-2 border-[#1D1A4A] rounded-none px-3 py-1 overflow-visible shrink-0"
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
            className="hidden sm:inline-block text-xs font-extrabold px-2 py-0.5 border-2 border-[#1D1A4A] rounded-none whitespace-nowrap"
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
