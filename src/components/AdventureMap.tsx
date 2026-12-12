import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Bookmark, BookOpen, Check, Clock, ExternalLink, Lock, Zap } from 'lucide-react';
import type { ActiveTimerState, PatternStage, ProblemNode } from '../types';
import {
  ALL_PROBLEMS,
  DIFFICULTY_STYLES,
  PATTERN_STAGES,
  WORLD_HEIGHT,
  WORLD_WIDTH,
} from '../data/stages';
import { STAGE_STUDY_GUIDES } from '../data/stageGuides';
import { StageScenery } from './StageScenery';
import { SakugaProgress } from './SakugaControls';
import { sakugaSound } from '../utils/sakugaSound';
import { formatTimerSeconds } from '../utils/notifications';

interface AdventureMapProps {
  completedSet: Set<number>;
  revisitSet: Set<number>;
  learnedConceptSet: Set<string>;
  activeTimer: ActiveTimerState | null;
  freeSkip: boolean;
  selectedProblemId: number | null;
  isPopupOpen: boolean;
  onSelectProblem: (problem: ProblemNode) => void;
  onToggleComplete: (problem: ProblemNode) => void;
  onOpenStagePrimer: (stageId: number) => void;
  onActiveStageChange: (stageId: number) => void;
  panRequest: { stageId: number; nonce: number } | null;
}

function buildCurvePath(x1: number, y1: number, x2: number, y2: number): string {
  const dx = x2 - x1;
  const cx1 = x1 + dx * 0.45;
  const cx2 = x2 - dx * 0.45;
  return `M ${x1} ${y1} C ${cx1} ${y1}, ${cx2} ${y2}, ${x2} ${y2}`;
}

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

export const AdventureMap: React.FC<AdventureMapProps> = ({
  completedSet,
  revisitSet,
  learnedConceptSet,
  activeTimer,
  freeSkip,
  selectedProblemId,
  isPopupOpen,
  onSelectProblem,
  onToggleComplete,
  onOpenStagePrimer,
  onActiveStageChange,
  panRequest,
}) => {
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const [viewportSize, setViewportSize] = useState({ width: 1280, height: 640 });
  // Pure horizontal smooth camera X (vertical axis permanently locked to exact viewport height)
  const [cameraX, setCameraX] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const fitScale = Math.max(0.55, viewportSize.height / WORLD_HEIGHT);

  const cameraXRef = useRef(cameraX);
  cameraXRef.current = cameraX;
  const targetXRef = useRef(0);
  const fitScaleRef = useRef(fitScale);
  fitScaleRef.current = fitScale;
  const viewportWidthRef = useRef(viewportSize.width);
  viewportWidthRef.current = viewportSize.width;
  const activeStageRef = useRef<number>(1);
  const smoothRafRef = useRef<number | null>(null);
  const lastFrameTimeRef = useRef<number>(0);

  const dragStateRef = useRef<{
    active: boolean;
    pointerId: number | null;
    startClientX: number;
    startCamX: number;
    lastClientX: number;
    lastTime: number;
    vx: number;
  }>({
    active: false,
    pointerId: null,
    startClientX: 0,
    startCamX: 0,
    lastClientX: 0,
    lastTime: 0,
    vx: 0,
  });

  const clampCameraX = useCallback((nx: number, scale: number, vw: number) => {
    const scaledW = WORLD_WIDTH * scale;
    const minX = Math.min(0, vw - scaledW);
    return Math.max(minX, Math.min(0, nx));
  }, []);

  const reportCenterStage = useCallback(
    (camX: number, scale: number, vw: number) => {
      const centerWorldX = (-camX + vw * 0.45) / scale;
      let foundId = PATTERN_STAGES[0].id;
      for (const st of PATTERN_STAGES) {
        if (centerWorldX >= st.startX) {
          foundId = st.id;
        }
      }
      if (foundId !== activeStageRef.current) {
        activeStageRef.current = foundId;
        onActiveStageChange(foundId);
      }
    },
    [onActiveStageChange]
  );

  const stopSmoothLoop = useCallback(() => {
    if (smoothRafRef.current !== null) {
      cancelAnimationFrame(smoothRafRef.current);
      smoothRafRef.current = null;
    }
  }, []);

  // 60fps damped smooth scrolling loop toward targetXRef
  const startSmoothLoop = useCallback(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      const snapped = clampCameraX(
        targetXRef.current,
        fitScaleRef.current,
        viewportWidthRef.current
      );
      targetXRef.current = snapped;
      cameraXRef.current = snapped;
      setCameraX(snapped);
      reportCenterStage(snapped, fitScaleRef.current, viewportWidthRef.current);
      return;
    }

    if (smoothRafRef.current !== null) return;
    lastFrameTimeRef.current = performance.now();

    const step = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.004, (now - lastFrameTimeRef.current) / 1000));
      lastFrameTimeRef.current = now;

      const scale = fitScaleRef.current;
      const vw = viewportWidthRef.current;
      const target = clampCameraX(targetXRef.current, scale, vw);
      targetXRef.current = target;

      const current = cameraXRef.current;
      const diff = target - current;

      if (Math.abs(diff) < 0.35) {
        cameraXRef.current = target;
        setCameraX(target);
        reportCenterStage(target, scale, vw);
        smoothRafRef.current = null;
        return;
      }

      // Exponential critically-damped lerp for buttery smooth scrolling
      const factor = 1 - Math.exp(-dt * 11.5);
      const nextX = current + diff * factor;
      cameraXRef.current = nextX;
      setCameraX(nextX);
      reportCenterStage(nextX, scale, vw);
      smoothRafRef.current = requestAnimationFrame(step);
    };

    smoothRafRef.current = requestAnimationFrame(step);
  }, [clampCameraX, reportCenterStage]);

  useEffect(() => stopSmoothLoop, [stopSmoothLoop]);

  // Measure viewport and lock vertical fit seamlessly on resize
  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return;

    const updateSize = () => {
      const rect = el.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      const nextScale = Math.max(0.55, rect.height / WORLD_HEIGHT);
      setViewportSize({ width: rect.width, height: rect.height });
      const clamped = clampCameraX(cameraXRef.current, nextScale, rect.width);
      targetXRef.current = clampCameraX(targetXRef.current, nextScale, rect.width);
      cameraXRef.current = clamped;
      setCameraX(clamped);
    };

    updateSize();
    const ro = new ResizeObserver(updateSize);
    ro.observe(el);
    return () => ro.disconnect();
  }, [clampCameraX]);

  // Smooth glide when jumping to a stage via StageJumpBar or Revisit Queue
  useEffect(() => {
    if (!panRequest) return;
    const stage = PATTERN_STAGES.find((s) => s.id === panRequest.stageId);
    if (!stage) return;

    const vw = viewportWidthRef.current;
    const scale = fitScaleRef.current;
    const desiredX = -stage.startX * scale + Math.max(16, (vw - stage.width * scale) * 0.14);
    targetXRef.current = clampCameraX(desiredX, scale, vw);
    startSmoothLoop();
  }, [panRequest, clampCameraX, startSmoothLoop]);

  // Keyboard arrow smooth horizontal scrolling
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        e.preventDefault();
        const delta = e.key === 'ArrowRight' ? -340 : 340;
        targetXRef.current = clampCameraX(
          targetXRef.current + delta,
          fitScaleRef.current,
          viewportWidthRef.current
        );
        startSmoothLoop();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [clampCameraX, startSmoothLoop]);

  // Horizontal-only drag-to-pan with smooth momentum release
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement;
    if (
      target.closest('a') ||
      target.closest('button') ||
      target.closest('sakuga-button') ||
      target.closest('sakuga-progress') ||
      target.closest('sakuga-tooltip')
    ) {
      return;
    }

    stopSmoothLoop();
    targetXRef.current = cameraXRef.current;
    dragStateRef.current = {
      active: true,
      pointerId: e.pointerId,
      startClientX: e.clientX,
      startCamX: cameraXRef.current,
      lastClientX: e.clientX,
      lastTime: performance.now(),
      vx: 0,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const ds = dragStateRef.current;
    if (!ds.active || ds.pointerId !== e.pointerId) return;

    const now = performance.now();
    const dt = Math.max(8, now - ds.lastTime);
    const stepX = e.clientX - ds.lastClientX;

    ds.vx = ds.vx * 0.4 + (stepX / dt) * 0.6;
    ds.lastClientX = e.clientX;
    ds.lastTime = now;

    const totalDx = e.clientX - ds.startClientX;
    const clampedX = clampCameraX(
      ds.startCamX + totalDx,
      fitScaleRef.current,
      viewportWidthRef.current
    );
    cameraXRef.current = clampedX;
    targetXRef.current = clampedX;
    setCameraX(clampedX);
    reportCenterStage(clampedX, fitScaleRef.current, viewportWidthRef.current);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const ds = dragStateRef.current;
    if (!ds.active || ds.pointerId !== e.pointerId) return;

    ds.active = false;
    ds.pointerId = null;
    setIsDragging(false);

    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }

    // Smooth inertia glide into damped target loop
    if (Math.abs(ds.vx) > 0.08) {
      const momentumOffset = clamp(ds.vx * 240, -680, 680);
      targetXRef.current = clampCameraX(
        cameraXRef.current + momentumOffset,
        fitScaleRef.current,
        viewportWidthRef.current
      );
      startSmoothLoop();
    }
  };

  // Smooth horizontal wheel scrolling (no vertical movement, no zoom)
  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    const deltaX = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
    targetXRef.current = clampCameraX(
      targetXRef.current - deltaX * 1.45,
      fitScaleRef.current,
      viewportWidthRef.current
    );
    startSmoothLoop();
  };

  const isNodeUnlocked = useCallback(
    (node: ProblemNode, stage: PatternStage): boolean => {
      if (freeSkip || node.indexInStage === 0) return true;
      const prev = stage.problems[node.indexInStage - 1];
      return prev ? completedSet.has(prev.id) : true;
    },
    [completedSet, freeSkip]
  );

  // Precompute all SVG trail segments
  const trailSegments = useMemo(() => {
    const intra: Array<{
      key: string;
      d: string;
      fromNode: ProblemNode;
      stage: PatternStage;
    }> = [];
    const inter: Array<{
      key: string;
      d: string;
      fromStage: PatternStage;
      toStage: PatternStage;
    }> = [];

    for (let s = 0; s < PATTERN_STAGES.length; s++) {
      const stage = PATTERN_STAGES[s];
      for (let i = 0; i < stage.problems.length - 1; i++) {
        const a = stage.problems[i];
        const b = stage.problems[i + 1];
        intra.push({
          key: `intra-${a.id}-${b.id}`,
          d: buildCurvePath(a.worldX, a.worldY, b.worldX, b.worldY),
          fromNode: a,
          stage,
        });
      }

      if (s < PATTERN_STAGES.length - 1) {
        const nextStage = PATTERN_STAGES[s + 1];
        const lastNode = stage.problems[stage.problems.length - 1];
        const firstNext = nextStage.problems[0];
        inter.push({
          key: `inter-${stage.id}-${nextStage.id}`,
          d: buildCurvePath(lastNode.worldX, lastNode.worldY, firstNext.worldX, firstNext.worldY),
          fromStage: stage,
          toStage: nextStage,
        });
      }
    }

    return { intra, inter };
  }, []);

  const vw = viewportSize.width;
  const viewRightWorldX = (-cameraX + vw) / fitScale;

  return (
    <div
      ref={viewportRef}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onWheel={handleWheel}
      className={`relative z-10 flex-1 w-full overflow-hidden select-none bg-[#F7F7FF] ${
        isDragging ? 'cursor-grabbing' : 'cursor-grab'
      }`}
      style={{ touchAction: 'pan-x' }}
      aria-label="Draggable horizontal DSA adventure trail"
    >
      {/* Horizontally Draggable World Locked Exactly to Viewport Height */}
      <div
        style={{
          width: `${WORLD_WIDTH}px`,
          height: `${WORLD_HEIGHT}px`,
          transform: `translate3d(${cameraX}px, 0px, 0) scale(${fitScale})`,
          transformOrigin: '0 0',
          willChange: 'transform',
        }}
        className="relative"
      >
        {/* Left & Right Light Sakuga-Themed World Bookends */}
        <div
          className="absolute top-0 bottom-0 left-0 bg-[#EEF0FF] flex flex-col items-center justify-center border-r-2 border-[#1D1A4A]"
          style={{ width: `${PATTERN_STAGES[0].startX}px` }}
        >
          <div
            className="bg-white border-2 border-[#1D1A4A] rounded-none px-3 py-2 text-center"
            style={{ boxShadow: '4px 4px 0 #B8B3FF' }}
          >
            <span className="font-display italic text-base text-[#1D1A4A] block leading-none pr-0.5">
              START
            </span>
          </div>
          <ArrowRight className="w-7 h-7 text-[#5B5AF7] mt-4" strokeWidth={2.75} />
        </div>

        <div
          className="absolute top-0 bottom-0 bg-[#EEF0FF] flex flex-col items-center justify-center border-l-2 border-[#1D1A4A]"
          style={{
            left: `${
              PATTERN_STAGES[PATTERN_STAGES.length - 1].startX +
              PATTERN_STAGES[PATTERN_STAGES.length - 1].width
            }px`,
            width: `${
              WORLD_WIDTH -
              (PATTERN_STAGES[PATTERN_STAGES.length - 1].startX +
                PATTERN_STAGES[PATTERN_STAGES.length - 1].width)
            }px`,
          }}
        >
          <div
            className="bg-white border-2 border-[#1D1A4A] rounded-none px-4 py-3 text-center"
            style={{ boxShadow: '5px 5px 0 #FF4F9A' }}
          >
            <span className="font-display italic text-lg text-[#1D1A4A] block leading-tight pr-0.5">
              SUMMIT
            </span>
          </div>
        </div>

        {/* All 12 Anime Stages with Parallax Landscapes, Stage Prerequisites Button, & Sticky Sakuga Progress */}
        {PATTERN_STAGES.map((stage) => {
          const solvedInStage = stage.problems.filter((p) => completedSet.has(p.id)).length;
          const totalInStage = stage.problems.length;
          const ratio = totalInStage > 0 ? solvedInStage / totalInStage : 0;

          const stageGuide = STAGE_STUDY_GUIDES[stage.id];
          const totalPrereqs = stageGuide?.prerequisites.length ?? 0;
          const learnedPrereqs =
            stageGuide?.prerequisites.filter((c) => learnedConceptSet.has(c.id)).length ?? 0;

          // Far-plane parallax shift for this stage's anime background illustration
          const stageCenterScreenX = cameraX + (stage.startX + stage.width * 0.5) * fitScale;
          const stageOffsetRatio = (stageCenterScreenX - vw * 0.5) / Math.max(1, vw);
          const bgParallaxX = clamp(stageOffsetRatio * 80, -72, 72);

          // Sticky top-right X inside this stage so the official <sakuga-progress> stays cleanly
          // in the top-right of each stage while scrolling, never colliding with the stage title
          // and never leaving its own stage boundary.
          const progressSlotWidth = 240;
          const rightMarginWorld = 32;
          const maxLocalX = stage.width - progressSlotWidth - rightMarginWorld;
          const minLocalX = Math.min(maxLocalX, 512);
          const desiredLocalX = viewRightWorldX - stage.startX - progressSlotWidth - rightMarginWorld;
          const stickyLocalX = clamp(desiredLocalX, minLocalX, maxLocalX);

          // Render the live official <sakuga-progress> whenever its sticky slot is inside the viewport
          // and not covered by an open drawer/inspector overlay
          const barScreenLeft = cameraX + (stage.startX + stickyLocalX) * fitScale;
          const barScreenRight = barScreenLeft + progressSlotWidth * fitScale;
          const isBarOnScreen = barScreenRight > 24 && barScreenLeft < vw - 10;
          const showStageProgress = isBarOnScreen && !isPopupOpen;

          return (
            <section
              key={stage.id}
              aria-label={`Stage ${stage.code}: ${stage.name}`}
              className="absolute top-0 bottom-0 overflow-visible"
              style={{
                left: `${stage.startX}px`,
                width: `${stage.width}px`,
              }}
            >
              {/* Cohesive Anime Stage Scenic Illustration with Far-Plane Parallax */}
              <StageScenery stage={stage} parallaxX={bgParallaxX} />

              {/* Top-Left: Clean Sharp Stage Title Card + Beginner Prerequisites Button */}
              <div
                className="absolute top-6 left-8 z-20 bg-white border-2 border-[#1D1A4A] rounded-none px-4 py-2.5 max-w-[464px] pointer-events-auto"
                style={{ boxShadow: `5px 5px 0 ${stage.theme.softShadow}` }}
              >
                <div className="flex items-center gap-2.5">
                  <span
                    className="font-display italic text-base px-2 py-0.5 border-2 border-[#1D1A4A] rounded-none shrink-0"
                    style={{
                      backgroundColor: stage.theme.primary,
                      color: stage.theme.onPrimary,
                    }}
                  >
                    {stage.code}
                  </span>
                  <h2 className="font-display italic text-lg text-[#1D1A4A] leading-tight truncate pr-1">
                    {stage.name}
                  </h2>
                </div>
                <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#6C6799]">
                    <span className="text-[#1D1A4A]">{stage.realmTitle}</span>
                    <span aria-hidden="true">·</span>
                    <span>Warm-Ups → Main</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => onOpenStagePrimer(stage.id)}
                    className="sakuga-btn px-2.5 py-1 bg-[#F7F7FF] hover:bg-[#EEF0FF] text-[#1D1A4A] text-[11px] font-extrabold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
                    style={{ boxShadow: `2px 2px 0 ${stage.theme.softShadow}` }}
                    title={`Learn beginner prerequisites & story for Stage ${stage.code}`}
                  >
                    <BookOpen
                      className="w-3.5 h-3.5 shrink-0"
                      style={{ color: stage.theme.primary }}
                      strokeWidth={2.5}
                    />
                    <span>Prerequisites</span>
                    {totalPrereqs > 0 && (
                      <span className="font-mono-num text-[#6C6799]">
                        {learnedPrereqs}/{totalPrereqs}
                      </span>
                    )}
                  </button>
                </div>
              </div>

              {/* Sticky Top-Right: Pure Official <sakuga-progress> Staying in Place for This Stage */}
              {showStageProgress && (
                <div
                  className="absolute top-10 z-20 sakuga-stage-progress pointer-events-auto"
                  style={
                    {
                      left: `${stickyLocalX}px`,
                      width: `${progressSlotWidth}px`,
                      '--sk-ink': '#1D1A4A',
                      '--sk-card': '#FFFFFF',
                      '--sk-fill': stage.theme.primary,
                      '--sk-pri': stage.theme.primary,
                      '--sk-acc': '#FF4F9A',
                      '--sk-soft': stage.theme.softShadow,
                    } as React.CSSProperties
                  }
                >
                  <SakugaProgress
                    label={`Stage ${stage.code} ${stage.name}`}
                    value={ratio}
                    doneLabel="Clear!"
                  />
                </div>
              )}
            </section>
          );
        })}

        {/* Refined Continuous Winding Anime Trail SVG Layer (Midground Anchor) */}
        <svg
          width={WORLD_WIDTH}
          height={WORLD_HEIGHT}
          viewBox={`0 0 ${WORLD_WIDTH} ${WORLD_HEIGHT}`}
          className="absolute inset-0 z-10 pointer-events-none"
          aria-hidden="true"
        >
          {/* Inter-stage Bridges */}
          {trailSegments.inter.map(({ key, d, fromStage }) => {
            const fromStageCleared = fromStage.problems.every((p) => completedSet.has(p.id));
            return (
              <g key={key}>
                <path
                  d={d}
                  fill="none"
                  stroke="#1D1A4A"
                  strokeWidth="12"
                  strokeLinecap="square"
                />
                <path
                  d={d}
                  fill="none"
                  stroke={fromStageCleared ? '#FF4F9A' : '#E2E4FA'}
                  strokeWidth="6"
                  strokeLinecap="square"
                  strokeDasharray="14 10"
                />
              </g>
            );
          })}

          {/* Intra-stage Easy -> Hard Winding Paths */}
          {trailSegments.intra.map(({ key, d, fromNode, stage }) => {
            const isLit = completedSet.has(fromNode.id);
            return (
              <g key={key}>
                <path
                  d={d}
                  fill="none"
                  stroke={stage.theme.softShadow}
                  strokeWidth="16"
                  strokeLinecap="square"
                  transform="translate(0, 4)"
                />
                <path
                  d={d}
                  fill="none"
                  stroke="#1D1A4A"
                  strokeWidth="14"
                  strokeLinecap="square"
                />
                <path
                  d={d}
                  fill="none"
                  stroke={isLit ? stage.theme.roadDone : '#FFFFFF'}
                  strokeWidth="8"
                  strokeLinecap="square"
                />
                <path
                  d={d}
                  fill="none"
                  stroke={isLit ? '#FFFFFF' : stage.theme.softShadow}
                  strokeWidth="2.5"
                  strokeLinecap="square"
                  strokeDasharray="8 12"
                />
              </g>
            );
          })}
        </svg>

        {/* All 50 Sharp-Edged Problem Nodes with Foreground Depth Parallax */}
        {ALL_PROBLEMS.map((node) => {
          const stage = PATTERN_STAGES[node.stageId - 1];
          const isCompleted = completedSet.has(node.id);
          const isRevisit = revisitSet.has(node.id);
          const isTimed = activeTimer?.problemId === node.id;
          const unlocked = isNodeUnlocked(node, stage);
          const isSelected = selectedProblemId === node.id;
          const diffStyle = DIFFICULTY_STYLES[node.difficulty];

          // Subtle foreground parallax float relative to viewport center
          const nodeScreenX = cameraX + node.worldX * fitScale;
          const nodeOffsetRatio = (nodeScreenX - vw * 0.5) / Math.max(1, vw);
          const nodeParallaxX = clamp(-nodeOffsetRatio * 24, -18, 18);
          const nodeParallaxY = clamp(Math.abs(nodeOffsetRatio) * 8, 0, 7);

          return (
            <div
              key={node.id}
              style={{
                left: `${node.worldX}px`,
                top: `${node.worldY}px`,
                transform: `translate3d(calc(-50% + ${nodeParallaxX.toFixed(1)}px), calc(-50% + ${nodeParallaxY.toFixed(1)}px), 0)`,
                willChange: 'transform',
              }}
              className="absolute z-20"
            >
              <div
                className={`sakuga-node ${
                  node.isWarmup ? 'w-[196px]' : 'w-[212px]'
                } border-2 border-[#1D1A4A] rounded-none overflow-visible ${
                  unlocked ? 'bg-white' : 'bg-[#F1F1FA]'
                }`}
                style={{
                  boxShadow: isSelected
                    ? `7px 7px 0 #FF4F9A`
                    : isCompleted
                    ? `5px 5px 0 ${stage.theme.primary}`
                    : node.isWarmup
                    ? `4px 4px 0 #86EFAC`
                    : `5px 5px 0 ${stage.theme.softShadow}`,
                }}
              >
                {/* Node Body Trigger -> Opens Top-Layer Problem Study Inspector */}
                <button
                  type="button"
                  onClick={() => onSelectProblem(node)}
                  className="w-full text-left block focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#FF4F9A] rounded-none cursor-pointer"
                >
                  {/* Sharp Solid Colored Header Strip */}
                  <div
                    className="px-3 py-1.5 border-b-2 border-[#1D1A4A] flex items-center justify-between gap-1.5"
                    style={{
                      backgroundColor: isCompleted
                        ? stage.theme.primary
                        : unlocked
                        ? node.isWarmup
                          ? '#DCFCE7'
                          : stage.theme.skyBg
                        : '#E2E4F5',
                      color: isCompleted ? stage.theme.onPrimary : '#1D1A4A',
                    }}
                  >
                    <div className="flex items-center gap-1.5 min-w-0">
                      <span className="font-mono-num text-xs font-extrabold whitespace-nowrap">
                        LC {node.lcNumber}
                      </span>
                      {isTimed && activeTimer && (
                        <span
                          className="font-mono-num text-[10px] font-extrabold px-1 py-0.5 bg-[#FF4F9A] text-white border border-[#1D1A4A] leading-none inline-flex items-center gap-0.5 whitespace-nowrap"
                          title="Active think timer"
                        >
                          <Clock className="w-2.5 h-2.5" strokeWidth={2.75} />
                          <span>
                            {activeTimer.status === 'expired'
                              ? '00:00'
                              : formatTimerSeconds(activeTimer.remainingSec)}
                          </span>
                        </span>
                      )}
                      {isRevisit && !isTimed && (
                        <Bookmark
                          className={`w-3.5 h-3.5 shrink-0 fill-current ${
                            isCompleted ? 'text-white' : 'text-[#FF4F9A]'
                          }`}
                          strokeWidth={2.5}
                          aria-label="Marked for revisit"
                        />
                      )}
                    </div>

                    {node.isWarmup ? (
                      <span className="text-[10px] font-extrabold px-1.5 py-0.5 bg-white text-[#14532D] border border-[#1D1A4A] rounded-none leading-none inline-flex items-center gap-0.5 shrink-0 whitespace-nowrap">
                        <Zap className="w-2.5 h-2.5 fill-[#22C55E] text-[#14532D]" strokeWidth={2.5} />
                        <span>Warm-Up</span>
                      </span>
                    ) : (
                      <span
                        className="text-[11px] font-extrabold px-1.5 py-0.5 border border-[#1D1A4A] rounded-none leading-none shrink-0"
                        style={{
                          backgroundColor: diffStyle.bg,
                          color: diffStyle.text,
                        }}
                      >
                        {diffStyle.label}
                      </span>
                    )}
                  </div>

                  {/* Problem Title */}
                  <div className="px-3 pt-2.5 pb-2">
                    <div className="flex items-start justify-between gap-1.5">
                      <span className="text-[13px] font-extrabold leading-snug text-[#1D1A4A] line-clamp-2">
                        {node.shortTitle}
                      </span>
                      {!unlocked && (
                        <Lock
                          className="w-4 h-4 shrink-0 text-[#6C6799] mt-0.5"
                          strokeWidth={2.5}
                          aria-label="Locked"
                        />
                      )}
                    </div>
                  </div>
                </button>

                {/* Sharp Action Footer: Direct LeetCode Link + Single-Tick Complete Button */}
                <div className="px-2.5 pb-2.5 pt-1 flex items-center gap-2">
                  {unlocked ? (
                    <>
                      <a
                        href={node.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => {
                          e.stopPropagation();
                          sakugaSound.playExternalLink();
                        }}
                        className="sakuga-btn flex-1 inline-flex items-center justify-center gap-1 px-2 py-1.5 text-[11px] font-extrabold bg-white text-[#1D1A4A] rounded-none whitespace-nowrap"
                        title={`Solve ${node.title} on LeetCode`}
                      >
                        <span>LeetCode</span>
                        <ExternalLink className="w-3 h-3 shrink-0" strokeWidth={2.5} />
                      </a>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onToggleComplete(node);
                        }}
                        className="sakuga-btn flex-1 inline-flex items-center justify-center gap-1 px-2 py-1.5 text-[11px] font-extrabold rounded-none whitespace-nowrap cursor-pointer"
                        style={{
                          backgroundColor: isCompleted ? '#FF4F9A' : stage.theme.primary,
                          color: '#FFFFFF',
                          boxShadow: `3px 3px 0 ${stage.theme.softShadow}`,
                        }}
                      >
                        {isCompleted && <Check className="w-3 h-3 shrink-0" strokeWidth={3.25} />}
                        <span>{isCompleted ? 'Solved' : 'Complete'}</span>
                      </button>
                    </>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onSelectProblem(node)}
                      className="w-full py-1.5 px-2 text-[11px] font-bold bg-[#E6E6F7] text-[#1D1A4A] border-2 border-[#1D1A4A] rounded-none whitespace-nowrap cursor-pointer hover:bg-[#DBDDFC]"
                    >
                      Unlock Previous Node
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
