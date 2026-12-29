import {
  LearningNode,
  NodeProgressEntry,
  UserProgressState,
} from '../types/roadmap';
import { createEmptyNodeEntry } from './graphLogic';

export const STORAGE_KEY = 'rootquest_state_v1';

const VALID_STATUSES = new Set(['none', 'in_progress', 'completed']);

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isValidNodeEntryShape(rawEntry: unknown): rawEntry is NodeProgressEntry {
  if (!isPlainObject(rawEntry)) {
    return false;
  }

  if (typeof rawEntry.status !== 'string' || !VALID_STATUSES.has(rawEntry.status)) {
    return false;
  }

  if (
    !Array.isArray(rawEntry.checkedCriteria) ||
    rawEntry.checkedCriteria.length !== 3 ||
    !rawEntry.checkedCriteria.every((item) => typeof item === 'boolean')
  ) {
    return false;
  }

  if (typeof rawEntry.personalNotes !== 'string') {
    return false;
  }

  if (typeof rawEntry.proofLink !== 'string') {
    return false;
  }

  if (rawEntry.updatedAt !== null && typeof rawEntry.updatedAt !== 'string') {
    return false;
  }

  return true;
}

export function createDefaultProgress(nodes: LearningNode[]): UserProgressState {
  const entries: Record<string, NodeProgressEntry> = {};
  for (const node of nodes) {
    entries[node.id] = createEmptyNodeEntry();
  }
  return {
    version: 1,
    nodes: entries,
  };
}

export function normalizeProgressState(
  raw: UserProgressState,
  nodes: LearningNode[]
): UserProgressState {
  const normalized = createDefaultProgress(nodes);
  const validNodeIds = new Set(nodes.map((n) => n.id));

  for (const [nodeId, entry] of Object.entries(raw.nodes)) {
    if (validNodeIds.has(nodeId) && isValidNodeEntryShape(entry)) {
      normalized.nodes[nodeId] = {
        status: entry.status,
        checkedCriteria: [
          Boolean(entry.checkedCriteria[0]),
          Boolean(entry.checkedCriteria[1]),
          Boolean(entry.checkedCriteria[2]),
        ],
        personalNotes: entry.personalNotes,
        proofLink: entry.proofLink,
        updatedAt: entry.updatedAt,
      };
    }
  }

  return normalized;
}

export function loadProgress(nodes: LearningNode[]): UserProgressState {
  try {
    const rawText = window.localStorage.getItem(STORAGE_KEY);
    if (!rawText) {
      return createDefaultProgress(nodes);
    }

    const parsed: unknown = JSON.parse(rawText);
    if (!isPlainObject(parsed) || parsed.version !== 1 || !isPlainObject(parsed.nodes)) {
      return createDefaultProgress(nodes);
    }

    return normalizeProgressState(parsed as unknown as UserProgressState, nodes);
  } catch {
    return createDefaultProgress(nodes);
  }
}

export function saveProgress(state: UserProgressState): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors cleanly so UI stays responsive
  }
}

export function resetStoredProgress(nodes: LearningNode[]): UserProgressState {
  const fresh = createDefaultProgress(nodes);
  saveProgress(fresh);
  return fresh;
}

export function formatBackupFilename(now: Date = new Date()): string {
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `rootquest-backup-${year}-${month}-${day}.json`;
}

export function exportBackupJson(state: UserProgressState): string {
  const filename = formatBackupFilename();
  const payload = JSON.stringify(state, null, 2);
  const blob = new Blob([payload], { type: 'application/json' });
  const url = URL.createObjectURL(blob);

  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);

  window.setTimeout(() => {
    URL.revokeObjectURL(url);
  }, 500);

  return filename;
}

export function parseImportJson(
  jsonText: string,
  nodes: LearningNode[]
): UserProgressState {
  let parsed: unknown;
  try {
    parsed = JSON.parse(jsonText);
  } catch {
    throw new Error('File bukan format JSON yang valid.');
  }

  if (!isPlainObject(parsed)) {
    throw new Error('Struktur JSON tidak dikenali (harus berupa objek).');
  }

  if (parsed.version !== 1) {
    throw new Error('Versi skema backup tidak didukung (wajib version: 1).');
  }

  if (!isPlainObject(parsed.nodes)) {
    throw new Error('Properti "nodes" tidak ditemukan atau tidak valid.');
  }

  const validNodeIds = new Set(nodes.map((n) => n.id));
  for (const [nodeId, rawEntry] of Object.entries(parsed.nodes)) {
    if (!validNodeIds.has(nodeId)) {
      throw new Error(`Bab "${nodeId}" tidak ditemukan pada pohon belajar saat ini.`);
    }
    if (!isValidNodeEntryShape(rawEntry)) {
      throw new Error(
        `Data progres pada bab "${nodeId}" rusak atau tidak sesuai skema.`
      );
    }
  }

  return normalizeProgressState(parsed as unknown as UserProgressState, nodes);
}
