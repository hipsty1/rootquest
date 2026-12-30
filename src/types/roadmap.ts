export type NodeState = 'locked' | 'unlocked' | 'in_progress' | 'completed';
export type CareerState = 'sealed' | 'claimed';
export type ProgressFilter = 'all' | 'ready' | 'in_progress' | 'completed';

export type RootFlowGroup =
  | 'foundation'
  | 'dsa'
  | 'embedded'
  | 'data_ai'
  | 'systems_sec'
  | 'cloud_devops'
  | 'backend'
  | 'system_design'
  | 'frontend'
  | 'product_lead';

export type CareerTierGroup =
  | 'Posisi Junior / Entry'
  | 'Posisi Mid — Senior'
  | 'Posisi Expert, Lead & Eksekutif';

export interface VideoRef {
  channel: string;
  title: string;
}

export interface ReadingRef {
  source: string;
  title: string;
  url: string;
}

export interface ChapterReadingMaterial {
  paragraphs: string[];
  codeExample?: string;
  keyTakeaway: string;
}

export interface LearningNode {
  id: string;
  title: string;
  flow: RootFlowGroup;
  prerequisiteIds: string[];
  position: { x: number; y: number };
  estimatedMinutes: string;
  summary: string;
  readingMaterial: ChapterReadingMaterial;
  readings: ReadingRef[];
  videos: VideoRef[];
  optionalChallenge?: string;
  selfTestCriteria: [string, string, string];
}

export interface CareerNode {
  id: string;
  title: string;
  levelLabel: CareerTierGroup;
  sprite: 'root_heart' | 'gold_chest' | 'emerald_gem' | 'cyan_relic' | 'royal_crown';
  prerequisiteIds: string[];
  position: { x: number; y: number };
  summary: string;
  benchmarkNote: string;
}

export interface NodeProgressEntry {
  status: 'none' | 'in_progress' | 'completed';
  checkedCriteria: [boolean, boolean, boolean];
  personalNotes: string;
  proofLink: string;
  updatedAt: string | null;
}

export interface UserProgressState {
  version: 1;
  nodes: Record<string, NodeProgressEntry>;
}

export interface ViewportState {
  x: number;
  y: number;
  scale: number;
}

export interface AncestorRoute {
  careerId: string;
  nodeIds: string[];
  edgeKeys: string[];
}

export interface CareerReadiness {
  careerId: string;
  completedCount: number;
  totalCount: number;
  percentage: number;
  state: CareerState;
  ancestorNodeIds: string[];
}

export interface ToastNotification {
  id: string;
  type: 'locked' | 'unlocked' | 'info' | 'error';
  title: string;
  message: string;
  items?: string[];
}

export interface DustParticle {
  id: number;
  x: number;
  y: number;
  dx: number;
  dy: number;
  color: string;
  size: number;
}
