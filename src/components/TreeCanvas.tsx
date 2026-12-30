import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  TREE_CENTER_X,
  WORLD_HEIGHT,
  WORLD_WIDTH,
} from '../data/roadmapData';
import {
  AncestorRoute,
  CareerNode,
  CareerReadiness,
  DustParticle,
  LearningNode,
  NodeState,
  ProgressFilter,
  UserProgressState,
  ViewportState,
} from '../types/roadmap';
import {
  computeCareerReadiness,
  computeNodeState,
  getAllRootEdges,
  getNodeEntry,
  isNodeEffectivelyCompleted,
  RootEdge,
} from '../utils/graphLogic';
import {
  BanyanTreeSprite,
  CareerTreasureSprite,
  CheckmarkSprite,
  LearningNodeSprite,
  PadlockSprite,
} from './PixelSprites';

const MIN_ZOOM = 0.19;
const MAX_ZOOM = 1.85;

export function clampZoom(scale: number): number {
  return Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, Number(scale.toFixed(3))));
}

/**
 * Strictly clamps viewport (x, y, scale) so scrolling or dragging NEVER goes
 * outside the world sky/soil boundaries into empty void.
 */
export function clampViewport(
  vp: ViewportState,
  containerWidth: number,
  containerHeight: number
): ViewportState {
  const safeW = Math.max(320, containerWidth);
  const safeH = Math.max(240, containerHeight);
  const scale = clampZoom(vp.scale);

  const scaledWorldW = WORLD_WIDTH * scale;
  const scaledWorldH = WORLD_HEIGHT * scale;

  let x: number;
  if (scaledWorldW <= safeW) {
    x = Math.round((safeW - scaledWorldW) / 2);
  } else {
    const minX = Math.round(safeW - scaledWorldW);
    const maxX = 0;
    x = Math.min(maxX, Math.max(minX, Math.round(vp.x)));
  }

  let y: number;
  if (scaledWorldH <= safeH) {
    y = Math.round((safeH - scaledWorldH) / 2);
  } else {
    const minY = Math.round(safeH - scaledWorldH);
    const maxY = 0;
    y = Math.min(maxY, Math.max(minY, Math.round(vp.y)));
  }

  return { x, y, scale };
}

export function computeInitialViewport(
  containerWidth: number,
  containerHeight: number
): ViewportState {
  const scale = clampZoom(Math.min(0.92, containerWidth / 1500));
  const rawX = Math.round(containerWidth / 2 - TREE_CENTER_X * scale);
  const rawY = 0;
  return clampViewport({ x: rawX, y: rawY, scale }, containerWidth, containerHeight);
}

export function computeFitAllViewport(
  containerWidth: number,
  containerHeight: number
): ViewportState {
  const padding = 24;
  const scaleX = (containerWidth - padding * 2) / WORLD_WIDTH;
  const scaleY = (containerHeight - padding * 2) / WORLD_HEIGHT;
  const scale = clampZoom(Math.min(scaleX, scaleY));
  const rawX = Math.round((containerWidth - WORLD_WIDTH * scale) / 2);
  const rawY = Math.round((containerHeight - WORLD_HEIGHT * scale) / 2);
  return clampViewport({ x: rawX, y: rawY, scale }, containerWidth, containerHeight);
}

export function computeFocusViewport(
  worldX: number,
  worldY: number,
  containerWidth: number,
  containerHeight: number,
  targetScale = 0.85
): ViewportState {
  const scale = clampZoom(targetScale);
  const rawX = Math.round(containerWidth / 2 - worldX * scale);
  const rawY = Math.round(containerHeight / 2 - worldY * scale);
  return clampViewport({ x: rawX, y: rawY, scale }, containerWidth, containerHeight);
}

const C = TREE_CENTER_X;
const DECORATIVE_ROOT_FIBERS: Array<{ d: string; width: number }> = [
  { d: `M ${C - 140} 220 C ${C - 240} 260, ${C - 420} 280, ${C - 620} 355`, width: 7 },
  { d: `M ${C - 420} 292 C ${C - 480} 330, ${C - 520} 375, ${C - 580} 420`, width: 4 },
  { d: `M ${C - 85} 220 C ${C - 170} 295, ${C - 260} 365, ${C - 360} 470`, width: 6 },
  { d: `M ${C - 245} 375 C ${C - 290} 420, ${C - 305} 465, ${C - 325} 520`, width: 3.5 },
  { d: `M ${C + 85} 220 C ${C + 170} 295, ${C + 260} 365, ${C + 360} 470`, width: 6 },
  { d: `M ${C + 245} 375 C ${C + 290} 420, ${C + 305} 465, ${C + 325} 520`, width: 3.5 },
  { d: `M ${C + 140} 220 C ${C + 240} 260, ${C + 420} 280, ${C + 620} 355`, width: 7 },
  { d: `M ${C + 420} 292 C ${C + 480} 330, ${C + 520} 375, ${C + 580} 420`, width: 4 },
  { d: `M ${C - 50} 560 C ${C - 160} 600, ${C - 260} 650, ${C - 370} 730`, width: 5 },
  { d: `M ${C + 50} 560 C ${C + 160} 600, ${C + 260} 650, ${C + 370} 730`, width: 5 },
  { d: `M ${C - 240} 970 C ${C - 380} 1015, ${C - 540} 1060, ${C - 740} 1145`, width: 5 },
  { d: `M ${C + 240} 970 C ${C + 380} 1015, ${C + 540} 1060, ${C + 740} 1145`, width: 5 },
];

function computeCollarOffset(siblingIndex: number, siblingCount: number): number {
  if (siblingCount <= 1) {
    return 0;
  }
  const maxSpread = Math.min(64, (siblingCount - 1) * 16);
  const step = maxSpread / (siblingCount - 1);
  return Math.round(-maxSpread / 2 + siblingIndex * step);
}

function buildNeatOrganicRootPath(edge: RootEdge): string {
  const collarOffset = computeCollarOffset(edge.siblingIndex, edge.siblingCount);
  const startX = edge.from.x + collarOffset;
  const startY = edge.from.y + 34;
  const endX = edge.to.x;
  const endY = edge.to.y - 36;
  const dx = endX - startX;
  const dy = Math.max(36, endY - startY);

  if (Math.abs(dx) <= 18) {
    const sway = (edge.from.y % 2 === 0 ? 1 : -1) * 7;
    const c1Y = Math.round(startY + dy * 0.35);
    const c2Y = Math.round(startY + dy * 0.68);
    return `M ${startX} ${startY} C ${startX + sway} ${c1Y}, ${endX - sway} ${c2Y}, ${endX} ${endY}`;
  }

  const c1Y = Math.round(startY + Math.min(95, dy * 0.48));
  const c2Y = Math.round(endY - Math.min(95, dy * 0.48));
  return `M ${startX} ${startY} C ${startX} ${c1Y}, ${endX} ${c2Y}, ${endX} ${endY}`;
}

function buildSmallSideRootlet(edge: RootEdge): string | null {
  const dx = edge.to.x - edge.from.x;
  const dy = edge.to.y - edge.from.y;
  if (dy < 110) {
    return null;
  }
  const midX = Math.round((edge.from.x + edge.to.x) / 2);
  const midY = Math.round((edge.from.y + edge.to.y) / 2);
  const dir = dx >= 0 ? 1 : -1;
  return `M ${midX} ${midY} Q ${midX + dir * 18} ${midY + 12}, ${midX + dir * 26} ${midY + 26}`;
}

function getRootStrokeWidthByDepth(fromY: number): number {
  if (fromY < 860) {
    return 12;
  }
  if (fromY < 1200) {
    return 9.5;
  }
  if (fromY < 1850) {
    return 7.5;
  }
  return 6;
}

function doesNodeMatchProgressFilter(
  state: NodeState,
  filter: ProgressFilter
): boolean {
  if (filter === 'all') {
    return true;
  }
  if (filter === 'ready') {
    return state === 'unlocked';
  }
  if (filter === 'in_progress') {
    return state === 'in_progress';
  }
  return state === 'completed';
}

interface TreeCanvasProps {
  nodes: LearningNode[];
  careers: CareerNode[];
  progress: UserProgressState;
  viewport: ViewportState;
  onViewportChange: React.Dispatch<React.SetStateAction<ViewportState>>;
  selectedNodeId: string | null;
  selectedCareerId: string | null;
  activeRoute: AncestorRoute | null;
  progressFilter: ProgressFilter;
  readyCount: number;
  onSelectProgressFilter: (filter: ProgressFilter) => void;
  shakingNodeId: string | null;
  newlyUnlockedIds: string[];
  onNodeClick: (node: LearningNode) => void;
  onCareerClick: (career: CareerNode) => void;
  onResetToTree: () => void;
  onFitAll: () => void;
  containerRef: React.RefObject<HTMLDivElement>;
}

export function TreeCanvas({
  nodes,
  careers,
  progress,
  viewport,
  onViewportChange,
  selectedNodeId,
  selectedCareerId,
  activeRoute,
  progressFilter,
  readyCount,
  onSelectProgressFilter,
  shakingNodeId,
  newlyUnlockedIds,
  onNodeClick,
  onCareerClick,
  onResetToTree,
  onFitAll,
  containerRef,
}: TreeCanvasProps): React.ReactElement {
  const [isPanning, setIsPanning] = useState<boolean>(false);
  const [wheelMode, setWheelMode] = useState<'pan' | 'zoom'>('pan');
  const [dustParticles, setDustParticles] = useState<DustParticle[]>([]);

  const dragStateRef = useRef<{
    active: boolean;
    moved: boolean;
    startClientX: number;
    startClientY: number;
    startViewportX: number;
    startViewportY: number;
    lastDustTime: number;
  }>({
    active: false,
    moved: false,
    startClientX: 0,
    startClientY: 0,
    startViewportX: 0,
    startViewportY: 0,
    lastDustTime: 0,
  });

  const dustCounterRef = useRef<number>(1);

  const edges = useMemo(() => getAllRootEdges(nodes, careers), [nodes, careers]);

  const nodeStates = useMemo(() => {
    const record: Record<string, NodeState> = {};
    for (const node of nodes) {
      record[node.id] = computeNodeState(node.id, nodes, progress);
    }
    return record;
  }, [nodes, progress]);

  const careerReadinessMap = useMemo(() => {
    const record: Record<string, CareerReadiness> = {};
    for (const career of careers) {
      record[career.id] = computeCareerReadiness(career.id, nodes, careers, progress);
    }
    return record;
  }, [careers, nodes, progress]);

  const routeNodeSet = useMemo(
    () => new Set(activeRoute ? activeRoute.nodeIds : []),
    [activeRoute]
  );

  const routeEdgeSet = useMemo(
    () => new Set(activeRoute ? activeRoute.edgeKeys : []),
    [activeRoute]
  );

  function getContainerDimensions(): { width: number; height: number } {
    const container = containerRef.current;
    return {
      width: container ? container.clientWidth : window.innerWidth,
      height: container ? container.clientHeight : window.innerHeight - 66,
    };
  }

  // Re-clamp viewport whenever window resizes so world never leaks void
  useEffect(() => {
    function handleWindowResize(): void {
      const { width, height } = getContainerDimensions();
      onViewportChange((prev) => clampViewport(prev, width, height));
    }

    window.addEventListener('resize', handleWindowResize);
    return () => {
      window.removeEventListener('resize', handleWindowResize);
    };
  }, [onViewportChange]);

  function spawnDustParticle(clientX: number, clientY: number): void {
    const container = containerRef.current;
    if (!container) {
      return;
    }
    const rect = container.getBoundingClientRect();
    const localX = clientX - rect.left;
    const localY = clientY - rect.top;
    const colors = ['#8C6239', '#A16207', '#CBD5E1', '#38BDF8'];
    const id = dustCounterRef.current++;

    const particle: DustParticle = {
      id,
      x: localX + (Math.random() * 14 - 7),
      y: localY + (Math.random() * 14 - 7),
      dx: Math.round(Math.random() * 26 - 13),
      dy: Math.round(-6 - Math.random() * 16),
      color: colors[id % colors.length],
      size: id % 2 === 0 ? 5 : 4,
    };

    setDustParticles((prev) => [...prev.slice(-16), particle]);
    window.setTimeout(() => {
      setDustParticles((prev) => prev.filter((p) => p.id !== id));
    }, 500);
  }

  function applyZoomAtPoint(
    nextScaleRaw: number,
    anchorScreenX: number,
    anchorScreenY: number
  ): void {
    const { width, height } = getContainerDimensions();
    onViewportChange((prev) => {
      const nextScale = clampZoom(nextScaleRaw);
      if (nextScale === prev.scale) {
        return prev;
      }
      const worldX = (anchorScreenX - prev.x) / prev.scale;
      const worldY = (anchorScreenY - prev.y) / prev.scale;
      const nextX = Math.round(anchorScreenX - worldX * nextScale);
      const nextY = Math.round(anchorScreenY - worldY * nextScale);
      return clampViewport({ x: nextX, y: nextY, scale: nextScale }, width, height);
    });
  }

  function handleZoomButton(delta: number): void {
    const { width, height } = getContainerDimensions();
    applyZoomAtPoint(viewport.scale + delta, width / 2, height / 2);
  }

  function handlePointerDown(event: React.MouseEvent<HTMLDivElement>): void {
    if (event.button !== 0) {
      return;
    }

    const targetEl = event.target as HTMLElement;
    if (targetEl.closest('[data-canvas-ui="true"]')) {
      return;
    }

    dragStateRef.current = {
      active: true,
      moved: false,
      startClientX: event.clientX,
      startClientY: event.clientY,
      startViewportX: viewport.x,
      startViewportY: viewport.y,
      lastDustTime: 0,
    };
  }

  useEffect(() => {
    function handleWindowMouseMove(event: MouseEvent): void {
      const drag = dragStateRef.current;
      if (!drag.active) {
        return;
      }

      const deltaX = event.clientX - drag.startClientX;
      const deltaY = event.clientY - drag.startClientY;

      if (!drag.moved && Math.hypot(deltaX, deltaY) > 4) {
        drag.moved = true;
        setIsPanning(true);
      }

      if (drag.moved) {
        const container = containerRef.current;
        const w = container ? container.clientWidth : window.innerWidth;
        const h = container ? container.clientHeight : window.innerHeight - 66;

        onViewportChange((prev) =>
          clampViewport(
            {
              ...prev,
              x: Math.round(drag.startViewportX + deltaX),
              y: Math.round(drag.startViewportY + deltaY),
            },
            w,
            h
          )
        );

        const now = performance.now();
        if (now - drag.lastDustTime > 45) {
          drag.lastDustTime = now;
          spawnDustParticle(event.clientX, event.clientY);
        }
      }
    }

    function handleWindowMouseUp(): void {
      if (dragStateRef.current.active) {
        dragStateRef.current.active = false;
        setIsPanning(false);
      }
    }

    window.addEventListener('mousemove', handleWindowMouseMove);
    window.addEventListener('mouseup', handleWindowMouseUp);
    return () => {
      window.removeEventListener('mousemove', handleWindowMouseMove);
      window.removeEventListener('mouseup', handleWindowMouseUp);
    };
  }, [containerRef, onViewportChange]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) {
      return;
    }

    function handleWheel(event: WheelEvent): void {
      event.preventDefault();
      const rect = container!.getBoundingClientRect();
      const w = container!.clientWidth;
      const h = container!.clientHeight;
      const localX = event.clientX - rect.left;
      const localY = event.clientY - rect.top;

      if (event.ctrlKey || event.metaKey || wheelMode === 'zoom') {
        const zoomFactor = event.deltaY < 0 ? 1.1 : 0.9;
        onViewportChange((prev) => {
          const nextScale = clampZoom(prev.scale * zoomFactor);
          const worldX = (localX - prev.x) / prev.scale;
          const worldY = (localY - prev.y) / prev.scale;
          return clampViewport(
            {
              x: Math.round(localX - worldX * nextScale),
              y: Math.round(localY - worldY * nextScale),
              scale: nextScale,
            },
            w,
            h
          );
        });
        return;
      }

      if (event.shiftKey && Math.abs(event.deltaX) < Math.abs(event.deltaY)) {
        onViewportChange((prev) =>
          clampViewport(
            {
              ...prev,
              x: Math.round(prev.x - event.deltaY),
            },
            w,
            h
          )
        );
        return;
      }

      onViewportChange((prev) =>
        clampViewport(
          {
            ...prev,
            x: Math.round(prev.x - event.deltaX),
            y: Math.round(prev.y - event.deltaY),
          },
          w,
          h
        )
      );
    }

    container.addEventListener('wheel', handleWheel, { passive: false });
    return () => {
      container.removeEventListener('wheel', handleWheel);
    };
  }, [containerRef, onViewportChange, wheelMode]);

  function handleNodeCardClick(event: React.MouseEvent, node: LearningNode): void {
    event.stopPropagation();
    if (dragStateRef.current.moved) {
      return;
    }
    onNodeClick(node);
  }

  function handleCareerCardClick(event: React.MouseEvent, career: CareerNode): void {
    event.stopPropagation();
    if (dragStateRef.current.moved) {
      return;
    }
    onCareerClick(career);
  }

  const filterPills: Array<{
    value: ProgressFilter;
    label: string;
    dotClass?: string;
  }> = [
    { value: 'all', label: 'Semua Akar' },
    {
      value: 'ready',
      label: `Siap Dipelajari (${readyCount})`,
      dotClass: 'bg-sky-400',
    },
    {
      value: 'in_progress',
      label: 'Sedang Dipelajari',
      dotClass: 'bg-amber-400',
    },
    { value: 'completed', label: 'Sudah Paham', dotClass: 'bg-emerald-400' },
  ];

  return (
    <div
      ref={containerRef}
      onMouseDown={handlePointerDown}
      className={`relative w-full h-full overflow-hidden bg-[#0B1519] ${
        isPanning ? 'cursor-pixel-grabbing' : 'cursor-pixel-grab'
      }`}
    >
      {/* FLOATING TOP-LEFT FILTER BAR (Prevents Top HUD Overcrowding/Overlap) */}
      <div
        data-canvas-ui="true"
        className="absolute left-4 top-3 z-30 flex flex-wrap items-center gap-1.5 pixel-panel px-2.5 py-1.5"
      >
        {filterPills.map((opt) => {
          const active = progressFilter === opt.value;
          return (
            <button
              key={opt.value}
              type="button"
              onClick={() => onSelectProgressFilter(opt.value)}
              className={`cursor-pixel-pointer px-2 py-1 text-[11px] font-semibold border transition-colors flex items-center gap-1.5 whitespace-nowrap ${
                active
                  ? 'bg-cyan-950 text-cyan-200 border-cyan-400'
                  : 'bg-[#0C121B] text-slate-300 border-slate-700 hover:border-slate-500'
              }`}
            >
              {opt.dotClass && (
                <span className={`inline-block w-2 h-2 ${opt.dotClass}`} />
              )}
              {opt.label}
            </button>
          );
        })}
      </div>

      {/* GPU-Accelerated Clamped World Layer */}
      <div
        style={{
          width: `${WORLD_WIDTH}px`,
          height: `${WORLD_HEIGHT}px`,
          transform: `translate3d(${viewport.x}px, ${viewport.y}px, 0) scale(${viewport.scale})`,
          transformOrigin: '0 0',
          willChange: 'transform',
        }}
        className="relative select-none"
      >
        {/* ================================================================
            FOREST SURFACE & SEAMLESS CONTINUOUS EARTH (NO TIER DIVISIONS)
           ================================================================ */}
        <div
          style={{ top: 0, height: 220 }}
          className="absolute inset-x-0 strata-sky"
        >
          <div
            style={{ top: 210, height: 12 }}
            className="absolute inset-x-0 strata-grass-lip"
          />
        </div>

        <div
          style={{ top: 220, height: WORLD_HEIGHT - 220 }}
          className="absolute inset-x-0 strata-seamless-earth"
        />

        {/* Giant Multi-Rooted Banyan Tree */}
        <div
          style={{
            left: TREE_CENTER_X - 380,
            top: -10,
          }}
          className="absolute z-10 pointer-events-none"
        >
          <BanyanTreeSprite />
        </div>

        {/* ================================================================
            ORGANIC NEATLY-ALIGNED SVG BANYAN ROOTS
           ================================================================ */}
        <svg
          width={WORLD_WIDTH}
          height={WORLD_HEIGHT}
          viewBox={`0 0 ${WORLD_WIDTH} ${WORLD_HEIGHT}`}
          className="absolute inset-0 z-10 pointer-events-none"
        >
          {DECORATIVE_ROOT_FIBERS.map((fiber, idx) => (
            <g key={`fiber-${idx}`}>
              <path
                d={fiber.d}
                stroke="#140D0A"
                strokeWidth={fiber.width + 2.5}
                strokeLinecap="round"
                fill="none"
                opacity={0.75}
              />
              <path
                d={fiber.d}
                stroke="#3A291E"
                strokeWidth={fiber.width}
                strokeLinecap="round"
                fill="none"
                opacity={0.7}
              />
            </g>
          ))}

          {/* Trunk-to-First-Root Primary Taproot */}
          <path
            d={`M ${TREE_CENTER_X} 214 L ${TREE_CENTER_X} 252`}
            stroke="#140D0A"
            strokeWidth={22}
            fill="none"
          />
          <path
            d={`M ${TREE_CENTER_X} 214 L ${TREE_CENTER_X} 252`}
            stroke={nodeStates['f1'] === 'completed' ? '#38BDF8' : '#8C6239'}
            strokeWidth={15}
            fill="none"
          />

          {edges.map((edge) => {
            const pathData = buildNeatOrganicRootPath(edge);
            const rootletData = buildSmallSideRootlet(edge);
            const baseWidth = getRootStrokeWidthByDepth(edge.from.y);
            const parentDone = isNodeEffectivelyCompleted(
              edge.parentId,
              nodes,
              progress
            );

            let childState: NodeState | 'sealed' | 'claimed' = 'locked';
            if (edge.targetType === 'node') {
              childState = nodeStates[edge.childId] ?? 'locked';
            } else {
              childState = careerReadinessMap[edge.childId]?.state ?? 'sealed';
            }

            const isCompletedEdge =
              parentDone &&
              (childState === 'completed' || childState === 'claimed');
            const isInProgressEdge = parentDone && childState === 'in_progress';
            const isUnlockedEdge =
              parentDone &&
              (childState === 'unlocked' || childState === 'sealed');
            const isInPreviewRoute = routeEdgeSet.has(edge.key);

            let strokeColor = '#463427';
            if (isCompletedEdge) {
              strokeColor = edge.targetType === 'career' ? '#22C55E' : '#38BDF8';
            } else if (isInProgressEdge) {
              strokeColor = '#F59E0B';
            } else if (isUnlockedEdge) {
              strokeColor = '#9A6B3E';
            }

            return (
              <g key={edge.key}>
                {rootletData && (
                  <path
                    d={rootletData}
                    stroke={isCompletedEdge ? '#22C55E' : '#3A291E'}
                    strokeWidth={2.5}
                    strokeLinecap="round"
                    fill="none"
                    opacity={0.75}
                  />
                )}
                <path
                  d={pathData}
                  stroke="#120C09"
                  strokeWidth={baseWidth + 4}
                  strokeLinecap="round"
                  fill="none"
                />
                <path
                  d={pathData}
                  stroke={strokeColor}
                  strokeWidth={baseWidth}
                  strokeLinecap="round"
                  fill="none"
                />
                {isCompletedEdge && (
                  <path
                    d={pathData}
                    stroke="#4ADE80"
                    strokeWidth={Math.max(2.5, baseWidth - 3)}
                    strokeLinecap="round"
                    fill="none"
                    className="animate-root-flow"
                  />
                )}
                {isInPreviewRoute && (
                  <>
                    <path
                      d={pathData}
                      stroke="rgba(250, 204, 21, 0.28)"
                      strokeWidth={baseWidth + 8}
                      strokeLinecap="round"
                      fill="none"
                    />
                    <path
                      d={pathData}
                      stroke="#FACC15"
                      strokeWidth={Math.max(3, baseWidth - 1.5)}
                      strokeLinecap="round"
                      fill="none"
                      className="animate-route-preview"
                    />
                  </>
                )}
              </g>
            );
          })}
        </svg>

        {/* ================================================================
            CHAPTER NODES (53 BITE-SIZED TOPICS)
           ================================================================ */}
        {nodes.map((node) => {
          const state = nodeStates[node.id] ?? 'locked';
          const entry = getNodeEntry(node.id, progress);
          const checkedCount = entry.checkedCriteria.filter(Boolean).length;
          const isSelected = selectedNodeId === node.id;
          const isShaking = shakingNodeId === node.id;
          const isNewlyUnlocked = newlyUnlockedIds.includes(node.id);
          const isInRoute = routeNodeSet.has(node.id);
          const matchesFilter = doesNodeMatchProgressFilter(state, progressFilter);
          const dimmed =
            (!matchesFilter && !isSelected) ||
            (activeRoute !== null && !isInRoute && !isSelected);

          let borderClass = 'border-slate-700/85 bg-[#12171F]/95';
          if (state === 'completed') {
            borderClass = 'border-emerald-400 bg-[#0F241D]/95';
          } else if (state === 'in_progress') {
            borderClass = 'border-amber-400 bg-[#241B11]/95';
          } else if (state === 'unlocked') {
            borderClass = 'border-sky-400 bg-[#13202E]/95';
          }

          return (
            <div
              key={node.id}
              data-node-id={node.id}
              style={{
                left: node.position.x - 114,
                top: node.position.y - 40,
                width: 228,
              }}
              onClick={(e) => handleNodeCardClick(e, node)}
              className={`absolute z-20 border-[3px] px-2.5 py-2 transition-opacity ${borderClass} ${
                state === 'locked'
                  ? 'cursor-pixel-locked'
                  : 'cursor-pixel-pointer hover:brightness-110'
              } ${isSelected ? 'ring-4 ring-cyan-300/75' : ''} ${
                isInRoute ? 'ring-2 ring-yellow-400' : ''
              } ${state === 'unlocked' ? 'animate-beacon-pulse' : ''} ${
                isNewlyUnlocked ? 'animate-unlock-glow' : ''
              } ${isShaking ? 'animate-pixel-shake' : ''} ${
                dimmed ? 'opacity-25' : 'opacity-100'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <LearningNodeSprite flow={node.flow} state={state} size={30} />
                <div className="min-w-0 flex-1">
                  <div
                    className={`text-[11.5px] font-bold leading-snug ${
                      state === 'locked' ? 'text-slate-400' : 'text-slate-100'
                    }`}
                  >
                    {node.title}
                  </div>
                </div>
                {state === 'locked' && <PadlockSprite size={13} />}
                {state === 'completed' && <CheckmarkSprite size={14} />}
              </div>

              <div className="mt-1.5 pt-1 border-t border-slate-700/60 flex items-center justify-between text-[10px]">
                {state === 'locked' && (
                  <span className="text-slate-500 font-medium">
                    Terkunci • Ikuti akar atas
                  </span>
                )}
                {state === 'unlocked' && (
                  <span className="text-sky-300 font-semibold">
                    ★ Baca &amp; Pelajari
                  </span>
                )}
                {state === 'in_progress' && (
                  <span className="text-amber-300 font-semibold">
                    ⚡ Sedang Dipelajari ({checkedCount}/3)
                  </span>
                )}
                {state === 'completed' && (
                  <span className="text-emerald-300 font-semibold">
                    ✔ Paham &amp; Selesai
                  </span>
                )}

                <span className="text-[9.5px] text-slate-400">
                  {node.estimatedMinutes.replace(' menit', 'm')}
                </span>
              </div>
            </div>
          );
        })}

        {/* ================================================================
            TOLAK UKUR PERJALANAN MILESTONES
           ================================================================ */}
        {careers.map((career) => {
          const readiness = careerReadinessMap[career.id];
          const isClaimed = readiness.state === 'claimed';
          const isSelected =
            selectedCareerId === career.id || activeRoute?.careerId === career.id;
          const dimmed =
            activeRoute !== null &&
            activeRoute.careerId !== career.id &&
            !isSelected;

          const cardTone = isClaimed
            ? 'border-yellow-400 bg-[#1B2619]/95 shadow-[0_0_20px_rgba(250,204,21,0.28)]'
            : 'border-amber-700/75 bg-[#19151E]/95';

          return (
            <div
              key={career.id}
              data-career-id={career.id}
              style={{
                left: career.position.x - 114,
                top: career.position.y - 44,
                width: 228,
              }}
              onClick={(e) => handleCareerCardClick(e, career)}
              className={`absolute z-20 border-[3px] px-2.5 py-2 cursor-pixel-pointer transition-all hover:brightness-110 ${cardTone} ${
                isSelected ? 'ring-4 ring-yellow-400' : ''
              } ${dimmed ? 'opacity-25' : 'opacity-100'}`}
            >
              {isClaimed && (
                <span className="absolute -top-2 -right-2 text-yellow-300 text-xs animate-pixel-sparkle pointer-events-none">
                  ✦
                </span>
              )}

              <div className="flex items-center justify-between gap-1 mb-1">
                <span
                  className={`text-[9px] px-1.5 py-0.5 border font-bold ${
                    isClaimed
                      ? 'bg-yellow-950 text-yellow-200 border-yellow-400'
                      : 'bg-slate-900 text-amber-200/90 border-amber-700/70'
                  }`}
                >
                  {career.levelLabel}
                </span>
                <span className="text-[10px] font-bold text-cyan-300">
                  {readiness.percentage}%
                </span>
              </div>

              <div className="flex items-center gap-2">
                <CareerTreasureSprite
                  sprite={career.sprite}
                  state={readiness.state}
                  size={34}
                />
                <div className="min-w-0 flex-1">
                  <div className="text-[11px] font-bold leading-tight text-yellow-100">
                    {career.title}
                  </div>
                </div>
              </div>

              <div className="mt-1.5 pt-1 border-t border-slate-700/70 flex items-center justify-between text-[10px]">
                <span
                  className={
                    isClaimed
                      ? 'text-yellow-300 font-bold'
                      : 'text-slate-400 font-medium'
                  }
                >
                  {isClaimed
                    ? '★ Tolak Ukur Tercapai!'
                    : `${readiness.completedCount} / ${readiness.totalCount} Bab Paham`}
                </span>
                <span className="text-[9.5px] text-amber-300/85">Lihat →</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* ====================================================================
          PIXEL DUST PARTICLES SPAWNED DURING DRAG PANNING
         ==================================================================== */}
      <div className="pointer-events-none absolute inset-0 z-30 overflow-hidden">
        {dustParticles.map((particle) => (
          <div
            key={particle.id}
            style={
              {
                left: particle.x,
                top: particle.y,
                width: particle.size,
                height: particle.size,
                backgroundColor: particle.color,
                '--dx': `${particle.dx}px`,
                '--dy': `${particle.dy}px`,
              } as React.CSSProperties
            }
            className="absolute animate-dust-particle"
          />
        ))}
      </div>

      {/* ====================================================================
          FLOATING VIEWPORT ZOOM & CAMERA CONTROLS
         ==================================================================== */}
      <div
        data-canvas-ui="true"
        className="absolute left-4 bottom-4 z-30 flex items-center gap-2 pixel-panel px-3 py-2"
      >
        <button
          type="button"
          onClick={() => handleZoomButton(-0.15)}
          title="Perkecil (Zoom Out)"
          className="pixel-btn cursor-pixel-pointer px-2.5 py-1 font-pixel text-xs"
        >
          -
        </button>
        <span className="font-pixel text-[10px] text-cyan-300 min-w-[52px] text-center">
          {Math.round(viewport.scale * 100)}%
        </span>
        <button
          type="button"
          onClick={() => handleZoomButton(0.15)}
          title="Perbesar (Zoom In)"
          className="pixel-btn cursor-pixel-pointer px-2.5 py-1 font-pixel text-xs"
        >
          +
        </button>

        <div className="h-5 w-[2px] bg-slate-700 mx-1" />

        <button
          type="button"
          onClick={onResetToTree}
          className="pixel-btn pixel-btn-cyan cursor-pixel-pointer px-2.5 py-1 text-xs font-bold"
        >
          Kembali ke Pohon Atas
        </button>

        <button
          type="button"
          onClick={onFitAll}
          className="pixel-btn cursor-pixel-pointer px-2.5 py-1 text-xs font-bold"
        >
          Lihat Semua Akar
        </button>

        <button
          type="button"
          onClick={() =>
            setWheelMode((prev) => (prev === 'pan' ? 'zoom' : 'pan'))
          }
          title="Ubah fungsi scroll roda mouse"
          className={`pixel-btn cursor-pixel-pointer px-2.5 py-1 text-xs font-semibold ${
            wheelMode === 'zoom' ? 'pixel-btn-amber' : ''
          }`}
        >
          Scroll: {wheelMode === 'pan' ? 'Geser' : 'Zoom'}
        </button>
      </div>

      {/* Bottom-Right Legend */}
      <div
        data-canvas-ui="true"
        className="absolute right-4 bottom-4 z-30 hidden xl:flex items-center gap-3 pixel-panel px-3 py-2 text-[11px] text-slate-300"
      >
        <span className="flex items-center gap-1.5">
          <span className="inline-block w-2.5 h-2.5 bg-sky-400" /> Bab Siap Dipelajari
        </span>
        <span className="flex items-center gap-1.5">
          <span className="inline-block w-2.5 h-2.5 bg-amber-400" /> Sedang Dipelajari
        </span>
        <span className="flex items-center gap-1.5">
          <span className="inline-block w-2.5 h-2.5 bg-emerald-400" /> Sudah Paham
        </span>
        <span className="flex items-center gap-1.5">
          <span className="inline-block w-2.5 h-2.5 bg-yellow-400" /> Posisi Kerja IT
        </span>
      </div>
    </div>
  );
}
