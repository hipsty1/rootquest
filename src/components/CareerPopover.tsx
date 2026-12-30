import React from 'react';
import {
  CareerNode,
  CareerReadiness,
  LearningNode,
  UserProgressState,
} from '../types/roadmap';
import { computeNodeState, isNodeEffectivelyCompleted } from '../utils/graphLogic';
import { CareerTreasureSprite } from './PixelSprites';

interface CareerPopoverProps {
  career: CareerNode;
  readiness: CareerReadiness;
  nodes: LearningNode[];
  progress: UserProgressState;
  isRouteHighlighted: boolean;
  onToggleRouteHighlight: (careerId: string) => void;
  onSelectChapterFromRoute: (node: LearningNode) => void;
  onClose: () => void;
}

export function CareerPopover({
  career,
  readiness,
  nodes,
  progress,
  isRouteHighlighted,
  onToggleRouteHighlight,
  onSelectChapterFromRoute,
  onClose,
}: CareerPopoverProps): React.ReactElement {
  const isClaimed = readiness.state === 'claimed';
  const ancestorNodes = nodes.filter((n) =>
    readiness.ancestorNodeIds.includes(n.id)
  );

  // Find the very next unlocked chapter in this flow so the learner can jump right in!
  const nextReadyChapter =
    ancestorNodes.find((n) => {
      const st = computeNodeState(n.id, nodes, progress);
      return st === 'unlocked' || st === 'in_progress';
    }) ?? null;

  return (
    <div
      role="dialog"
      aria-label={`Tolak Ukur ${career.title}`}
      className="fixed right-5 bottom-16 z-40 w-[415px] max-w-[calc(100vw-2.5rem)] pixel-panel-highlight p-4 space-y-3.5"
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-3">
          <CareerTreasureSprite
            sprite={career.sprite}
            state={readiness.state}
            size={46}
          />
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span
                className={`text-[10px] font-bold px-2 py-0.5 border ${
                  isClaimed
                    ? 'bg-yellow-950 text-yellow-200 border-yellow-400'
                    : 'bg-slate-800 text-amber-200 border-amber-600/70'
                }`}
              >
                {isClaimed ? '★ TOLAK UKUR TERCAPAI' : career.levelLabel}
              </span>
            </div>
            <h3 className="text-sm font-bold text-white leading-snug m-0">
              {career.title}
            </h3>
          </div>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup Tolak Ukur"
          className="pixel-btn cursor-pixel-pointer px-2 py-1 font-pixel text-[10px]"
        >
          ✕
        </button>
      </div>

      {/* What understanding this benchmark represents */}
      <p className="text-xs text-slate-200 leading-relaxed m-0">
        {career.summary}
      </p>

      {/* Reflective Industry Role Context */}
      <div className="p-2.5 border-2 bg-cyan-950/40 border-cyan-600/70 text-cyan-100 text-xs leading-relaxed">
        <div className="font-bold text-[11px] text-cyan-300 mb-0.5">
          Peran &amp; Konteks di Dunia Kerja IT:
        </div>
        <div>{career.benchmarkNote}</div>
      </div>

      {/* Progress Along This Career Path */}
      <div className="p-2.5 bg-[#0D131C] border-2 border-slate-700 space-y-2">
        <div className="flex items-center justify-between text-xs">
          <span className="font-bold text-slate-200">Jalur Menuju Posisi Ini:</span>
          <span className="font-bold text-cyan-300">
            {readiness.completedCount} / {readiness.totalCount} Bab Paham (
            {readiness.percentage}%)
          </span>
        </div>

        <div className="w-full h-2.5 bg-slate-900 border border-slate-700 overflow-hidden">
          <div
            style={{ width: `${readiness.percentage}%` }}
            className={`h-full transition-all duration-300 ${
              isClaimed ? 'bg-yellow-400' : 'bg-cyan-400'
            }`}
          />
        </div>

        <div className="max-h-32 overflow-y-auto pixel-scrollbar space-y-1 pt-1 pr-1">
          {ancestorNodes.map((anc) => {
            const done = isNodeEffectivelyCompleted(anc.id, nodes, progress);
            const st = computeNodeState(anc.id, nodes, progress);
            const clickable = st !== 'locked';
            return (
              <button
                key={anc.id}
                type="button"
                disabled={!clickable}
                onClick={() => clickable && onSelectChapterFromRoute(anc)}
                className={`w-full text-left text-[11px] px-2 py-1 border flex items-center justify-between gap-2 ${
                  done
                    ? 'bg-emerald-950/60 text-emerald-200 border-emerald-700/70 cursor-pixel-pointer hover:border-emerald-400'
                    : clickable
                    ? 'bg-sky-950/70 text-sky-200 border-sky-500 cursor-pixel-pointer hover:bg-sky-900/70'
                    : 'bg-slate-900/70 text-slate-500 border-slate-800 cursor-not-allowed'
                }`}
              >
                <span className="truncate">
                  {done ? '✔ ' : clickable ? '★ ' : '• '}
                  {anc.title}
                </span>
                {clickable && !done && (
                  <span className="text-[9.5px] text-sky-300 font-bold shrink-0">
                    Buka →
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col gap-2 pt-1">
        {nextReadyChapter && !isClaimed && (
          <button
            type="button"
            onClick={() => onSelectChapterFromRoute(nextReadyChapter)}
            className="pixel-btn pixel-btn-emerald cursor-pixel-pointer w-full py-2 px-3 text-xs font-bold"
          >
            ★ Lanjut Bab Berikutnya: {nextReadyChapter.title}
          </button>
        )}

        <button
          type="button"
          onClick={() => onToggleRouteHighlight(career.id)}
          className={`pixel-btn cursor-pixel-pointer w-full py-2 px-3 text-xs font-bold ${
            isRouteHighlighted ? 'pixel-btn-amber' : 'pixel-btn-cyan'
          }`}
        >
          {isRouteHighlighted
            ? '✦ Matikan Sorotan Alur Akar'
            : '🗺 Sorot Jalur Akar Menuju Titik Ini'}
        </button>
      </div>
    </div>
  );
}
