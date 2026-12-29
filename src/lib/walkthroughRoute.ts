import { ALL_MISSION_IDS, MISSABLE_SPHERE_SET, missionClearKey, missionFiveStarKey, STORY_KEY_SPHERE_SET } from '../data/progressIds';
import type {
  PlaystyleMode,
  RecoveryStatus,
  TreasureSphereEntry,
  WalkthroughAreaSection,
  WalkthroughBlock,
} from '../types/guide';

const EMPTY_IDS: readonly string[] = [];

type GateBlock = Extract<WalkthroughBlock, { kind: 'gate-check' }>;

export type RouteRequirement = { id: string; target?: string } & (
  | { kind: 'sphere' | 'intel' | 'checkpoint' }
  | { kind: 'mission'; number: number }
  | { kind: 'reward'; name: string }
);

export interface RouteGate {
  anchor: string;
  title: string;
  recovery: RecoveryStatus;
  requirements: readonly RouteRequirement[];
}

export interface RouteStep {
  anchor: string;
  section: WalkthroughAreaSection;
  start: number;
  end: number;
  block: WalkthroughBlock;
  trackedIds: readonly string[];
}

export function routeBlockId(sectionId: string, position: number): string {
  return `${sectionId}-beat-${position + 1}`;
}

export function routeIntelAnchorId(anchorId: string, intelId: string): string {
  return `${anchorId}-${intelId}`;
}

export function bookmarkChapterId(sectionId: string): string | undefined {
  if (sectionId.length > 120) return undefined;
  const match = /^sec-(?:ch(0[1-9]|1[0-3])|(postgame))-[a-z0-9-]+$/.exec(sectionId);
  return match ? (match[1] ? `ch-${match[1]}` : 'postgame') : undefined;
}

export function intelIdsAt(block: WalkthroughBlock): readonly string[] {
  return block.kind === 'encounters' || block.kind === 'boss'
    ? block.intelIds ?? EMPTY_IDS
    : EMPTY_IDS;
}

export function sphereGearKey(sphere: TreasureSphereEntry): string | undefined {
  const gear = sphere.gearReference;
  if (!gear || sphere.conditionalReward) return undefined;
  return gear.startsWith('acc-') ? gear : `wpn-t1-${gear}`;
}

export function getStepCompletionIds(
  step: RouteStep,
  spheresById: ReadonlyMap<string, TreasureSphereEntry>,
  isChecked: (id: string) => boolean,
): string[] {
  const ids: string[] = [];
  const { block } = step;
  if (block.kind === 'pickup') {
    for (const id of block.sphereIds) {
      if (isChecked(id)) continue;
      ids.push(id);
      const sphere = spheresById.get(id);
      const gear = sphere ? sphereGearKey(sphere) : undefined;
      if (gear && !isChecked(gear) && !ids.includes(gear)) ids.push(gear);
    }
  } else if (block.kind === 'milestone') {
    for (const id of block.checkpointIds) {
      if (!isChecked(id)) ids.push(id);
    }
  }
  return ids;
}

export function getGateRemaining(
  gate: RouteGate,
  playstyle: PlaystyleMode,
  isChecked: (id: string) => boolean,
): RouteRequirement[] {
  return gate.requirements.filter((entry) => {
    if (entry.kind === 'mission') {
      return playstyle !== 'story' && !isChecked(entry.id) && !isChecked(missionFiveStarKey(entry.number));
    }
    if (entry.kind === 'sphere' && playstyle !== '100%' &&
      !MISSABLE_SPHERE_SET.has(entry.id) && !STORY_KEY_SPHERE_SET.has(entry.id)) return false;
    if (entry.kind === 'reward' && playstyle !== '100%') return false;
    return !isChecked(entry.id);
  });
}

function trackerIdsAt(block: WalkthroughBlock): readonly string[] {
  if (block.kind === 'pickup') return block.sphereIds;
  if (block.kind === 'milestone') return [
    ...block.checkpointIds,
    ...(block.linkedMissionNumbers ?? []).map((number) => ALL_MISSION_IDS[number - 1]!),
    ...(block.linkedAchievementIds ?? EMPTY_IDS),
    ...(block.linkedAnalectIds ?? EMPTY_IDS),
    ...(block.treasureRewards ?? []).map(({ id }) => id),
  ];
  return intelIdsAt(block);
}

export function indexRoute(sections: readonly WalkthroughAreaSection[]) {
  const lastOpportunity = new Map<string, string>();
  const sphereIdsBySection = new Map<string, readonly string[]>();
  const gates = new Map<string, RouteGate>();
  const steps: RouteStep[] = [];
  const stepIndexByAnchor = new Map<string, number>();
  const intelIds = new Set<string>();
  const seenSpheres = new Set<string>();
  const rewards = new Map<string, RouteRequirement>();
  const chapterSphereIds = sections.flatMap((section) => section.narrative.flatMap((block) => block.kind === 'pickup' ? block.sphereIds : []));

  function indexGate(block: GateBlock, anchor: string) {
    const requirements: RouteRequirement[] = [];
    // Include every pickup the route has passed, not just the hand-authored reminders.
    const spheres = new Set(block.includeChapterPickups ? chapterSphereIds : seenSpheres);
    for (const id of block.requiredSphereIds) spheres.add(id);
    for (const id of block.guardedSphereIds ?? EMPTY_IDS) spheres.add(id);
    for (const id of spheres) requirements.push({ kind: 'sphere', id, target: id });
    for (const id of block.requiredIntelIds ?? EMPTY_IDS) requirements.push({ kind: 'intel', id, target: lastOpportunity.get(id) });
    for (const id of block.requiredCheckpointIds ?? EMPTY_IDS) requirements.push({ kind: 'checkpoint', id, target: lastOpportunity.get(id) });
    for (const reward of rewards.values()) requirements.push(reward);
    gates.set(anchor, {
      anchor,
      title: block.title,
      recovery: block.recovery ?? (block.access === 'temporary' ? 'clear-save' : 'permanent'),
      requirements,
    });
  }

  for (const section of sections) {
    const sphereIds: string[] = [];
    let start = 0;
    const firstStep = steps.length;
    stepIndexByAnchor.set(section.id, firstStep);

    function addStep(block: WalkthroughBlock, end: number, trackedIds: readonly string[]) {
      const anchor = routeBlockId(section.id, end);
      const stepIndex = steps.length;
      steps.push({ anchor, section, start, end, block, trackedIds });
      for (let i = start; i <= end; i += 1) stepIndexByAnchor.set(routeBlockId(section.id, i), stepIndex);
      for (const id of intelIdsAt(block)) stepIndexByAnchor.set(routeIntelAnchorId(anchor, id), stepIndex);
      if (block.kind === 'boss') stepIndexByAnchor.set(block.bossId, stepIndex);
      if (block.kind === 'pickup') for (const id of block.sphereIds) stepIndexByAnchor.set(id, stepIndex);
      if (block.kind === 'milestone') {
        for (const id of trackedIds) stepIndexByAnchor.set(`${anchor}-${id}`, stepIndex);
        for (const id of block.checkpointIds) stepIndexByAnchor.set(id, stepIndex);
      }
      start = end + 1;
    }

    section.narrative.forEach((block, position) => {
      const anchor = routeBlockId(section.id, position);
      if (block.kind === 'pickup') {
        for (const id of block.sphereIds) {
          sphereIds.push(id);
          seenSpheres.add(id);
        }
      } else if (block.kind === 'milestone') {
        for (const id of block.checkpointIds) lastOpportunity.set(id, id);
        for (const number of block.linkedMissionNumbers ?? []) {
          const id = missionClearKey(number);
          rewards.set(id, { kind: 'mission', id, number, target: `${anchor}-${missionFiveStarKey(number)}` });
        }
        for (const { id, name } of block.treasureRewards ?? []) {
          rewards.set(id, { kind: 'reward', id, name, target: `${anchor}-${id}` });
        }
      } else if (block.kind === 'gate-check') {
        indexGate(block, anchor);
      }
      for (const id of intelIdsAt(block)) {
        intelIds.add(id);
        lastOpportunity.set(id, routeIntelAnchorId(anchor, id));
      }
      if (block.kind === 'pickup' || block.kind === 'encounters' || block.kind === 'boss' || block.kind === 'milestone' || block.kind === 'gate-check') {
        addStep(block, position, trackerIdsAt(block));
      }
    });
    const lastPosition = section.narrative.length - 1;
    if (start <= lastPosition) addStep(section.narrative[lastPosition]!, lastPosition, EMPTY_IDS);
    sphereIdsBySection.set(section.id, sphereIds);
  }
  return { sphereIdsBySection, gates, steps, stepIndexByAnchor, intelIds };
}
