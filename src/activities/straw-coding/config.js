/**
 * @file src/activities/straw-coding/config.js
 * @description Anasınıfı Renk & Pipet Kodlama etkinliği sabitleri, 4 temel renk, örüntü ve Kaldır konuları.
 */

export const STRAW_COLORS = [
  { id: 'red', name: 'Kırmızı', hex: '#EF4444', stripe: '#FCA5A5', dark: '#B91C1C', light: '#FEE2E2', text: '#FFFFFF' },
  { id: 'green', name: 'Yeşil', hex: '#22C55E', stripe: '#86EFAC', dark: '#15803D', light: '#DCFCE7', text: '#FFFFFF' },
  { id: 'blue', name: 'Mavi', hex: '#3B82F6', stripe: '#93C5FD', dark: '#1D4ED8', light: '#DBEAFE', text: '#FFFFFF' },
  { id: 'yellow', name: 'Sarı', hex: '#FACC15', stripe: '#FEF08A', dark: '#CA8A04', light: '#FEF9C3', text: '#0F172A' },
];

export const COLOR_BY_ID = Object.fromEntries(STRAW_COLORS.map((c) => [c.id, c]));

export const RAISE_TOPICS = [
  {
    id: 'fly',
    title: 'Uçar mı / Uçamaz mı?',
    icon: '🪽',
    defaultColors: ['blue', 'red'],
    sides: [
      { id: 'yes', icon: '🪽', label: 'Uçabilir' },
      { id: 'no', icon: '🐾', label: 'Uçamaz' },
    ],
    items: [
      { emoji: '🦅', name: 'Kartal', side: 'yes' },
      { emoji: '🐧', name: 'Penguen', side: 'no' },
      { emoji: '🦋', name: 'Kelebek', side: 'yes' },
      { emoji: '🐓', name: 'Horoz / Tavuk', side: 'no' },
      { emoji: '🦉', name: 'Baykuş', side: 'yes' },
      { emoji: '🐱', name: 'Kedi', side: 'no' },
      { emoji: '🦜', name: 'Papağan', side: 'yes' },
      { emoji: '🐢', name: 'Kaplumbağa', side: 'no' },
      { emoji: '🐝', name: 'Arı', side: 'yes' },
      { emoji: '🐘', name: 'Fil', side: 'no' },
      { emoji: '🐦', name: 'Kuş', side: 'yes' },
      { emoji: '🐟', name: 'Balık', side: 'no' },
      { emoji: '🦇', name: 'Yarasa', side: 'yes' },
      { emoji: '🐶', name: 'Köpek', side: 'no' },
    ],
  },
  {
    id: 'habitat',
    title: 'Suda mı / Karada mı?',
    icon: '🌊',
    defaultColors: ['blue', 'green'],
    sides: [
      { id: 'water', icon: '🌊', label: 'Suda Yaşar' },
      { id: 'land', icon: '🌳', label: 'Karada Yaşar' },
    ],
    items: [
      { emoji: '🐟', name: 'Balık', side: 'water' },
      { emoji: '🦁', name: 'Aslan', side: 'land' },
      { emoji: '🐬', name: 'Yunus', side: 'water' },
      { emoji: '🐰', name: 'Tavşan', side: 'land' },
      { emoji: '🐙', name: 'Ahtapot', side: 'water' },
      { emoji: '🦒', name: 'Zürafa', side: 'land' },
      { emoji: '🐳', name: 'Balina', side: 'water' },
      { emoji: '🐻', name: 'Ayı', side: 'land' },
      { emoji: '🦀', name: 'Yengeç', side: 'water' },
      { emoji: '🐑', name: 'Koyun', side: 'land' },
    ],
  },
  {
    id: 'edible',
    title: 'Yenir mi / Yenmez mi?',
    icon: '🍎',
    defaultColors: ['green', 'red'],
    sides: [
      { id: 'yes', icon: '😋', label: 'Yenir' },
      { id: 'no', icon: '🚫', label: 'Yenmez' },
    ],
    items: [
      { emoji: '🍎', name: 'Elma', side: 'yes' },
      { emoji: '⚽', name: 'Top', side: 'no' },
      { emoji: '🍌', name: 'Muz', side: 'yes' },
      { emoji: '✏️', name: 'Kalem', side: 'no' },
      { emoji: '🍓', name: 'Çilek', side: 'yes' },
      { emoji: '👟', name: 'Ayakkabı', side: 'no' },
      { emoji: '🧀', name: 'Peynir', side: 'yes' },
      { emoji: '🚗', name: 'Oyuncak Araba', side: 'no' },
      { emoji: '🥕', name: 'Havuç', side: 'yes' },
      { emoji: '🧸', name: 'Oyuncak Ayı', side: 'no' },
    ],
  },
  {
    id: 'temp',
    title: 'Sıcak mı / Soğuk mu?',
    icon: '🔥',
    defaultColors: ['red', 'blue'],
    sides: [
      { id: 'hot', icon: '🔥', label: 'Sıcak' },
      { id: 'cold', icon: '❄️', label: 'Soğuk' },
    ],
    items: [
      { emoji: '☀️', name: 'Güneş', side: 'hot' },
      { emoji: '⛄', name: 'Kardan Adam', side: 'cold' },
      { emoji: '🔥', name: 'Ateş', side: 'hot' },
      { emoji: '🧊', name: 'Buz Küpü', side: 'cold' },
      { emoji: '☕', name: 'Sıcak Çay', side: 'hot' },
      { emoji: '🍦', name: 'Dondurma', side: 'cold' },
      { emoji: '🌋', name: 'Yanardağ', side: 'hot' },
      { emoji: '❄️', name: 'Kar Tanesi', side: 'cold' },
    ],
  },
  {
    id: 'daynight',
    title: 'Gündüz mü / Gece mi?',
    icon: '☀️',
    defaultColors: ['yellow', 'blue'],
    sides: [
      { id: 'day', icon: '☀️', label: 'Gündüz' },
      { id: 'night', icon: '🌙', label: 'Gece' },
    ],
    items: [
      { emoji: '☀️', name: 'Parlak Güneş', side: 'day' },
      { emoji: '🌙', name: 'Ay Dede', side: 'night' },
      { emoji: '🌈', name: 'Gökkuşağı', side: 'day' },
      { emoji: '⭐', name: 'Yıldızlar', side: 'night' },
      { emoji: '🌻', name: 'Günebakan', side: 'day' },
      { emoji: '🦉', name: 'Gece Baykuşu', side: 'night' },
      { emoji: '🏖️', name: 'Güneşli Plaj', side: 'day' },
      { emoji: '🛌', name: 'Uyku Zamanı', side: 'night' },
    ],
  },
];

export function createRandomLineup(count = 4) {
  const ids = STRAW_COLORS.map((c) => c.id);
  const result = [];
  for (let i = 0; i < count; i++) {
    // 3'lü veya 4'lü sırayı daha çeşitlendirmek için arka arkaya 3 aynı renk olmasın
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

export function pickNextRaiseItem(topic, prevEmoji = null) {
  const pool = topic.items.filter((it) => it.emoji !== prevEmoji);
  const src = pool.length > 0 ? pool : topic.items;
  return src[Math.floor(Math.random() * src.length)];
}
