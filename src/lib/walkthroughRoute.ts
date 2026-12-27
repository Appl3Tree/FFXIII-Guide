import type { WalkthroughAreaSection, WalkthroughBlock } from '../types/guide';

const EMPTY_IDS: readonly string[] = [];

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

export function indexRoute(sections: readonly WalkthroughAreaSection[]) {
  const lastOpportunity = new Map<string, string>();
  const sphereIdsBySection = new Map<string, readonly string[]>();
  const targetsByGate = new Map<string, ReadonlyMap<string, string>>();
  const intelIds = new Set<string>();

  for (const section of sections) {
    const sphereIds: string[] = [];
    section.narrative.forEach((block, position) => {
      const anchor = routeBlockId(section.id, position);
      if (block.kind === 'pickup') {
        for (const id of block.sphereIds) {
          sphereIds.push(id);
          lastOpportunity.set(id, id);
        }
      } else if (block.kind === 'milestone') {
        for (const id of block.checkpointIds) lastOpportunity.set(id, id);
      } else if (block.kind === 'gate-check') {
        const targets = new Map<string, string>();
        for (const ids of [block.requiredSphereIds, block.requiredIntelIds, block.requiredCheckpointIds]) {
          for (const id of ids ?? EMPTY_IDS) {
            const target = lastOpportunity.get(id);
            if (target) targets.set(id, target);
          }
        }
        targetsByGate.set(anchor, targets);
      }
      for (const id of intelIdsAt(block)) {
        intelIds.add(id);
        lastOpportunity.set(id, routeIntelAnchorId(anchor, id));
      }
    });
    sphereIdsBySection.set(section.id, sphereIds);
  }
  return { sphereIdsBySection, targetsByGate, intelIds };
}
