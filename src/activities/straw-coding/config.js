/**
 * @file src/activities/straw-coding/config.js
 * @description Anasınıfı Renk & Pipet Sıralama etkinliği için 4 temel renk ve masa sıralama üreticisi.
 */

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
