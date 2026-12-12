/**
 * @file src/activities/straw-coding/config.js
 * @description Anasınıfı Renk & Pipet Kodlama etkinliği sabitleri, 4 temel renk, sıralama ve örüntü üreticileri.
 */

import { RAISE_TOPICS } from './raiseTopics';

export { RAISE_TOPICS };

export const STRAW_COLORS = [
  { id: 'red', name: 'Kırmızı', hex: '#EF4444', stripe: '#FCA5A5', dark: '#B91C1C', light: '#FEE2E2', text: '#FFFFFF' },
  { id: 'green', name: 'Yeşil', hex: '#22C55E', stripe: '#86EFAC', dark: '#15803D', light: '#DCFCE7', text: '#FFFFFF' },
  { id: 'blue', name: 'Mavi', hex: '#3B82F6', stripe: '#93C5FD', dark: '#1D4ED8', light: '#DBEAFE', text: '#FFFFFF' },
  { id: 'yellow', name: 'Sarı', hex: '#FACC15', stripe: '#FEF08A', dark: '#CA8A04', light: '#FEF9C3', text: '#0F172A' },
];

export const COLOR_BY_ID = Object.fromEntries(STRAW_COLORS.map((c) => [c.id, c]));

export function createRandomLineup(count = 4) {
  const ids = STRAW_COLORS.map((c) => c.id);
  const result = [];
  for (let i = 0; i < count; i++) {
    let pick = ids[Math.floor(Math.random() * ids.length)];
    if (i >= 2 && result[i - 1] === pick && result[i - 2] === pick) {
      const others = ids.filter((id) => id !== pick);
      pick = others[Math.floor(Math.random() * others.length)];
    }
    result.push(pick);
  }
  return result;
}

const PATTERN_TEMPLATES = {
  ab: [
    { name: 'AB - AB', seq: [0, 1, 0, 1, 0], blankFrom: 4 },
    { name: 'AB - AB', seq: [0, 1, 0, 1, 0, 1], blankFrom: 4 },
  ],
  aabb: [
    { name: 'AA - BB', seq: [0, 0, 1, 1, 0], blankFrom: 4 },
    { name: 'AA - BB', seq: [0, 0, 1, 1, 0, 0], blankFrom: 4 },
  ],
  abc: [
    { name: 'ABC - ABC', seq: [0, 1, 2, 0, 1, 2], blankFrom: 5 },
    { name: 'ABC - ABC', seq: [0, 1, 2, 0, 1, 2], blankFrom: 4 },
  ],
};

export function createStrawPattern(ruleType = 'ab') {
  const list = PATTERN_TEMPLATES[ruleType] || PATTERN_TEMPLATES.ab;
  const tpl = list[Math.floor(Math.random() * list.length)];
  const palette = [...STRAW_COLORS].sort(() => Math.random() - 0.5).map((c) => c.id);

  const items = tpl.seq.map((colorIdx, idx) => ({
    index: idx,
    expected: palette[colorIdx],
    isHidden: idx >= tpl.blankFrom,
  }));

  return {
    id: `straw-pat-${Date.now()}-${Math.random()}`,
    ruleName: tpl.name,
    items,
  };
}
