import { describe, expect, it } from 'vitest';
import { canPlanRole, PARTY_PLANNING_POINTS, ROLES } from '../src/data/characterBuilds';
import { paradigmName } from '../src/data/paradigmNames';
import { SECTIONS_CH01_TO_03 } from '../src/data/walkthroughSections/ch01to03';
import { indexRoute, routeBlockId, routeIntelAnchorId } from '../src/lib/walkthroughRoute';

function point(id: string) {
  return PARTY_PLANNING_POINTS.find((entry) => entry.id === id)!;
}

describe('FFXIII story-party choices', () => {
  it('does not offer locked roles before the opening walker', () => {
    expect(ROLES.filter((role) => canPlanRole('sazh', role, point('rail')))).toEqual([]);
    expect(ROLES.filter((role) => canPlanRole('sazh', role, point('lake-return')))).toEqual(['RAV']);
    expect(ROLES.filter((role) => canPlanRole('sazh', role, point('walker')))).toEqual(['RAV', 'SYN']);
    expect(canPlanRole('lightning', 'MED', point('walker'))).toBe(false);
    expect(canPlanRole('lightning', 'MED', point('lightning-trial'))).toBe(true);
  });

  it('uses the menu name for the same shift in any slot order', () => {
    expect(paradigmName(['SEN', 'MED', 'SYN'])).toBe('Protection');
    expect(paradigmName(['SYN', 'SEN', 'MED'])).toBe('Protection');
    expect(paradigmName(['SEN', 'MED'])).toBe('Lifeguard');
  });

  it('does not unlock secondary roles just by raising the chapter cap to Stage 7', () => {
    expect(point('ark-entry').stage).toBe(point('ark').stage);
    expect(canPlanRole('hope', 'SEN', point('ark-entry'))).toBe(false);
    expect(canPlanRole('hope', 'SEN', point('ark'))).toBe(true);
  });
});

describe('cutoff recovery links', () => {
  it('points to the latest available Recon battle without asking for its tick at the 11-E lift', () => {
    const chapter = SECTIONS_CH01_TO_03.filter((section) => section.chapterId === 'ch-01');
    const opening = chapter[0]!;
    const snow = chapter[2]!;
    const beforeLift = opening.narrative.findIndex((block) => block.kind === 'gate-check');
    const beforeBike = snow.narrative.findIndex((block) => block.kind === 'gate-check');
    const lastRecon = snow.narrative.findIndex((block) => block.kind === 'encounters' && block.intelIds.includes('intel-016'));
    const { targetsByGate } = indexRoute(chapter);
    expect(targetsByGate.get(routeBlockId(opening.id, beforeLift))?.get('sph-ch01-04')).toBe('sph-ch01-04');
    expect(targetsByGate.get(routeBlockId(opening.id, beforeLift))?.get('ch01-cp-01')).toBe('ch01-cp-01');
    expect(targetsByGate.get(routeBlockId(opening.id, beforeLift))?.has('intel-016')).toBe(false);
    expect(targetsByGate.get(routeBlockId(snow.id, beforeBike))?.get('intel-016')).toBe(routeIntelAnchorId(routeBlockId(snow.id, lastRecon), 'intel-016'));
  });
});
