import React, { useEffect, useState } from 'react';
import {
  CareerNode,
  LearningNode,
  NodeProgressEntry,
  NodeState,
  VideoRef,
} from '../types/roadmap';
import { CheckmarkSprite, LearningNodeSprite } from './PixelSprites';

export function buildYoutubeSearchUrl(video: VideoRef): string {
  const query = encodeURIComponent(`${video.channel} ${video.title}`);
  return `https://www.youtube.com/results?search_query=${query}`;
}

function getNodeStateBadge(state: NodeState): { label: string; classes: string } {
  switch (state) {
    case 'completed':
      return {
        label: 'SUDAH PAHAM & SELESAI',
        classes: 'bg-emerald-950 text-emerald-300 border-emerald-500',
      };
    case 'in_progress':
      return {
        label: 'SEDANG DIPELAJARI',
        classes: 'bg-amber-950 text-amber-300 border-amber-500',
      };
    case 'unlocked':
      return {
        label: 'SIAP DIPELAJARI',
        classes: 'bg-sky-950 text-sky-300 border-sky-500',
      };
    case 'locked':
      return {
        label: 'BELUM TERBUKA',
        classes: 'bg-slate-900 text-slate-400 border-slate-600',
      };
  }
}

function formatUpdatedAt(isoDate: string | null): string {
  if (!isoDate) {
    return 'Belum ada catatan tersimpan';
  }
  try {
    const date = new Date(isoDate);
    if (Number.isNaN(date.getTime())) {
      return 'Baru saja diperbarui';
    }
    return new Intl.DateTimeFormat('id-ID', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(date);
  } catch {
    return 'Baru saja diperbarui';
  }
}

function isValidExternalHttpUrl(rawUrl: string): boolean {
  const trimmed = rawUrl.trim();
  if (!trimmed) {
    return false;
  }
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

async function copyTextToClipboard(text: string): Promise<void> {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const tempInput = document.createElement('textarea');
    tempInput.value = text;
    document.body.appendChild(tempInput);
    tempInput.select();
    document.execCommand('copy');
    document.body.removeChild(tempInput);
  }
}

interface QuestDrawerProps {
  node: LearningNode;
  state: NodeState;
  entry: NodeProgressEntry;
  dependentCareers: CareerNode[];
  onClose: () => void;
  onToggleCriterion: (nodeId: string, criterionIndex: 0 | 1 | 2) => void;
  onUpdateNotes: (nodeId: string, notes: string) => void;
  onUpdateProofLink: (nodeId: string, proofLink: string) => void;
  onSetInProgress: (nodeId: string) => void;
  onMarkCompleted: (nodeId: string) => void;
  onPreviewCareerRoute: (careerId: string) => void;
}

export function QuestDrawer({
  node,
  state,
  entry,
  dependentCareers,
  onClose,
  onToggleCriterion,
  onUpdateNotes,
  onUpdateProofLink,
  onSetInProgress,
  onMarkCompleted,
  onPreviewCareerRoute,
}: QuestDrawerProps): React.ReactElement {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [copiedCode, setCopiedCode] = useState<boolean>(false);
  const [showVideos, setShowVideos] = useState<boolean>(false);
  const [showNotesBox, setShowNotesBox] = useState<boolean>(
    () =>
      entry.personalNotes.trim().length > 0 || entry.proofLink.trim().length > 0
  );

  useEffect(() => {
    setCopiedIndex(null);
    setCopiedCode(false);
    setShowVideos(false);
    setShowNotesBox(
      entry.personalNotes.trim().length > 0 || entry.proofLink.trim().length > 0
    );
  }, [node.id]);

  const checkedCount = entry.checkedCriteria.filter(Boolean).length;
  const allCriteriaChecked = checkedCount === 3;
  const badge = getNodeStateBadge(state);
  const canOpenProof = isValidExternalHttpUrl(entry.proofLink);

  async function handleCopyVideoTitle(video: VideoRef, idx: number): Promise<void> {
    await copyTextToClipboard(`${video.channel} - ${video.title}`);
    setCopiedIndex(idx);
    window.setTimeout(() => {
      setCopiedIndex((current) => (current === idx ? null : current));
    }, 1600);
  }

  async function handleCopyCodeSnippet(): Promise<void> {
    if (!node.readingMaterial.codeExample) {
      return;
    }
    await copyTextToClipboard(node.readingMaterial.codeExample);
    setCopiedCode(true);
    window.setTimeout(() => {
      setCopiedCode(false);
    }, 1600);
  }

  return (
    <aside
      aria-label={`Materi ${node.title}`}
      className="fixed top-[66px] right-0 bottom-0 z-40 w-[465px] max-w-full pixel-panel border-r-0 flex flex-col overflow-hidden"
    >
      {/* ====================================================================
          1. DRAWER HEADER + 1-CLICK COMPLETION
         ==================================================================== */}
      <div className="p-4 bg-[#0E141D] border-b-[3px] border-slate-700 shrink-0 space-y-2.5">
        <div className="flex items-start justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`text-[10px] font-bold px-2 py-0.5 border ${badge.classes}`}
            >
              {badge.label}
            </span>
            <span className="text-[11px] font-medium text-cyan-300/90 bg-cyan-950/50 px-2 py-0.5 border border-cyan-800/70">
              ⏱ {node.estimatedMinutes} • 1 Bab Fokus
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup Panel Materi"
            className="pixel-btn cursor-pixel-pointer px-2.5 py-1 font-pixel text-[10px]"
          >
            ✕
          </button>
        </div>

        <div className="flex items-center gap-3">
          <LearningNodeSprite flow={node.flow} state={state} size={38} />
          <h2 className="text-sm font-bold text-white leading-snug m-0">
            {node.title}
          </h2>
        </div>

        <p className="text-xs text-slate-300 leading-relaxed m-0">
          {node.summary}
        </p>

        <div className="pt-1">
          {state !== 'completed' ? (
            <button
              type="button"
              onClick={() => onMarkCompleted(node.id)}
              className="pixel-btn pixel-btn-emerald cursor-pixel-pointer w-full py-2 px-3 text-xs font-bold"
            >
              ✔ Tandai Paham &amp; Buka Akar Berikutnya
            </button>
          ) : (
            <div className="flex items-center justify-between gap-2 py-1.5 px-3 bg-emerald-950/75 border-2 border-emerald-500 text-emerald-200 text-xs font-bold">
              <span className="flex items-center gap-2">
                <CheckmarkSprite size={15} />
                Bab Ini Sudah Dipahami
              </span>
              <button
                type="button"
                onClick={() => onSetInProgress(node.id)}
                className="text-[10px] underline text-amber-200 hover:text-white cursor-pixel-pointer"
              >
                Batal Selesai
              </button>
            </div>
          )}
        </div>
      </div>

      {/* ====================================================================
          SCROLLABLE STUDY BODY
         ==================================================================== */}
      <div className="flex-1 overflow-y-auto pixel-scrollbar p-4 space-y-5">
        {/* 2. BUILT-IN READING MATERIAL (BACA LANGSUNG DI DALAM PANEL) */}
        <section className="space-y-3">
          <h3 className="font-pixel text-[10px] text-cyan-300 tracking-wide m-0">
            📖 MATERI INTI (BACA LANGSUNG)
          </h3>

          <div className="p-3.5 bg-[#0D141E] border-2 border-slate-700 space-y-2.5">
            {node.readingMaterial.paragraphs.map((para, i) => (
              <p
                key={i}
                className="text-xs text-slate-100 leading-[1.7] m-0 select-text"
              >
                {para}
              </p>
            ))}

            {node.readingMaterial.codeExample && (
              <div className="mt-2 bg-[#080C12] border border-slate-700/90 overflow-hidden">
                <div className="flex items-center justify-between px-2.5 py-1 bg-slate-900/90 border-b border-slate-800 text-[10px] text-slate-400">
                  <span>Contoh / Ilustrasi</span>
                  <button
                    type="button"
                    onClick={handleCopyCodeSnippet}
                    className="text-cyan-300 hover:text-white font-semibold cursor-pixel-pointer"
                  >
                    {copiedCode ? '✔ Tersalin' : 'Salin'}
                  </button>
                </div>
                <pre className="p-2.5 m-0 text-[11px] text-emerald-200 overflow-x-auto leading-relaxed font-mono select-text">
                  <code>{node.readingMaterial.codeExample}</code>
                </pre>
              </div>
            )}

            <div className="p-2.5 bg-cyan-950/45 border-l-4 border-cyan-400 text-xs text-cyan-100 leading-relaxed select-text">
              <strong className="text-cyan-300">Intisari: </strong>
              {node.readingMaterial.keyTakeaway}
            </div>
          </div>
        </section>

        {/* 3. WRITTEN LITERATURE & OFFICIAL DOCUMENTATION LINKS */}
        <section>
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-pixel text-[10px] text-sky-300 tracking-wide m-0">
              📚 LITERATUR &amp; BACAAN LANJUTAN
            </h3>
            <span className="text-[10px] text-slate-400">Teks &amp; Dokumentasi</span>
          </div>

          <div className="space-y-2">
            {node.readings.map((reading) => (
              <div
                key={`${reading.source}-${reading.title}`}
                className="p-2.5 bg-[#0E151F] border-2 border-slate-700 flex items-center justify-between gap-2.5"
              >
                <div className="min-w-0">
                  <div className="text-[10.5px] font-bold text-sky-300">
                    {reading.source}
                  </div>
                  <div className="text-xs text-slate-100 leading-snug">
                    {reading.title}
                  </div>
                </div>
                <a
                  href={reading.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pixel-btn pixel-btn-cyan cursor-pixel-pointer px-2.5 py-1 text-[11px] font-bold no-underline shrink-0"
                >
                  Baca ↗
                </a>
              </div>
            ))}
          </div>
        </section>

        {/* 4. VIDEO ALTERNATIVE (COLLAPSIBLE SO IT DOESN'T FORCE VIDEO-ONLY FEEL) */}
        <section className="border-2 border-slate-700/90 bg-[#0D131C]">
          <button
            type="button"
            onClick={() => setShowVideos((prev) => !prev)}
            className="w-full px-3 py-2.5 flex items-center justify-between text-left cursor-pixel-pointer hover:bg-slate-800/40"
          >
            <span className="font-pixel text-[10px] text-rose-300 tracking-wide">
              ▶ ALTERNATIF VIDEO ({node.videos.length})
            </span>
            <span className="text-xs text-slate-300 font-bold">
              {showVideos ? 'Tutup ▲' : 'Lihat Video ▼'}
            </span>
          </button>

          {showVideos && (
            <div className="p-3 pt-1 space-y-2 border-t border-slate-800">
              {node.videos.map((video, idx) => (
                <div
                  key={`${video.channel}-${video.title}`}
                  className="p-2.5 bg-[#0A0F16] border border-slate-700"
                >
                  <div className="text-[11px] font-bold text-emerald-300 mb-0.5">
                    {video.channel}
                  </div>
                  <div className="text-xs text-slate-200 leading-relaxed mb-2">
                    {video.title}
                  </div>
                  <div className="flex items-center gap-2">
                    <a
                      href={buildYoutubeSearchUrl(video)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="pixel-btn pixel-btn-red cursor-pixel-pointer px-2.5 py-1 text-[11px] font-bold no-underline"
                    >
                      Cari di YouTube ↗
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopyVideoTitle(video, idx)}
                      className="pixel-btn cursor-pixel-pointer px-2.5 py-1 text-[11px] font-semibold"
                    >
                      {copiedIndex === idx ? '✔ Tersalin!' : 'Salin Topik'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* 5. SELF-TEST COMPREHENSION BENCHMARKS */}
        <section>
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-pixel text-[10px] text-emerald-300 tracking-wide m-0">
              ✔ CEK PEMAHAMAN BAB INI
            </h3>
            <span
              className={`text-[11px] font-bold ${
                allCriteriaChecked ? 'text-emerald-300' : 'text-amber-300'
              }`}
            >
              {checkedCount} / 3 Poin
            </span>
          </div>

          <div className="space-y-2">
            {node.selfTestCriteria.map((criterion, index) => {
              const idx = index as 0 | 1 | 2;
              const isChecked = entry.checkedCriteria[idx];
              return (
                <label
                  key={criterion}
                  className={`flex items-start gap-2.5 p-2.5 border-2 cursor-pixel-pointer transition-colors ${
                    isChecked
                      ? 'bg-emerald-950/40 border-emerald-600/80 text-emerald-100'
                      : 'bg-[#0E151F] border-slate-700 text-slate-200 hover:border-slate-500'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={isChecked}
                    onChange={() => onToggleCriterion(node.id, idx)}
                    className="mt-0.5 h-4 w-4 accent-emerald-500 cursor-pixel-pointer shrink-0"
                  />
                  <span className="text-xs leading-relaxed">{criterion}</span>
                </label>
              );
            })}
          </div>
        </section>

        {/* 6. OPTIONAL MINI-CHALLENGE / MINI-PROJECT (ONLY IF PRESENT, CLEARLY OPTIONAL) */}
        {node.optionalChallenge && (
          <section>
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-pixel text-[10px] text-amber-300 tracking-wide m-0">
                🎯 IDE ASAH TANGAN
              </h3>
              <span className="text-[10px] px-1.5 py-0.5 bg-amber-950/80 text-amber-200 border border-amber-600/70 font-semibold">
                Opsional • Tidak Wajib
              </span>
            </div>
            <div className="pixel-quest-scroll p-3">
              <p className="text-xs text-amber-100/95 leading-relaxed m-0 select-text">
                {node.optionalChallenge}
              </p>
            </div>
          </section>
        )}

        {/* 7. OPTIONAL PERSONAL CHEAT-SHEET NOTES & LINK (COLLAPSIBLE) */}
        <section className="border-2 border-slate-700/90 bg-[#0D131C]">
          <button
            type="button"
            onClick={() => setShowNotesBox((prev) => !prev)}
            className="w-full px-3 py-2.5 flex items-center justify-between text-left cursor-pixel-pointer hover:bg-slate-800/40"
          >
            <span className="font-pixel text-[10px] text-sky-300 tracking-wide">
              ✎ CONTEKAN PRIBADI (OPSIONAL)
            </span>
            <span className="text-xs text-slate-300 font-bold">
              {showNotesBox ? 'Tutup ▲' : 'Buka ▼'}
            </span>
          </button>

          {showNotesBox && (
            <div className="p-3 space-y-3 border-t border-slate-800">
              <p className="text-[11px] text-slate-400 leading-relaxed m-0">
                Gunakan bila ingin menyimpan rangkuman singkat bahasamu sendiri
                atau perintah penting agar mudah diintip lagi saat lupa.
              </p>

              <textarea
                id={`notes-${node.id}`}
                rows={4}
                value={entry.personalNotes}
                onChange={(e) => onUpdateNotes(node.id, e.target.value)}
                placeholder="Contoh: catatan poin penting / perintah yang sering lupa..."
                className="w-full p-2.5 bg-[#0A0F16] border-2 border-slate-700 focus:border-cyan-400 focus:outline-none text-xs text-slate-100 leading-relaxed resize-y"
              />

              <div>
                <label
                  htmlFor={`proof-${node.id}`}
                  className="block text-[11px] font-semibold text-slate-300 mb-1"
                >
                  Simpan Link Repo / Mini-Project (Opsional):
                </label>
                <div className="flex items-center gap-2">
                  <input
                    id={`proof-${node.id}`}
                    type="url"
                    value={entry.proofLink}
                    onChange={(e) => onUpdateProofLink(node.id, e.target.value)}
                    placeholder="https://github.com/..."
                    className="flex-1 min-w-0 px-2.5 py-1.5 bg-[#0A0F16] border-2 border-slate-700 focus:border-cyan-400 focus:outline-none text-xs text-slate-100"
                  />
                  {canOpenProof ? (
                    <a
                      href={entry.proofLink.trim()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="pixel-btn pixel-btn-cyan cursor-pixel-pointer px-2.5 py-1.5 text-xs font-bold no-underline shrink-0"
                    >
                      Buka ↗
                    </a>
                  ) : (
                    <button
                      type="button"
                      disabled
                      className="pixel-btn px-2.5 py-1.5 text-xs shrink-0"
                    >
                      Buka ↗
                    </button>
                  )}
                </div>
              </div>

              <div className="text-[10px] text-slate-500">
                Tersimpan otomatis • {formatUpdatedAt(entry.updatedAt)}
              </div>
            </div>
          )}
        </section>

        {/* Connected Tolak Ukur Milestones */}
        {dependentCareers.length > 0 && (
          <div className="pt-2 border-t border-slate-800">
            <div className="text-[10px] font-semibold text-slate-400 mb-1.5">
              Bab ini mengalir menuju Tolak Ukur:
            </div>
            <div className="flex flex-wrap gap-1.5">
              {dependentCareers.map((career) => (
                <button
                  key={career.id}
                  type="button"
                  onClick={() => onPreviewCareerRoute(career.id)}
                  className="cursor-pixel-pointer text-[10px] px-2 py-0.5 bg-slate-900 hover:bg-slate-800 text-yellow-200 border border-slate-700 hover:border-yellow-400 transition-colors text-left"
                >
                  ★ {career.title}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </aside>
  );
}
