import React from 'react';
import { ToastNotification } from '../types/roadmap';
import { CheckmarkSprite, PadlockSprite } from './PixelSprites';

function getToastClasses(type: ToastNotification['type']): string {
  switch (type) {
    case 'locked':
      return 'border-red-500 bg-[#1F1215] text-red-100';
    case 'unlocked':
      return 'border-emerald-400 bg-[#0F241B] text-emerald-100';
    case 'error':
      return 'border-red-400 bg-[#251216] text-red-100';
    case 'info':
      return 'border-cyan-400 bg-[#101F2C] text-cyan-100';
  }
}

interface LockedToastProps {
  toast: ToastNotification | null;
  onDismiss: () => void;
}

export function LockedToast({
  toast,
  onDismiss,
}: LockedToastProps): React.ReactElement | null {
  if (!toast) {
    return null;
  }

  return (
    <div
      role="status"
      aria-live="polite"
      className={`fixed top-[80px] left-1/2 -translate-x-1/2 z-50 w-[520px] max-w-[calc(100vw-2rem)] border-[3px] p-3.5 shadow-2xl ${getToastClasses(
        toast.type
      )}`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-2.5 min-w-0">
          <div className="mt-0.5 shrink-0">
            {toast.type === 'locked' || toast.type === 'error' ? (
              <PadlockSprite size={18} />
            ) : (
              <CheckmarkSprite size={18} />
            )}
          </div>
          <div className="min-w-0">
            <div className="font-pixel text-[10px] tracking-wide mb-1">
              {toast.title}
            </div>
            <p className="text-xs leading-relaxed m-0">{toast.message}</p>
            {toast.items && toast.items.length > 0 && (
              <ul className="mt-2 mb-0 pl-4 space-y-1 text-xs font-bold">
                {toast.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <button
          type="button"
          onClick={onDismiss}
          aria-label="Tutup Notifikasi"
          className="pixel-btn cursor-pixel-pointer px-2 py-0.5 font-pixel text-[9px] shrink-0"
        >
          ✕
        </button>
      </div>
    </div>
  );
}
