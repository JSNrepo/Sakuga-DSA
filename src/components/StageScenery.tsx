import React, { useState } from 'react';
import type { PatternStage } from '../types';

interface StageSceneryProps {
  stage: PatternStage;
  /** Horizontal parallax shift in pixels (clamped safely within oversized image bleed) */
  parallaxX?: number;
}

/**
 * Renders each stage's cohesive generated cel-shaded anime panoramic illustration
 * with smooth horizontal parallax depth and zero edge exposure.
 */
export const StageScenery: React.FC<StageSceneryProps> = ({ stage, parallaxX = 0 }) => {
  const [imgFailed, setImgFailed] = useState(false);
  const { theme } = stage;

  return (
    <div
      className="absolute inset-0 pointer-events-none select-none overflow-hidden border-r-2 border-[#1D1A4A]"
      style={{
        background: `linear-gradient(180deg, ${theme.midBg} 0%, ${theme.skyBg} 58%, ${theme.groundBg} 100%)`,
      }}
      aria-hidden="true"
    >
      {theme.backdropImage && !imgFailed && (
        <div
          className="absolute inset-y-0"
          style={{
            left: '-10%',
            width: '120%',
            transform: `translate3d(${parallaxX.toFixed(1)}px, 0, 0)`,
            willChange: 'transform',
          }}
        >
          <img
            src={theme.backdropImage}
            alt={`${stage.realmTitle} anime landscape backdrop`}
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="w-full h-full object-cover object-center"
          />
        </div>
      )}
      {/* Crisp solid top accent hairline matching each stage's theme color */}
      <div
        className="absolute top-0 left-0 right-0 h-1.5 z-10"
        style={{ backgroundColor: theme.primary }}
      />
    </div>
  );
};
