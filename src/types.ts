export type Difficulty = 'Easy' | 'Medium' | 'Hard';

export type SceneryKind =
  | 'arrays-torii'
  | 'pointers-bridges'
  | 'window-shinkansen'
  | 'stack-pagoda'
  | 'bsearch-dojo'
  | 'linked-clockwork'
  | 'trees-bonsai'
  | 'heaps-summit'
  | 'backtrack-origami'
  | 'graphs-archipelago'
  | 'intervals-sundial'
  | 'dp-celestial';

export interface ProblemNode {
  id: number;
  lcNumber: number;
  title: string;
  shortTitle: string;
  url: string;
  difficulty: Difficulty;
  practiceLevel: 'L1' | 'L2' | 'L3' | 'L4';
  companies: string[];
  isPremium?: boolean;
  /** True for fast, very-easy warm-up mini-levels placed before a stage's main problems */
  isWarmup?: boolean;
  /** LeetCode numbers of main problems in this stage that this warm-up directly prepares you for */
  preparesForLc?: number[];
  stageId: number;
  indexInStage: number;
  /** World X coordinate inside the continuous horizontal canvas */
  worldX: number;
  /** World Y coordinate inside the continuous horizontal canvas */
  worldY: number;
}

export interface StagePrerequisite {
  id: string;
  title: string;
  analogy: string;
  explanation: string;
}

export interface PatternTrigger {
  cue: string;
  action: string;
}

export interface StageStudyGuide {
  stageId: number;
  chapterTitle: string;
  storyPrologue: string;
  speedUpgrade: string;
  prerequisites: StagePrerequisite[];
  triggers: PatternTrigger[];
}

export interface ProblemApproach {
  name: string;
  timeComplexity: string;
  spaceComplexity: string;
  summary: string;
  isOptimal?: boolean;
}

export interface ProblemStory {
  episodeTitle: string;
  setup: string;
  victoryBeat: string;
}

export interface ProblemStudyGuide {
  problemId: number;
  story: ProblemStory;
  approaches: ProblemApproach[];
  hint: string;
  pitfalls: string[];
}

export type TimerStatus = 'running' | 'paused' | 'expired';

export interface ActiveTimerState {
  problemId: number;
  durationSec: number;
  remainingSec: number;
  endsAt: number | null;
  status: TimerStatus;
}

export interface StageTheme {
  /** Solid bright high-contrast sky/background color */
  skyBg: string;
  /** Solid terrain / hill foreground color */
  groundBg: string;
  /** Secondary solid accent hill/pattern tone */
  midBg: string;
  /** Dominant vibrant stage color (buttons, completed trail, header band) */
  primary: string;
  /** Text color on top of primary fill (WCAG AA compliant) */
  onPrimary: string;
  /** Secondary vibrant highlight color */
  accent: string;
  /** Text color on top of accent fill */
  onAccent: string;
  /** Sakuga soft colored cel-shadow matching the stage palette */
  softShadow: string;
  /** Crisp Sakuga indigo ink border color */
  ink: string;
  /** Uncompleted road/trail color */
  roadIdle: string;
  /** Completed energy trail color */
  roadDone: string;
  /** Solid panel tint for stage header card */
  cardBg: string;
  /** Optional generated anime panoramic illustration path */
  backdropImage?: string;
  /** Scenery illustration identifier */
  scenery: SceneryKind;
}

export interface PatternStage {
  id: number;
  code: string;
  name: string;
  shortName: string;
  realmTitle: string;
  theme: StageTheme;
  startX: number;
  width: number;
  problems: ProblemNode[];
}

export interface TrailStorageState {
  completedIds: number[];
  revisitIds?: number[];
  learnedConceptIds?: string[];
  activeTimer?: ActiveTimerState | null;
  freeSkip: boolean;
  lastStageId: number;
  soundEnabled?: boolean;
}

export interface SakugaButtonElement extends HTMLElement {
  variant?: string;
  disabled?: boolean;
  done: (durationMs?: number) => void;
  impact: () => void;
}

export interface SakugaToggleElement extends HTMLElement {
  checked: boolean;
  disabled: boolean;
  flip: () => void;
}

export interface SakugaCheckboxElement extends HTMLElement {
  checked: boolean;
  disabled: boolean;
}

export interface SakugaProgressElement extends HTMLElement {
  value: number;
  done: boolean;
  set: (value: number, instant?: boolean) => void;
  reset: () => void;
}

export interface SakugaTooltipElement extends HTMLElement {
  open: boolean;
  show: () => void;
  hide: () => void;
}

export interface SakugaToastElement extends HTMLElement {
  open: boolean;
  show: (message?: string) => void;
  hide: () => void;
}
