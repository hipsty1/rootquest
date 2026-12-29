import React, { useEffect, useMemo, useRef, useState } from 'react';
import { CAREER_NODES, LEARNING_NODES } from './data/roadmapData';
import {
  CareerNode,
  LearningNode,
  ProgressFilter,
  ToastNotification,
  UserProgressState,
  ViewportState,
} from './types/roadmap';
import {
  buildCareerNodeMap,
  buildLearningNodeMap,
  computeCareerReadiness,
  computeGlobalMastery,
  computeNodeState,
  getAncestorRoute,
  getDependentCareersForNode,
  getMissingPrerequisites,
  getNodeEntry,
  getUnlockableChildren,
} from './utils/graphLogic';
import {
  exportBackupJson,
  loadProgress,
  parseImportJson,
  resetStoredProgress,
  saveProgress,
} from './utils/storage';
import { CareerPopover } from './components/CareerPopover';
import { HudBar } from './components/HudBar';
import { LockedToast } from './components/LockedToast';
import { QuestDrawer } from './components/QuestDrawer';
import {
  computeFitAllViewport,
  computeFocusViewport,
  computeInitialViewport,
  TreeCanvas,
} from './components/TreeCanvas';

export function App(): React.ReactElement {
  const canvasContainerRef = useRef<HTMLDivElement>(null);

  const [progress, setProgress] = useState<UserProgressState>(() =>
    loadProgress(LEARNING_NODES)
  );
  const [viewport, setViewport] = useState<ViewportState>(() =>
    computeInitialViewport(window.innerWidth, window.innerHeight - 68)
  );
  const [windowWidth, setWindowWidth] = useState<number>(() => window.innerWidth);

  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const [selectedCareerId, setSelectedCareerId] = useState<string | null>(null);
  const [previewCareerId, setPreviewCareerId] = useState<string | null>(null);
  const [progressFilter, setProgressFilter] = useState<ProgressFilter>('all');

  const [shakingNodeId, setShakingNodeId] = useState<string | null>(null);
  const [newlyUnlockedIds, setNewlyUnlockedIds] = useState<string[]>([]);
  const [toast, setToast] = useState<ToastNotification | null>(null);

  const [resetStep, setResetStep] = useState<0 | 1 | 2>(0);

  const toastTimerRef = useRef<number | null>(null);

  const nodeMap = useMemo(() => buildLearningNodeMap(LEARNING_NODES), []);
  const careerMap = useMemo(() => buildCareerNodeMap(CAREER_NODES), []);

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  useEffect(() => {
    const container = canvasContainerRef.current;
    if (container) {
      setViewport(
        computeInitialViewport(container.clientWidth, container.clientHeight)
      );
    }

    function handleResize(): void {
      setWindowWidth(window.innerWidth);
    }

    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  function showToast(notification: Omit<ToastNotification, 'id'>, durationMs = 4600): void {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    const id = `${Date.now()}-${Math.random()}`;
    setToast({ ...notification, id });
    toastTimerRef.current = window.setTimeout(() => {
      setToast((current) => (current?.id === id ? null : current));
    }, durationMs);
  }

  const mastery = useMemo(
    () => computeGlobalMastery(LEARNING_NODES, CAREER_NODES, progress),
    [progress]
  );

  const activeRoute = useMemo(() => {
    if (!previewCareerId) {
      return null;
    }
    return getAncestorRoute(previewCareerId, LEARNING_NODES, CAREER_NODES);
  }, [previewCareerId]);

  const previewCareerReadiness = useMemo(() => {
    if (!previewCareerId) {
      return null;
    }
    return computeCareerReadiness(
      previewCareerId,
      LEARNING_NODES,
      CAREER_NODES,
      progress
    );
  }, [previewCareerId, progress]);

  useEffect(() => {
    if (!selectedNodeId) {
      return;
    }
    const currentState = computeNodeState(
      selectedNodeId,
      LEARNING_NODES,
      progress
    );
    if (currentState === 'locked') {
      setSelectedNodeId(null);
    }
  }, [progress, selectedNodeId]);

  function handleResetCameraToTree(): void {
    const container = canvasContainerRef.current;
    const width = container ? container.clientWidth : window.innerWidth;
    const height = container ? container.clientHeight : window.innerHeight - 68;
    setViewport(computeInitialViewport(width, height));
  }

  function handleFitAllCamera(): void {
    const container = canvasContainerRef.current;
    const width = container ? container.clientWidth : window.innerWidth;
    const height = container ? container.clientHeight : window.innerHeight - 68;
    setViewport(computeFitAllViewport(width, height));
  }

  function focusCameraOnPoint(worldX: number, worldY: number, scale = 0.85): void {
    const container = canvasContainerRef.current;
    const width = container ? container.clientWidth : window.innerWidth;
    const height = container ? container.clientHeight : window.innerHeight - 68;
    setViewport(computeFocusViewport(worldX, worldY, width, height, scale));
  }

  function handleNodeClick(node: LearningNode): void {
    const state = computeNodeState(node.id, LEARNING_NODES, progress);

    if (state === 'locked') {
      setShakingNodeId(null);
      window.requestAnimationFrame(() => {
        setShakingNodeId(node.id);
      });
      window.setTimeout(() => {
        setShakingNodeId((current) => (current === node.id ? null : current));
      }, 400);

      const missingPrereqs = getMissingPrerequisites(
        node.prerequisiteIds,
        LEARNING_NODES,
        progress
      );

      showToast({
        type: 'locked',
        title: 'AKAR INI BELUM TERBUKA',
        message: 'Selesaikan bab pada jalur akar di atasnya terlebih dahulu:',
        items: missingPrereqs.map((item) => item.title),
      });
      return;
    }

    setSelectedCareerId(null);
    setSelectedNodeId(node.id);
  }

  function handleCareerClick(career: CareerNode): void {
    setSelectedNodeId(null);
    setSelectedCareerId(career.id);
  }

  function updateSingleNodeEntry(
    nodeId: string,
    updater: (prevEntry: ReturnType<typeof getNodeEntry>) => ReturnType<typeof getNodeEntry>
  ): UserProgressState {
    const currentEntry = getNodeEntry(nodeId, progress);
    const updatedEntry = updater(currentEntry);
    const nextState: UserProgressState = {
      ...progress,
      nodes: {
        ...progress.nodes,
        [nodeId]: updatedEntry,
      },
    };
    setProgress(nextState);
    return nextState;
  }

  function handleToggleCriterion(nodeId: string, index: 0 | 1 | 2): void {
    updateSingleNodeEntry(nodeId, (entry) => {
      const nextChecked: [boolean, boolean, boolean] = [
        entry.checkedCriteria[0],
        entry.checkedCriteria[1],
        entry.checkedCriteria[2],
      ];
      nextChecked[index] = !nextChecked[index];
      const nextStatus =
        entry.status === 'none' && nextChecked.some(Boolean)
          ? 'in_progress'
          : entry.status;
      return {
        ...entry,
        status: nextStatus,
        checkedCriteria: nextChecked,
        updatedAt: new Date().toISOString(),
      };
    });
  }

  function handleUpdateNotes(nodeId: string, notes: string): void {
    updateSingleNodeEntry(nodeId, (entry) => ({
      ...entry,
      status:
        entry.status === 'none' && notes.trim().length > 0
          ? 'in_progress'
          : entry.status,
      personalNotes: notes,
      updatedAt: new Date().toISOString(),
    }));
  }

  function handleUpdateProofLink(nodeId: string, proofLink: string): void {
    updateSingleNodeEntry(nodeId, (entry) => ({
      ...entry,
      status:
        entry.status === 'none' && proofLink.trim().length > 0
          ? 'in_progress'
          : entry.status,
      proofLink,
      updatedAt: new Date().toISOString(),
    }));
  }

  function handleSetInProgress(nodeId: string): void {
    const node = nodeMap.get(nodeId);
    const currentEntry = getNodeEntry(nodeId, progress);
    const wasCompleted = currentEntry.status === 'completed';

    updateSingleNodeEntry(nodeId, (entry) => ({
      ...entry,
      status: 'in_progress',
      updatedAt: new Date().toISOString(),
    }));

    if (wasCompleted && node) {
      showToast({
        type: 'info',
        title: 'DIKEMBALIKAN KE SEDANG DIPELAJARI',
        message: `"${node.title}" dibuka kembali untuk dipelajari ulang. Catatanmu pada akar di bawahnya tetap aman.`,
      });
    }
  }

  function handleMarkCompleted(nodeId: string): void {
    const completedNode = nodeMap.get(nodeId);
    const prevProgress = progress;
    const nextProgress = updateSingleNodeEntry(nodeId, (entry) => ({
      ...entry,
      status: 'completed',
      checkedCriteria: entry.checkedCriteria.every(Boolean)
        ? entry.checkedCriteria
        : [true, true, true],
      updatedAt: new Date().toISOString(),
    }));

    const cascade = getUnlockableChildren(
      prevProgress,
      nextProgress,
      LEARNING_NODES,
      CAREER_NODES
    );

    const unlockedIds = cascade.newlyUnlockedNodes.map((n) => n.id);
    if (unlockedIds.length > 0) {
      setNewlyUnlockedIds(unlockedIds);
      window.setTimeout(() => {
        setNewlyUnlockedIds([]);
      }, 1900);
    }

    const items: string[] = [
      ...cascade.newlyUnlockedNodes.map((n) => `🔓 Bab Baru Terbuka: ${n.title}`),
      ...cascade.newlyClaimedCareers.map(
        (c) => `🏆 Tolak Ukur Tercapai: ${c.title}`
      ),
    ];

    showToast(
      {
        type: 'unlocked',
        title: completedNode
          ? `✔ PAHAM: ${completedNode.title.toUpperCase()}`
          : '✔ BAB SELESAI DIPAHAMI!',
        message:
          items.length > 0
            ? 'Akar pohon menyala dan membuka pembahasan berikutnya:'
            : 'Pemahaman bab ini telah tersimpan di akar perjalananmu.',
        items,
      },
      5200
    );
  }

  function handleToggleRouteHighlight(careerId: string): void {
    setPreviewCareerId((prev) => (prev === careerId ? null : careerId));
  }

  function handleSelectChapterFromRoute(node: LearningNode): void {
    setSelectedCareerId(null);
    setSelectedNodeId(node.id);
    focusCameraOnPoint(node.position.x - 160, node.position.y, 0.88);
  }

  function handleExportJson(): void {
    const filename = exportBackupJson(progress);
    showToast({
      type: 'info',
      title: 'CADANGAN DISIMPAN',
      message: `Progres belajarmu berhasil diunduh sebagai "${filename}".`,
    });
  }

  function handleImportJsonFile(file: File): void {
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const text = typeof reader.result === 'string' ? reader.result : '';
        const restored = parseImportJson(text, LEARNING_NODES);
        setProgress(restored);
        setSelectedNodeId(null);
        setSelectedCareerId(null);
        showToast({
          type: 'unlocked',
          title: 'PROGRES DIPULIHKAN',
          message: `Catatan dan progres dari "${file.name}" berhasil dimuat.`,
        });
      } catch (err) {
        const message =
          err instanceof Error
            ? err.message
            : 'Gagal membaca file JSON cadangan.';
        showToast({
          type: 'error',
          title: 'GAGAL MEMUAT FILE',
          message,
        });
      }
    };
    reader.onerror = () => {
      showToast({
        type: 'error',
        title: 'GAGAL MEMUAT FILE',
        message: 'Terjadi kesalahan saat membaca file dari perangkat.',
      });
    };
    reader.readAsText(file);
  }

  function handleConfirmFinalReset(): void {
    const fresh = resetStoredProgress(LEARNING_NODES);
    setProgress(fresh);
    setSelectedNodeId(null);
    setSelectedCareerId(null);
    setPreviewCareerId(null);
    setResetStep(0);
    handleResetCameraToTree();
    showToast({
      type: 'info',
      title: 'PERJALANAN DIRESET KE TUNAS AWAL',
      message:
        'Seluruh akar dikembalikan ke awal. Mulailah santai satu bab demi satu bab dari akar paling atas!',
    });
  }

  const selectedNode = selectedNodeId ? nodeMap.get(selectedNodeId) ?? null : null;
  const selectedNodeState = selectedNode
    ? computeNodeState(selectedNode.id, LEARNING_NODES, progress)
    : null;
  const selectedNodeDependents = useMemo(() => {
    if (!selectedNode) {
      return [];
    }
    return getDependentCareersForNode(
      selectedNode.id,
      LEARNING_NODES,
      CAREER_NODES
    );
  }, [selectedNode]);

  const selectedCareer = selectedCareerId
    ? careerMap.get(selectedCareerId) ?? null
    : null;
  const selectedCareerReadiness = useMemo(() => {
    if (!selectedCareer) {
      return null;
    }
    return computeCareerReadiness(
      selectedCareer.id,
      LEARNING_NODES,
      CAREER_NODES,
      progress
    );
  }, [selectedCareer, progress]);

  return (
    <div className="h-screen w-screen flex flex-col overflow-hidden bg-[#0B1519] text-slate-100">
      {/* Desktop Guard Banner for Viewport < 1024px */}
      {windowWidth < 1024 && (
        <div className="bg-amber-950 border-b-2 border-amber-400 px-4 py-1.5 text-center text-xs text-amber-200 font-semibold z-50 shrink-0">
          ⚠ Mode Layar Desktop Direkomendasikan (min-width: 1280px) agar cabang
          akar pohon beringin &amp; panel materi terlihat leluasa.
        </div>
      )}

      {/* Top HUD */}
      <HudBar
        mastery={mastery}
        careers={CAREER_NODES}
        previewCareerId={previewCareerId}
        previewCareerReadiness={previewCareerReadiness}
        onSelectPreviewCareer={(careerId) => {
          setPreviewCareerId(careerId);
          if (careerId) {
            const target = careerMap.get(careerId);
            if (target) {
              focusCameraOnPoint(target.position.x, target.position.y - 260, 0.65);
            }
          }
        }}
        onExportJson={handleExportJson}
        onImportJsonFile={handleImportJsonFile}
        onOpenResetModal={() => setResetStep(1)}
      />

      {/* Main Interactive Multi-Root Banyan Tree Canvas */}
      <main className="relative flex-1 min-h-0">
        <TreeCanvas
          nodes={LEARNING_NODES}
          careers={CAREER_NODES}
          progress={progress}
          viewport={viewport}
          onViewportChange={setViewport}
          selectedNodeId={selectedNodeId}
          selectedCareerId={selectedCareerId}
          activeRoute={activeRoute}
          progressFilter={progressFilter}
          readyCount={mastery.readyCount}
          onSelectProgressFilter={setProgressFilter}
          shakingNodeId={shakingNodeId}
          newlyUnlockedIds={newlyUnlockedIds}
          onNodeClick={handleNodeClick}
          onCareerClick={handleCareerClick}
          onResetToTree={handleResetCameraToTree}
          onFitAll={handleFitAllCamera}
          containerRef={canvasContainerRef}
        />

        {/* Chapter Slide-Over Drawer */}
        {selectedNode && selectedNodeState && selectedNodeState !== 'locked' && (
          <QuestDrawer
            node={selectedNode}
            state={selectedNodeState}
            entry={getNodeEntry(selectedNode.id, progress)}
            dependentCareers={selectedNodeDependents}
            onClose={() => setSelectedNodeId(null)}
            onToggleCriterion={handleToggleCriterion}
            onUpdateNotes={handleUpdateNotes}
            onUpdateProofLink={handleUpdateProofLink}
            onSetInProgress={handleSetInProgress}
            onMarkCompleted={handleMarkCompleted}
            onPreviewCareerRoute={(careerId) => {
              setPreviewCareerId(careerId);
            }}
          />
        )}

        {/* Tolak Ukur Kemampuan Popover */}
        {selectedCareer && selectedCareerReadiness && (
          <CareerPopover
            career={selectedCareer}
            readiness={selectedCareerReadiness}
            nodes={LEARNING_NODES}
            progress={progress}
            isRouteHighlighted={previewCareerId === selectedCareer.id}
            onToggleRouteHighlight={handleToggleRouteHighlight}
            onSelectChapterFromRoute={handleSelectChapterFromRoute}
            onClose={() => setSelectedCareerId(null)}
          />
        )}
      </main>

      {/* Feedback Toast */}
      <LockedToast toast={toast} onDismiss={() => setToast(null)} />

      {/* Double Confirmation Modal for Reset Progress */}
      {resetStep > 0 && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Konfirmasi Reset Progres"
          className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4"
        >
          <div className="w-[440px] max-w-full pixel-panel-highlight p-5 space-y-4">
            <div className="font-pixel text-xs text-red-400">
              {resetStep === 1
                ? '⚠ ULANG DARI TUNAS AWAL? (1/2)'
                : '🚨 KONFIRMASI AKHIR RESET (2/2)'}
            </div>

            {resetStep === 1 ? (
              <p className="text-xs text-slate-200 leading-relaxed m-0">
                Apakah kamu ingin mengulang pohon belajarmu dari akar paling atas?
              </p>
            ) : (
              <p className="text-xs text-red-200 leading-relaxed m-0">
                Seluruh bab yang selesai dan catatan pribadimu di browser ini
                akan dikosongkan. Gunakan tombol <strong>Export</strong> terlebih
                dahulu jika ingin menyimpan cadangan!
              </p>
            )}

            <div className="flex items-center justify-end gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => setResetStep(0)}
                className="pixel-btn cursor-pixel-pointer px-3 py-1.5 text-xs font-semibold"
              >
                Batal
              </button>

              {resetStep === 1 ? (
                <button
                  type="button"
                  onClick={() => setResetStep(2)}
                  className="pixel-btn pixel-btn-amber cursor-pixel-pointer px-3 py-1.5 text-xs font-bold"
                >
                  Lanjut →
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleConfirmFinalReset}
                  className="pixel-btn pixel-btn-red cursor-pixel-pointer px-3 py-1.5 text-xs font-bold"
                >
                  Ya, Reset Sekarang
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
