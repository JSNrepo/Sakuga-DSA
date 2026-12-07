/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { ProblemNode, SakugaToastElement, TrailStorageState } from './types';
import { PATTERN_STAGES, PROBLEM_BY_ID } from './data/stages';
import { TopBar } from './components/TopBar';
import { AdventureMap } from './components/AdventureMap';
import { NodeInspector } from './components/NodeInspector';
import { StageJumpBar } from './components/StageJumpBar';
import { SakugaToastHost } from './components/SakugaControls';
import { sakugaSound } from './utils/sakugaSound';

const STORAGE_KEY = 'sakuga_dsa_trail_v1';

function loadStoredState(): TrailStorageState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return { completedIds: [], freeSkip: false, lastStageId: 1, soundEnabled: true };
    }
    const parsed = JSON.parse(raw) as Partial<TrailStorageState>;
    const validIds = Array.isArray(parsed.completedIds)
      ? parsed.completedIds.filter((id): id is number => typeof id === 'number' && PROBLEM_BY_ID.has(id))
      : [];
    const lastStageId =
      typeof parsed.lastStageId === 'number' &&
      parsed.lastStageId >= 1 &&
      parsed.lastStageId <= PATTERN_STAGES.length
        ? parsed.lastStageId
        : 1;

    return {
      completedIds: Array.from(new Set(validIds)),
      freeSkip: Boolean(parsed.freeSkip),
      lastStageId,
      soundEnabled: parsed.soundEnabled !== false,
    };
  } catch {
    return { completedIds: [], freeSkip: false, lastStageId: 1, soundEnabled: true };
  }
}

export default function App() {
  const initial = useMemo(() => loadStoredState(), []);

  const [completedIds, setCompletedIds] = useState<number[]>(initial.completedIds);
  const [freeSkip, setFreeSkip] = useState<boolean>(initial.freeSkip);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(initial.soundEnabled !== false);
  const [activeStageId, setActiveStageId] = useState<number>(initial.lastStageId);
  const [selectedProblemId, setSelectedProblemId] = useState<number | null>(null);
  const [panRequest, setPanRequest] = useState<{ stageId: number; nonce: number } | null>(() =>
    initial.lastStageId > 1 ? { stageId: initial.lastStageId, nonce: 1 } : null
  );

  const toastRef = useRef<SakugaToastElement | null>(null);

  const completedSet = useMemo(() => new Set<number>(completedIds), [completedIds]);

  useEffect(() => {
    sakugaSound.setEnabled(soundEnabled);
  }, [soundEnabled]);

  useEffect(() => {
    try {
      const payload: TrailStorageState = {
        completedIds,
        freeSkip,
        lastStageId: activeStageId,
        soundEnabled,
      };
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage quota or private-mode errors gracefully
    }
  }, [completedIds, freeSkip, activeStageId, soundEnabled]);

  const showToast = useCallback((message: string) => {
    const el = toastRef.current;
    if (el && typeof el.show === 'function') {
      el.show(message);
    }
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
      setSelectedProblemId(problem.id);
    },
    [freeSkip, completedSet]
  );

  const handleCloseInspector = useCallback(() => {
    sakugaSound.playInspectorClose();
    setSelectedProblemId(null);
  }, []);

  const handleFreeSkipChange = useCallback(
    (enabled: boolean) => {
      sakugaSound.playToggle(enabled);
      setFreeSkip(enabled);
      showToast(enabled ? 'Free-Skip: All 50 Open' : 'Sequential Path Restored');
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
  const selectedStage = selectedProblem ? PATTERN_STAGES[selectedProblem.stageId - 1] ?? null : null;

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

  return (
    <div className="h-screen w-screen flex flex-col overflow-hidden bg-[#F7F7FF] text-[#1D1A4A]">
      <TopBar
        freeSkip={freeSkip}
        onFreeSkipChange={handleFreeSkipChange}
        soundEnabled={soundEnabled}
        onToggleSound={handleToggleSound}
      />

      <main className="relative flex-1 flex flex-col min-h-0 overflow-hidden">
        <AdventureMap
          completedSet={completedSet}
          freeSkip={freeSkip}
          selectedProblemId={selectedProblemId}
          isPopupOpen={selectedProblemId !== null}
          onSelectProblem={handleSelectProblem}
          onToggleComplete={handleToggleComplete}
          onActiveStageChange={setActiveStageId}
          panRequest={panRequest}
        />
      </main>

      <StageJumpBar
        activeStageId={activeStageId}
        completedSet={completedSet}
        onJumpToStage={handleJumpToStage}
      />

      {/* Top-Layer Problem Inspector */}
      <NodeInspector
        problem={selectedProblem}
        stage={selectedStage}
        isCompleted={selectedProblem ? completedSet.has(selectedProblem.id) : false}
        isUnlocked={selectedUnlocked}
        previousProblem={selectedPrevious}
        nextProblem={selectedNext}
        onClose={handleCloseInspector}
        onToggleComplete={handleToggleComplete}
        onEnableFreeSkip={() => handleFreeSkipChange(true)}
        onInspectProblem={handleSelectProblem}
      />

      <SakugaToastHost toastRef={toastRef} />
    </div>
  );
}
