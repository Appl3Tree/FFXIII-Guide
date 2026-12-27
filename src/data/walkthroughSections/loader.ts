import type { WalkthroughAreaSection } from '../../types/guide';

const cache = new Map<string, WalkthroughAreaSection[]>();

export async function loadChapterSections(
  chapterId: string,
): Promise<WalkthroughAreaSection[]> {
  const hit = cache.get(chapterId);
  if (hit) return hit;

  let slice: WalkthroughAreaSection[];
  if (chapterId === 'ch-01' || chapterId === 'ch-02' || chapterId === 'ch-03') {
    const mod = await import('./ch01to03');
    slice = mod.SECTIONS_CH01_TO_03;
  } else if (chapterId === 'ch-04' || chapterId === 'ch-05' || chapterId === 'ch-06') {
    const mod = await import('./ch04to06');
    slice = mod.SECTIONS_CH04_TO_06;
  } else if (chapterId === 'ch-07' || chapterId === 'ch-08' || chapterId === 'ch-09') {
    const mod = await import('./ch07to09');
    slice = mod.SECTIONS_CH07_TO_09;
  } else if (chapterId === 'ch-10' || chapterId === 'ch-11') {
    const mod = await import('./ch10to11');
    slice = mod.SECTIONS_CH10_TO_11;
  } else if (chapterId === 'postgame') {
    const mod = await import('./ch12to13');
    slice = mod.SECTIONS_POSTGAME;
  } else {
    const mod = await import('./ch12to13');
    slice = mod.SECTIONS_CH12_TO_13;
  }

  const byChapter = new Map<string, WalkthroughAreaSection[]>();
  for (const sec of slice) {
    const list = byChapter.get(sec.chapterId) ?? [];
    list.push(sec);
    byChapter.set(sec.chapterId, list);
  }
  for (const [cid, list] of byChapter.entries()) {
    list.sort((a, b) => a.order - b.order);
    cache.set(cid, list);
  }
  return cache.get(chapterId) ?? [];
}
