import React, { useRef } from 'react';
import {
  CareerNode,
  CareerReadiness,
} from '../types/roadmap';
import { GlobalMasterySummary } from '../utils/graphLogic';

interface HudBarProps {
  mastery: GlobalMasterySummary;
  careers: CareerNode[];
  previewCareerId: string | null;
  previewCareerReadiness: CareerReadiness | null;
  onSelectPreviewCareer: (careerId: string | null) => void;
  onExportJson: () => void;
  onImportJsonFile: (file: File) => void;
  onOpenResetModal: () => void;
}

export function HudBar({
  mastery,
  careers,
  previewCareerId,
  previewCareerReadiness,
  onSelectPreviewCareer,
  onExportJson,
  onImportJsonFile,
  onOpenResetModal,
}: HudBarProps): React.ReactElement {
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  function handleFileChange(event: React.ChangeEvent<HTMLInputElement>): void {
    const file = event.target.files?.[0];
    if (file) {
      onImportJsonFile(file);
    }
    event.target.value = '';
  }

  const juniorCareers = careers.filter(
    (c) => c.levelLabel === 'Posisi Junior / Entry'
  );
  const midSeniorCareers = careers.filter(
    (c) => c.levelLabel === 'Posisi Mid — Senior'
  );
  const expertLeadCareers = careers.filter(
    (c) => c.levelLabel === 'Posisi Expert, Lead & Eksekutif'
  );

  return (
    <header className="min-h-[66px] w-full bg-[#101620] border-b-[3px] border-slate-700 px-4 py-2 flex items-center justify-between gap-4 z-40 shrink-0 overflow-hidden">
      {/* LEFT: Title + Chapter Progress + Current Tolak Ukur Badge */}
      <div className="flex items-center gap-3 min-w-0">
        <div className="flex items-center gap-2 shrink-0">
          <div className="w-8 h-8 bg-emerald-950 border-2 border-emerald-400 flex items-center justify-center font-pixel text-xs text-emerald-300">
            RQ
          </div>
          <div className="hidden sm:block">
            <div className="font-pixel text-xs text-white tracking-wider">
              ROOTQUEST
            </div>
            <div className="text-[10px] text-emerald-300/90 font-semibold">
              Pohon Belajar Bertahap
            </div>
          </div>
        </div>

        <div className="h-8 w-[2px] bg-slate-800 shrink-0" />

        <div className="w-40 xl:w-48 shrink-0">
          <div className="flex items-center justify-between text-[10px] mb-1">
            <span className="font-bold text-slate-200">
              {mastery.completedCount} / {mastery.totalCount} Bab Paham
            </span>
            <span className="font-bold text-cyan-300">{mastery.percentage}%</span>
          </div>
          <div className="w-full h-2.5 bg-slate-900 border border-slate-700 overflow-hidden">
            <div
              style={{ width: `${mastery.percentage}%` }}
              className="h-full bg-gradient-to-r from-sky-400 to-emerald-400 transition-all duration-300"
            />
          </div>
        </div>

        <div
          title={`Tolak ukur perjalanan saat ini: ${mastery.benchmarkLabel}`}
          className="px-2.5 py-1 bg-amber-950/75 border-2 border-yellow-500/80 min-w-0 max-w-[240px] xl:max-w-[300px]"
        >
          <div className="text-[9px] uppercase tracking-wider text-yellow-300/85 font-bold">
            Tolak Ukur Saat Ini
          </div>
          <div className="text-[11px] font-bold text-yellow-100 truncate">
            {mastery.benchmarkLabel}
          </div>
        </div>
      </div>

      {/* CENTER: Flow Highlight Dropdown (clean, never overlapping) */}
      <div className="flex items-center gap-2 min-w-0 shrink">
        <select
          id="benchmark-route-select"
          aria-label="Pilih Jalur Posisi Pekerjaan IT"
          value={previewCareerId ?? ''}
          onChange={(e) =>
            onSelectPreviewCareer(e.target.value ? e.target.value : null)
          }
          className="px-2.5 py-1.5 bg-[#0A0F16] border-2 border-slate-600 focus:border-yellow-400 focus:outline-none text-xs text-slate-100 w-[235px] xl:w-[295px] truncate cursor-pixel-pointer"
        >
          <option value="">🗺 Pilih Jalur Posisi IT (21 Profesi)</option>
          <optgroup label="🌱 Posisi Entry / Junior (9 Jalur)">
            {juniorCareers.map((career) => (
              <option key={career.id} value={career.id}>
                {career.title}
              </option>
            ))}
          </optgroup>
          <optgroup label="🚀 Posisi Mid — Senior & PM (8 Jalur)">
            {midSeniorCareers.map((career) => (
              <option key={career.id} value={career.id}>
                {career.title}
              </option>
            ))}
          </optgroup>
          <optgroup label="👑 Expert, Architect, Lead & CTO (4 Jalur)">
            {expertLeadCareers.map((career) => (
              <option key={career.id} value={career.id}>
                {career.title}
              </option>
            ))}
          </optgroup>
        </select>

        {previewCareerReadiness && (
          <div className="flex items-center gap-1 px-2 py-1 bg-yellow-950/70 border border-yellow-500/70 text-[11px] text-yellow-200 whitespace-nowrap shrink-0">
            <span>
              {previewCareerReadiness.completedCount}/
              {previewCareerReadiness.totalCount} Bab
            </span>
            <button
              type="button"
              onClick={() => onSelectPreviewCareer(null)}
              title="Matikan sorotan alur"
              className="ml-1 text-yellow-300 hover:text-white font-bold cursor-pixel-pointer"
            >
              ✕
            </button>
          </div>
        )}
      </div>

      {/* RIGHT: Export JSON, Import JSON, Reset */}
      <div className="flex items-center gap-2 shrink-0">
        <button
          type="button"
          onClick={onExportJson}
          className="pixel-btn pixel-btn-cyan cursor-pixel-pointer px-2.5 py-1.5 text-xs font-bold"
        >
          Export
        </button>

        <input
          ref={fileInputRef}
          type="file"
          accept=".json,application/json"
          onChange={handleFileChange}
          className="hidden"
        />
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          className="pixel-btn cursor-pixel-pointer px-2.5 py-1.5 text-xs font-bold"
        >
          Import
        </button>

        <button
          type="button"
          onClick={onOpenResetModal}
          className="pixel-btn pixel-btn-red cursor-pixel-pointer px-2.5 py-1.5 text-xs font-bold"
        >
          Reset
        </button>
      </div>
    </header>
  );
}
