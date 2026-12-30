import {
  AncestorRoute,
  CareerNode,
  CareerReadiness,
  CareerState,
  LearningNode,
  NodeProgressEntry,
  NodeState,
  UserProgressState,
} from '../types/roadmap';

export interface RootEdge {
  key: string;
  parentId: string;
  childId: string;
  targetType: 'node' | 'career';
  from: { x: number; y: number };
  to: { x: number; y: number };
  siblingIndex: number;
  siblingCount: number;
}

export interface UnlockCascadeResult {
  newlyUnlockedNodes: LearningNode[];
  newlyClaimedCareers: CareerNode[];
}

export interface GlobalMasterySummary {
  completedCount: number;
  totalCount: number;
  readyCount: number;
  percentage: number;
  benchmarkLabel: string;
  claimedBenchmarksCount: number;
}

export function createEmptyNodeEntry(): NodeProgressEntry {
  return {
    status: 'none',
    checkedCriteria: [false, false, false],
    personalNotes: '',
    proofLink: '',
    updatedAt: null,
  };
}

export function getNodeEntry(
  nodeId: string,
  progress: UserProgressState
): NodeProgressEntry {
  const existing = progress.nodes[nodeId];
  if (!existing) {
    return createEmptyNodeEntry();
  }
  return existing;
}

export function buildLearningNodeMap(
  nodes: LearningNode[]
): Map<string, LearningNode> {
  const map = new Map<string, LearningNode>();
  for (const node of nodes) {
    map.set(node.id, node);
  }
  return map;
}

export function buildCareerNodeMap(
  careers: CareerNode[]
): Map<string, CareerNode> {
  const map = new Map<string, CareerNode>();
  for (const career of careers) {
    map.set(career.id, career);
  }
  return map;
}

export function makeEdgeKey(parentId: string, childId: string): string {
  return `${parentId}->${childId}`;
}

export function isNodeEffectivelyCompleted(
  nodeId: string,
  nodes: LearningNode[],
  progress: UserProgressState,
  visited: Set<string> = new Set()
): boolean {
  if (visited.has(nodeId)) {
    return false;
  }

  const nodeMap = buildLearningNodeMap(nodes);
  const node = nodeMap.get(nodeId);
  if (!node) {
    return false;
  }

  const entry = getNodeEntry(nodeId, progress);
  if (entry.status !== 'completed') {
    return false;
  }

  const nextVisited = new Set(visited);
  nextVisited.add(nodeId);

  for (const prereqId of node.prerequisiteIds) {
    if (!isNodeEffectivelyCompleted(prereqId, nodes, progress, nextVisited)) {
      return false;
    }
  }

  return true;
}

export function isNodeUnlocked(
  nodeId: string,
  nodes: LearningNode[],
  progress: UserProgressState
): boolean {
  const nodeMap = buildLearningNodeMap(nodes);
  const node = nodeMap.get(nodeId);
  if (!node) {
    return false;
  }

  if (node.prerequisiteIds.length === 0) {
    return true;
  }

  for (const prereqId of node.prerequisiteIds) {
    if (!isNodeEffectivelyCompleted(prereqId, nodes, progress)) {
      return false;
    }
  }

  return true;
}

export function computeNodeState(
  nodeId: string,
  nodes: LearningNode[],
  progress: UserProgressState
): NodeState {
  if (!isNodeUnlocked(nodeId, nodes, progress)) {
    return 'locked';
  }

  const entry = getNodeEntry(nodeId, progress);
  if (entry.status === 'completed') {
    return 'completed';
  }

  const hasCheckedAny = entry.checkedCriteria.some(Boolean);
  const hasNotes = entry.personalNotes.trim().length > 0;
  const hasProof = entry.proofLink.trim().length > 0;

  if (entry.status === 'in_progress' || hasCheckedAny || hasNotes || hasProof) {
    return 'in_progress';
  }

  return 'unlocked';
}

export function getMissingPrerequisites(
  prerequisiteIds: string[],
  nodes: LearningNode[],
  progress: UserProgressState
): LearningNode[] {
  const nodeMap = buildLearningNodeMap(nodes);
  const missing: LearningNode[] = [];

  for (const prereqId of prerequisiteIds) {
    if (!isNodeEffectivelyCompleted(prereqId, nodes, progress)) {
      const prereqNode = nodeMap.get(prereqId);
      if (prereqNode) {
        missing.push(prereqNode);
      }
    }
  }

  return missing;
}

export function getAllRootEdges(
  nodes: LearningNode[],
  careers: CareerNode[]
): RootEdge[] {
  const nodeMap = buildLearningNodeMap(nodes);
  const rawByParent = new Map<
    string,
    Array<{
      key: string;
      parentId: string;
      childId: string;
      targetType: 'node' | 'career';
      from: { x: number; y: number };
      to: { x: number; y: number };
    }>
  >();

  function pushRawEdge(
    parentId: string,
    childId: string,
    targetType: 'node' | 'career',
    to: { x: number; y: number }
  ): void {
    const parentNode = nodeMap.get(parentId);
    if (!parentNode) {
      return;
    }
    const list = rawByParent.get(parentId) ?? [];
    list.push({
      key: makeEdgeKey(parentNode.id, childId),
      parentId: parentNode.id,
      childId,
      targetType,
      from: parentNode.position,
      to,
    });
    rawByParent.set(parentId, list);
  }

  for (const childNode of nodes) {
    for (const parentId of childNode.prerequisiteIds) {
      pushRawEdge(parentId, childNode.id, 'node', childNode.position);
    }
  }

  for (const career of careers) {
    for (const parentId of career.prerequisiteIds) {
      pushRawEdge(parentId, career.id, 'career', career.position);
    }
  }

  const edges: RootEdge[] = [];
  for (const [, children] of rawByParent.entries()) {
    // Sort outgoing branches left-to-right so root collars fan out cleanly without crossing
    const sorted = [...children].sort((a, b) => a.to.x - b.to.x);
    sorted.forEach((item, index) => {
      edges.push({
        ...item,
        siblingIndex: index,
        siblingCount: sorted.length,
      });
    });
  }

  return edges;
}

export function getAncestorRoute(
  careerId: string,
  nodes: LearningNode[],
  careers: CareerNode[]
): AncestorRoute {
  const nodeMap = buildLearningNodeMap(nodes);
  const careerMap = buildCareerNodeMap(careers);
  const career = careerMap.get(careerId);

  if (!career) {
    return {
      careerId,
      nodeIds: [],
      edgeKeys: [],
    };
  }

  const visitedNodes = new Set<string>();
  const collectedEdges = new Set<string>();

  function traverseNodeAncestors(currentNodeId: string): void {
    const currentNode = nodeMap.get(currentNodeId);
    if (!currentNode) {
      return;
    }

    const alreadyVisited = visitedNodes.has(currentNodeId);
    visitedNodes.add(currentNodeId);

    for (const parentId of currentNode.prerequisiteIds) {
      if (nodeMap.has(parentId)) {
        collectedEdges.add(makeEdgeKey(parentId, currentNodeId));
        if (!alreadyVisited) {
          traverseNodeAncestors(parentId);
        }
      }
    }
  }

  for (const directParentId of career.prerequisiteIds) {
    if (nodeMap.has(directParentId)) {
      collectedEdges.add(makeEdgeKey(directParentId, career.id));
      traverseNodeAncestors(directParentId);
    }
  }

  const orderedNodeIds = nodes
    .filter((n) => visitedNodes.has(n.id))
    .map((n) => n.id);

  return {
    careerId,
    nodeIds: orderedNodeIds,
    edgeKeys: Array.from(collectedEdges),
  };
}

export function computeCareerReadiness(
  careerId: string,
  nodes: LearningNode[],
  careers: CareerNode[],
  progress: UserProgressState
): CareerReadiness {
  const route = getAncestorRoute(careerId, nodes, careers);
  const totalCount = route.nodeIds.length;
  let completedCount = 0;

  for (const ancestorId of route.nodeIds) {
    if (isNodeEffectivelyCompleted(ancestorId, nodes, progress)) {
      completedCount += 1;
    }
  }

  const percentage =
    totalCount === 0 ? 100 : Math.round((completedCount / totalCount) * 100);
  const state: CareerState =
    totalCount > 0 && completedCount === totalCount ? 'claimed' : 'sealed';

  return {
    careerId,
    completedCount,
    totalCount,
    percentage,
    state,
    ancestorNodeIds: route.nodeIds,
  };
}

export function getUnlockableChildren(
  prevProgress: UserProgressState,
  nextProgress: UserProgressState,
  nodes: LearningNode[],
  careers: CareerNode[]
): UnlockCascadeResult {
  const newlyUnlockedNodes: LearningNode[] = [];
  const newlyClaimedCareers: CareerNode[] = [];

  for (const node of nodes) {
    const wasUnlocked = isNodeUnlocked(node.id, nodes, prevProgress);
    const nowUnlocked = isNodeUnlocked(node.id, nodes, nextProgress);
    if (!wasUnlocked && nowUnlocked) {
      newlyUnlockedNodes.push(node);
    }
  }

  for (const career of careers) {
    const prevReadiness = computeCareerReadiness(
      career.id,
      nodes,
      careers,
      prevProgress
    );
    const nextReadiness = computeCareerReadiness(
      career.id,
      nodes,
      careers,
      nextProgress
    );
    if (prevReadiness.state === 'sealed' && nextReadiness.state === 'claimed') {
      newlyClaimedCareers.push(career);
    }
  }

  return {
    newlyUnlockedNodes,
    newlyClaimedCareers,
  };
}

export function getDependentCareersForNode(
  nodeId: string,
  nodes: LearningNode[],
  careers: CareerNode[]
): CareerNode[] {
  const dependentCareers: CareerNode[] = [];

  for (const career of careers) {
    const route = getAncestorRoute(career.id, nodes, careers);
    if (route.nodeIds.includes(nodeId)) {
      dependentCareers.push(career);
    }
  }

  return dependentCareers;
}

export function computeJourneyBenchmarkLabel(
  completedCount: number,
  claimedBenchmarks: CareerNode[]
): string {
  const cto = claimedBenchmarks.find((b) => b.id === 'c_cto');
  if (cto) {
    return 'Setara Chief Technology Officer (CTO)';
  }

  const expert = claimedBenchmarks.filter(
    (b) => b.levelLabel === 'Posisi Expert, Lead & Eksekutif'
  );
  if (expert.length >= 2) {
    return 'Setara Principal & Engineering Leader';
  }
  if (expert.length === 1) {
    return `Setara ${expert[0].title}`;
  }

  const midSenior = claimedBenchmarks.filter(
    (b) => b.levelLabel === 'Posisi Mid — Senior'
  );
  if (midSenior.length >= 2) {
    return 'Setara Senior Engineer (Multi-Jalur)';
  }
  if (midSenior.length === 1) {
    return `Setara ${midSenior[0].title}`;
  }

  const junior = claimedBenchmarks.filter(
    (b) => b.levelLabel === 'Posisi Junior / Entry'
  );
  if (junior.length >= 2) {
    return 'Siap Melamar Junior (Multi-Posisi)';
  }
  if (junior.length === 1) {
    return `Siap Jalur ${junior[0].title}`;
  }

  if (completedCount >= 8) {
    return 'Fondasi Selesai — Menempuh Jalur Posisi';
  }
  if (completedCount >= 4) {
    return 'Paham Logika Dasar';
  }
  if (completedCount >= 1) {
    return 'Mulai Mengenal Konsep';
  }
  return 'Tunas Awal — Pilih / Ikuti Jalur dari Atas';
}

export function computeGlobalMastery(
  nodes: LearningNode[],
  careers: CareerNode[],
  progress: UserProgressState
): GlobalMasterySummary {
  const totalCount = nodes.length;
  let completedCount = 0;
  let readyCount = 0;

  for (const node of nodes) {
    const state = computeNodeState(node.id, nodes, progress);
    if (state === 'completed') {
      completedCount += 1;
    } else if (state === 'unlocked' || state === 'in_progress') {
      readyCount += 1;
    }
  }

  const claimedBenchmarks: CareerNode[] = [];
  for (const career of careers) {
    const readiness = computeCareerReadiness(
      career.id,
      nodes,
      careers,
      progress
    );
    if (readiness.state === 'claimed') {
      claimedBenchmarks.push(career);
    }
  }

  const percentage =
    totalCount === 0 ? 0 : Math.round((completedCount / totalCount) * 100);
  const benchmarkLabel = computeJourneyBenchmarkLabel(
    completedCount,
    claimedBenchmarks
  );

  return {
    completedCount,
    totalCount,
    readyCount,
    percentage,
    benchmarkLabel,
    claimedBenchmarksCount: claimedBenchmarks.length,
  };
}
