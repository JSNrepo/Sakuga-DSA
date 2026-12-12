/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type {
  ActiveTimerState,
  ProblemNode,
  SakugaToastElement,
  TrailStorageState,
} from './types';
import { PATTERN_STAGES, PROBLEM_BY_ID } from './data/stages';
import { TopBar } from './components/TopBar';
import { AdventureMap } from './components/AdventureMap';
import { NodeInspector } from './components/NodeInspector';
import { StagePrimerDrawer } from './components/StagePrimerDrawer';
import { RevisitDrawer } from './components/RevisitDrawer';
import { TimerAlertBanner } from './components/TimerAlertBanner';
import { StageJumpBar } from './components/StageJumpBar';
import { SakugaToastHost } from './components/SakugaControls';
import { sakugaSound } from './utils/sakugaSound';
import {
  type BrowserNotificationState,
  getBrowserNotificationState,
  getDefaultTimerSeconds,
  requestBrowserNotificationPermission,
  sendTimerExpiredPushNotification,
} from './utils/notifications';

const STORAGE_KEY = 'sakuga_dsa_trail_v1';
const BASE_DOCUMENT_TITLE = 'Sakuga DSA Trail';

function sanitizeStoredTimer(raw: unknown): ActiveTimerState | null {
  if (!raw || typeof raw !== 'object') return null;
  const t = raw as Partial<ActiveTimerState>;
  if (typeof t.problemId !== 'number' || !PROBLEM_BY_ID.has(t.problemId)) return null;
  if (typeof t.durationSec !== 'number' || t.durationSec <= 0) return null;
  if (t.status !== 'running' && t.status !== 'paused' && t.status !== 'expired') return null;

  if (t.status === 'running' && typeof t.endsAt === 'number') {
    const remainingSec = Math.max(0, Math.ceil((t.endsAt - Date.now()) / 1000));
    if (remainingSec <= 0) {
      return {
        problemId: t.problemId,
        durationSec: t.durationSec,
        remainingSec: 0,
        endsAt: null,
        status: 'expired',
      };
    }
    return {
      problemId: t.problemId,
      durationSec: t.durationSec,
      remainingSec,
      endsAt: t.endsAt,
      status: 'running',
    };
  }

  return {
    problemId: t.problemId,
    durationSec: t.durationSec,
    remainingSec: Math.max(0, typeof t.remainingSec === 'number' ? t.remainingSec : 0),
    endsAt: null,
    status: t.status === 'running' ? 'paused' : t.status,
  };
}

function loadStoredState(): {
  completedIds: number[];
  revisitIds: number[];
  learnedConceptIds: string[];
  activeTimer: ActiveTimerState | null;
  freeSkip: boolean;
  lastStageId: number;
  soundEnabled: boolean;
} {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return {
        completedIds: [],
        revisitIds: [],
        learnedConceptIds: [],
        activeTimer: null,
        freeSkip: false,
        lastStageId: 1,
        soundEnabled: true,
      };
    }
    const parsed = JSON.parse(raw) as Partial<TrailStorageState>;
    const validCompleted = Array.isArray(parsed.completedIds)
      ? parsed.completedIds.filter((id): id is number => typeof id === 'number' && PROBLEM_BY_ID.has(id))
      : [];
    const validRevisit = Array.isArray(parsed.revisitIds)
      ? parsed.revisitIds.filter((id): id is number => typeof id === 'number' && PROBLEM_BY_ID.has(id))
      : [];
    const validConcepts = Array.isArray(parsed.learnedConceptIds)
      ? parsed.learnedConceptIds.filter((id): id is string => typeof id === 'string')
      : [];
    const lastStageId =
      typeof parsed.lastStageId === 'number' &&
      parsed.lastStageId >= 1 &&
      parsed.lastStageId <= PATTERN_STAGES.length
        ? parsed.lastStageId
        : 1;

    return {
      completedIds: Array.from(new Set(validCompleted)),
      revisitIds: Array.from(new Set(validRevisit)),
      learnedConceptIds: Array.from(new Set(validConcepts)),
      activeTimer: sanitizeStoredTimer(parsed.activeTimer),
      freeSkip: Boolean(parsed.freeSkip),
      lastStageId,
      soundEnabled: parsed.soundEnabled !== false,
    };
  } catch {
    return {
      completedIds: [],
      revisitIds: [],
      learnedConceptIds: [],
      activeTimer: null,
      freeSkip: false,
      lastStageId: 1,
      soundEnabled: true,
    };
  }
}

export default function App() {
  const initial = useMemo(() => loadStoredState(), []);

  const [completedIds, setCompletedIds] = useState<number[]>(initial.completedIds);
  const [revisitIds, setRevisitIds] = useState<number[]>(initial.revisitIds);
  const [learnedConceptIds, setLearnedConceptIds] = useState<string[]>(initial.learnedConceptIds);
  const [activeTimer, setActiveTimer] = useState<ActiveTimerState | null>(initial.activeTimer);
  const [freeSkip, setFreeSkip] = useState<boolean>(initial.freeSkip);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(initial.soundEnabled);
  const [activeStageId, setActiveStageId] = useState<number>(initial.lastStageId);

  // Exclusive right-side overlay states (at most one open at any time)
  const [selectedProblemId, setSelectedProblemId] = useState<number | null>(null);
  const [primerStageId, setPrimerStageId] = useState<number | null>(null);
  const [primerReturnProblemId, setPrimerReturnProblemId] = useState<number | null>(null);
  const [revisitOpen, setRevisitOpen] = useState<boolean>(false);

  const [notificationState, setNotificationState] = useState<BrowserNotificationState>(() =>
    getBrowserNotificationState()
  );

  const [panRequest, setPanRequest] = useState<{ stageId: number; nonce: number } | null>(() =>
    initial.lastStageId > 1 ? { stageId: initial.lastStageId, nonce: 1 } : null
  );

  const toastRef = useRef<SakugaToastElement | null>(null);
  const notifiedExpiryKeyRef = useRef<string | null>(null);

  const completedSet = useMemo(() => new Set<number>(completedIds), [completedIds]);
  const revisitSet = useMemo(() => new Set<number>(revisitIds), [revisitIds]);
  const learnedConceptSet = useMemo(() => new Set<string>(learnedConceptIds), [learnedConceptIds]);

  useEffect(() => {
    sakugaSound.setEnabled(soundEnabled);
  }, [soundEnabled]);

  useEffect(() => {
    try {
      const payload: TrailStorageState = {
        completedIds,
        revisitIds,
        learnedConceptIds,
        activeTimer,
        freeSkip,
        lastStageId: activeStageId,
        soundEnabled,
      };
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage quota or private-mode errors gracefully
    }
  }, [
    completedIds,
    revisitIds,
    learnedConceptIds,
    activeTimer,
    freeSkip,
    activeStageId,
    soundEnabled,
  ]);

  const showToast = useCallback((message: string) => {
    const el = toastRef.current;
    if (el && typeof el.show === 'function') {
      el.show(message);
    }
  }, []);

  // Wall-clock countdown synchronization (resilient to background tabs & minimized windows)
  useEffect(() => {
    if (!activeTimer || activeTimer.status !== 'running' || !activeTimer.endsAt) {
      return;
    }

    const syncClock = () => {
      setActiveTimer((prev) => {
        if (!prev || prev.status !== 'running' || !prev.endsAt) return prev;
        const remainingSec = Math.max(0, Math.ceil((prev.endsAt - Date.now()) / 1000));
        if (remainingSec <= 0) {
          return {
            ...prev,
            remainingSec: 0,
            endsAt: null,
            status: 'expired',
          };
        }
        if (remainingSec === prev.remainingSec) return prev;
        return { ...prev, remainingSec };
      });
    };

    syncClock();
    const intervalId = window.setInterval(syncClock, 1000);
    const onVisibility = () => {
      if (document.visibilityState === 'visible') {
        syncClock();
      }
    };
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      window.clearInterval(intervalId);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [activeTimer?.status, activeTimer?.endsAt]);

  // Fire OS browser push notification + Sakuga chime + document title alert on timer expiry
  useEffect(() => {
    if (!activeTimer || activeTimer.status !== 'expired') {
      document.title = BASE_DOCUMENT_TITLE;
      return;
    }

    const problem = PROBLEM_BY_ID.get(activeTimer.problemId);
    if (!problem) return;

    document.title = `Time's Up — Go Watch a Tutorial! | ${BASE_DOCUMENT_TITLE}`;

    const expiryKey = `${problem.id}:${activeTimer.durationSec}`;
    if (notifiedExpiryKeyRef.current !== expiryKey) {
      notifiedExpiryKeyRef.current = expiryKey;
      sakugaSound.playTimerExpired();
      sendTimerExpiredPushNotification(problem);
    }

    return () => {
      document.title = BASE_DOCUMENT_TITLE;
    };
  }, [activeTimer]);

  const handleRequestNotifications = useCallback(async () => {
    const perm = await requestBrowserNotificationPermission();
    setNotificationState(perm);
    if (perm === 'granted') {
      showToast('Browser Push Alerts Enabled');
    }
  }, [showToast]);

  const handleStartTimer = useCallback(
    (problem: ProblemNode) => {
      const durationSec = getDefaultTimerSeconds(problem.difficulty, problem.isWarmup);
      notifiedExpiryKeyRef.current = null;
      sakugaSound.playTimerStart();
      setActiveTimer({
        problemId: problem.id,
        durationSec,
        remainingSec: durationSec,
        endsAt: Date.now() + durationSec * 1000,
        status: 'running',
      });

      if (getBrowserNotificationState() === 'default') {
        void requestBrowserNotificationPermission().then((perm) => {
          setNotificationState(perm);
        });
      }
    },
    []
  );

  const handlePauseTimer = useCallback(() => {
    setActiveTimer((prev) => {
      if (!prev || prev.status !== 'running') return prev;
      const remainingSec = prev.endsAt
        ? Math.max(0, Math.ceil((prev.endsAt - Date.now()) / 1000))
        : prev.remainingSec;
      return {
        ...prev,
        remainingSec,
        endsAt: null,
        status: 'paused',
      };
    });
  }, []);

  const handleResumeTimer = useCallback(() => {
    sakugaSound.playTimerStart();
    setActiveTimer((prev) => {
      if (!prev || prev.status !== 'paused' || prev.remainingSec <= 0) return prev;
      return {
        ...prev,
        endsAt: Date.now() + prev.remainingSec * 1000,
        status: 'running',
      };
    });
  }, []);

  const handleResetTimer = useCallback((problem: ProblemNode) => {
    const durationSec = getDefaultTimerSeconds(problem.difficulty, problem.isWarmup);
    notifiedExpiryKeyRef.current = null;
    sakugaSound.playTimerStart();
    setActiveTimer({
      problemId: problem.id,
      durationSec,
      remainingSec: durationSec,
      endsAt: Date.now() + durationSec * 1000,
      status: 'running',
    });
  }, []);

  const handleClearTimer = useCallback(() => {
    notifiedExpiryKeyRef.current = null;
    setActiveTimer(null);
  }, []);

  const handleToggleSound = useCallback(() => {
    setSoundEnabled((prev) => {
      const next = !prev;
      sakugaSound.setEnabled(next);
      if (next) {
        sakugaSound.playSoundEnabledCue();
      }
      return next;
    });
  }, []);

  const handleToggleComplete = useCallback(
    (problem: ProblemNode) => {
      const stage = PATTERN_STAGES[problem.stageId - 1];
      setCompletedIds((prev) => {
        const exists = prev.includes(problem.id);
        const next = exists ? prev.filter((id) => id !== problem.id) : [...prev, problem.id];

        if (exists) {
          sakugaSound.playNodeUncomplete();
        } else if (stage) {
          // Clear an active timer for this problem once completed
          setActiveTimer((curr) => (curr?.problemId === problem.id ? null : curr));

          const total = stage.problems.length;
          const nextSet = new Set(next);
          const solvedCount = stage.problems.filter((p) => nextSet.has(p.id)).length;

          if (solvedCount === total) {
            sakugaSound.playStageClear();
            showToast(`Stage ${stage.code} Cleared!`);
          } else {
            sakugaSound.playNodeComplete();
            showToast(`LC ${problem.lcNumber} Completed!`);
          }
        }
        return next;
      });
    },
    [showToast]
  );

  const handleToggleRevisit = useCallback(
    (problem: ProblemNode) => {
      setRevisitIds((prev) => {
        const exists = prev.includes(problem.id);
        if (exists) {
          sakugaSound.playInspectorClose();
          showToast(`Removed LC ${problem.lcNumber} from Revisit`);
          return prev.filter((id) => id !== problem.id);
        }
        sakugaSound.playInspectorOpen();
        showToast(`Flagged LC ${problem.lcNumber} for Revisit`);
        return [...prev, problem.id];
      });
    },
    [showToast]
  );

  const handleRemoveRevisitById = useCallback((problemId: number) => {
    sakugaSound.playInspectorClose();
    setRevisitIds((prev) => prev.filter((id) => id !== problemId));
  }, []);

  const handleToggleConcept = useCallback((conceptId: string) => {
    setLearnedConceptIds((prev) => {
      const exists = prev.includes(conceptId);
      if (exists) {
        sakugaSound.playInspectorClose();
        return prev.filter((id) => id !== conceptId);
      }
      sakugaSound.playInspectorOpen();
      return [...prev, conceptId];
    });
  }, []);

  const handleSelectProblem = useCallback(
    (problem: ProblemNode) => {
      const stage = PATTERN_STAGES[problem.stageId - 1];
      const unlocked =
        freeSkip ||
        problem.indexInStage === 0 ||
        (stage ? completedSet.has(stage.problems[problem.indexInStage - 1].id) : true);

      if (unlocked) {
        sakugaSound.playInspectorOpen();
      } else {
        sakugaSound.playLockedTap();
      }
      setPrimerStageId(null);
      setPrimerReturnProblemId(null);
      setRevisitOpen(false);
      setSelectedProblemId(problem.id);
    },
    [freeSkip, completedSet]
  );

  const handleJumpAndInspectProblem = useCallback(
    (problem: ProblemNode) => {
      sakugaSound.playStageJump();
      setActiveStageId(problem.stageId);
      setPanRequest((prev) => ({ stageId: problem.stageId, nonce: (prev?.nonce ?? 0) + 1 }));
      setPrimerStageId(null);
      setPrimerReturnProblemId(null);
      setRevisitOpen(false);
      setSelectedProblemId(problem.id);
    },
    []
  );

  const handleOpenStagePrimer = useCallback((stageId: number, fromProblemId?: number) => {
    sakugaSound.playInspectorOpen();
    setSelectedProblemId(null);
    setRevisitOpen(false);
    setPrimerStageId(stageId);
    setPrimerReturnProblemId(fromProblemId ?? null);
  }, []);

  const handleCloseStagePrimer = useCallback(() => {
    sakugaSound.playInspectorClose();
    setPrimerStageId(null);
    setPrimerReturnProblemId(null);
  }, []);

  const handleToggleRevisitDrawer = useCallback(() => {
    setRevisitOpen((prev) => {
      const next = !prev;
      if (next) {
        sakugaSound.playInspectorOpen();
        setSelectedProblemId(null);
        setPrimerStageId(null);
        setPrimerReturnProblemId(null);
      } else {
        sakugaSound.playInspectorClose();
      }
      return next;
    });
  }, []);

  const handleCloseInspector = useCallback(() => {
    sakugaSound.playInspectorClose();
    setSelectedProblemId(null);
  }, []);

  const handleFreeSkipChange = useCallback(
    (enabled: boolean) => {
      sakugaSound.playToggle(enabled);
      setFreeSkip(enabled);
      showToast(enabled ? 'Free-Skip: All Nodes Open' : 'Sequential Path Restored');
    },
    [showToast]
  );

  const handleJumpToStage = useCallback((stageId: number) => {
    sakugaSound.playStageJump();
    setActiveStageId(stageId);
    setPanRequest((prev) => ({ stageId, nonce: (prev?.nonce ?? 0) + 1 }));
  }, []);

  const selectedProblem =
    selectedProblemId !== null ? PROBLEM_BY_ID.get(selectedProblemId) ?? null : null;
  const selectedStage = selectedProblem
    ? PATTERN_STAGES[selectedProblem.stageId - 1] ?? null
    : null;

  const primerStage = primerStageId !== null ? PATTERN_STAGES[primerStageId - 1] ?? null : null;
  const primerReturnProblem =
    primerReturnProblemId !== null ? PROBLEM_BY_ID.get(primerReturnProblemId) ?? null : null;

  const activeTimerProblem = activeTimer ? PROBLEM_BY_ID.get(activeTimer.problemId) ?? null : null;
  const expiredTimerProblem =
    activeTimer?.status === 'expired' ? activeTimerProblem : null;

  const revisitProblems = useMemo(
    () =>
      revisitIds
        .map((id) => PROBLEM_BY_ID.get(id))
        .filter((p): p is ProblemNode => Boolean(p))
        .sort((a, b) => a.stageId - b.stageId || a.indexInStage - b.indexInStage),
    [revisitIds]
  );

  const selectedPrevious =
    selectedProblem && selectedStage && selectedProblem.indexInStage > 0
      ? selectedStage.problems[selectedProblem.indexInStage - 1]
      : null;

  const selectedNext =
    selectedProblem &&
    selectedStage &&
    selectedProblem.indexInStage < selectedStage.problems.length - 1
      ? selectedStage.problems[selectedProblem.indexInStage + 1]
      : null;

  const selectedUnlocked = useMemo(() => {
    if (!selectedProblem || !selectedStage) return false;
    if (freeSkip || selectedProblem.indexInStage === 0) return true;
    const prev = selectedStage.problems[selectedProblem.indexInStage - 1];
    return prev ? completedSet.has(prev.id) : true;
  }, [selectedProblem, selectedStage, freeSkip, completedSet]);

  const isAnyOverlayOpen =
    selectedProblemId !== null || primerStageId !== null || revisitOpen;

  return (
    <div className="h-screen w-screen flex flex-col overflow-hidden bg-[#F7F7FF] text-[#1D1A4A]">
      <TopBar
        freeSkip={freeSkip}
        onFreeSkipChange={handleFreeSkipChange}
        soundEnabled={soundEnabled}
        onToggleSound={handleToggleSound}
        revisitCount={revisitProblems.length}
        isRevisitOpen={revisitOpen}
        onToggleRevisitDrawer={handleToggleRevisitDrawer}
        activeTimer={activeTimer}
        activeTimerProblem={activeTimerProblem}
        onOpenTimerProblem={handleJumpAndInspectProblem}
        onPauseTimer={handlePauseTimer}
        onResumeTimer={handleResumeTimer}
        onClearTimer={handleClearTimer}
      />

      <main className="relative flex-1 flex flex-col min-h-0 overflow-hidden">
        <AdventureMap
          completedSet={completedSet}
          revisitSet={revisitSet}
          learnedConceptSet={learnedConceptSet}
          activeTimer={activeTimer}
          freeSkip={freeSkip}
          selectedProblemId={selectedProblemId}
          isPopupOpen={isAnyOverlayOpen}
          onSelectProblem={handleSelectProblem}
          onToggleComplete={handleToggleComplete}
          onOpenStagePrimer={(stageId) => handleOpenStagePrimer(stageId)}
          onActiveStageChange={setActiveStageId}
          panRequest={panRequest}
        />
      </main>

      <StageJumpBar
        activeStageId={activeStageId}
        completedSet={completedSet}
        onJumpToStage={handleJumpToStage}
      />

      {/* Top-Layer Time's Up Alert Banner (Strictly "Go Watch a Tutorial", Zero Links) */}
      <TimerAlertBanner
        problem={expiredTimerProblem}
        onOpenProblem={handleJumpAndInspectProblem}
        onRestartTimer={handleResetTimer}
        onDismiss={handleClearTimer}
      />

      {/* Top-Layer Problem Study Inspector */}
      <NodeInspector
        problem={selectedProblem}
        stage={selectedStage}
        completedSet={completedSet}
        isCompleted={selectedProblem ? completedSet.has(selectedProblem.id) : false}
        isRevisit={selectedProblem ? revisitSet.has(selectedProblem.id) : false}
        isUnlocked={selectedUnlocked}
        previousProblem={selectedPrevious}
        nextProblem={selectedNext}
        activeTimer={activeTimer}
        notificationState={notificationState}
        onClose={handleCloseInspector}
        onToggleComplete={handleToggleComplete}
        onToggleRevisit={handleToggleRevisit}
        onEnableFreeSkip={() => handleFreeSkipChange(true)}
        onInspectProblem={handleSelectProblem}
        onOpenStagePrimer={(stageId, fromProblemId) =>
          handleOpenStagePrimer(stageId, fromProblemId)
        }
        onStartTimer={handleStartTimer}
        onPauseTimer={handlePauseTimer}
        onResumeTimer={handleResumeTimer}
        onResetTimer={handleResetTimer}
        onClearTimer={handleClearTimer}
        onRequestNotifications={handleRequestNotifications}
      />

      {/* Top-Layer Chapter Story & Zero-to-One Beginner Prerequisites Drawer */}
      <StagePrimerDrawer
        stage={primerStage}
        learnedConceptSet={learnedConceptSet}
        returnProblem={primerReturnProblem}
        onToggleConcept={handleToggleConcept}
        onClose={handleCloseStagePrimer}
        onOpenProblem={handleSelectProblem}
      />

      {/* Top-Layer Spaced-Repetition Revisit Queue Drawer */}
      <RevisitDrawer
        isOpen={revisitOpen}
        revisitProblems={revisitProblems}
        completedSet={completedSet}
        onClose={() => {
          sakugaSound.playInspectorClose();
          setRevisitOpen(false);
        }}
        onJumpToProblem={handleJumpAndInspectProblem}
        onRemoveRevisit={handleRemoveRevisitById}
      />

      <SakugaToastHost toastRef={toastRef} />
    </div>
  );
}
