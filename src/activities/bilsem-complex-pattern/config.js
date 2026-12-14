/**
 * @file src/activities/bilsem-complex-pattern/config.js
 * @description BİLSEM 3. Sınıf Karmaşık (Çok Kurallı) Örüntü soru üreticisi.
 * Aynı anda 2 veya 3 özelliğin (dönme + renk, köşe hareketi + renk, şekil + nokta sayısı + renk) değiştiği diziler.
 */

const COLORS = [
  { id: 'red', name: 'Kırmızı', hex: '#EF4444', dark: '#B91C1C' },
  { id: 'blue', name: 'Mavi', hex: '#3B82F6', dark: '#1D4ED8' },
  { id: 'green', name: 'Yeşil', hex: '#22C55E', dark: '#15803D' },
  { id: 'amber', name: 'Sarı', hex: '#F59E0B', dark: '#B45309' },
  { id: 'purple', name: 'Mor', hex: '#8B5CF6', dark: '#6D28D9' },
];

const SHAPES = ['circle', 'square', 'triangle', 'diamond'];

function shuffle(arr) {
  return [...arr].sort(() => Math.random() - 0.5);
}

function tileKey(t) {
  return `${t.kind}-${t.shape}-${t.color.id}-${t.rot}-${t.dots}-${t.corner}`;
}

function buildOptions(answer, pool) {
  const seen = new Set([tileKey(answer)]);
  const distractors = [];
  for (const cand of pool) {
    const k = tileKey(cand);
    if (!seen.has(k)) {
      seen.add(k);
      distractors.push(cand);
    }
    if (distractors.length === 3) break;
  }
  return shuffle([
    { ...answer, isCorrect: true },
    ...distractors.map((d) => ({ ...d, isCorrect: false })),
  ]);
}

export function createComplexPatternQuestion() {
  const cols = shuffle(COLORS);
  const sh = shuffle(SHAPES);
  const variant = Math.floor(Math.random() * 3);

  if (variant === 0) {
    // Kural 1: Ok her adımda 90° saat yönünde dönerken + renk ABAB değişiyor
    const startRot = [0, 90, 180, 270][Math.floor(Math.random() * 4)];
    const seq = [0, 1, 2, 3, 4].map((i) => ({
      kind: 'arrow',
      shape: 'arrow',
      color: cols[i % 2],
      rot: (startRot + i * 90) % 360,
      dots: (i % 3) + 1,
      corner: 0,
    }));
    const answer = seq[4];
    const pool = [
      { ...answer, color: cols[1] },
      { ...answer, rot: (answer.rot + 90) % 360 },
      { ...answer, rot: (answer.rot + 180) % 360 },
      { ...answer, dots: 3 },
      { ...answer, color: cols[2] },
    ];
    return {
      sequence: seq.slice(0, 4),
      answer,
      options: buildOptions(answer, pool),
      ruleHint: `3 Kural Birden: Ok 90° sağa dönüyor, renk ${cols[0].name}–${cols[1].name} sırayla gidiyor, noktalar 1-2-3 tekrarlıyor!`,
    };
  }

  if (variant === 1) {
    // Kural 2: 2x2 karede renkli taş saat yönünde köşeleri gezerken + şekil/renk ABAB değişiyor
    const corners = [0, 1, 3, 2]; // sol-üst -> sağ-üst -> sağ-alt -> sol-alt
    const seq = [0, 1, 2, 3, 4].map((i) => ({
      kind: 'orbit',
      shape: i % 2 === 0 ? 'circle' : 'square',
      color: cols[i % 3],
      rot: 0,
      dots: 0,
      corner: corners[i % 4],
    }));
    const answer = seq[4];
    const pool = [
      { ...answer, corner: corners[1] },
      { ...answer, corner: corners[2] },
      { ...answer, shape: answer.shape === 'circle' ? 'square' : 'circle' },
      { ...answer, color: cols[0] },
      { ...answer, color: cols[2] },
    ];
    return {
      sequence: seq.slice(0, 4),
      answer,
      options: buildOptions(answer, pool),
      ruleHint: '3 Kural Birden: Taş saat yönünde bir sonraki köşeye ilerliyor, Daire–Kare sırası ve 3’lü renk döngüsü var!',
    };
  }

  // Kural 3: Şekil ABAB + Renk ABC + Nokta sayısı 1 -> 2 -> 3 -> 4 -> 5
  const seq = [0, 1, 2, 3, 4].map((i) => ({
    kind: 'shape',
    shape: sh[i % 2],
    color: cols[i % 3],
    rot: 0,
    dots: i + 1,
    corner: 0,
  }));
  const answer = seq[4];
  const pool = [
    { ...answer, dots: 4 },
    { ...answer, shape: sh[1] },
    { ...answer, color: cols[0] },
    { ...answer, color: cols[2] },
    { ...answer, dots: 3, shape: sh[1] },
  ];

  return {
    sequence: seq.slice(0, 4),
    answer,
    options: buildOptions(answer, pool),
    ruleHint: '3 Kural Birden: Nokta sayısı 1-2-3-4-5 artıyor, şekil 2’li (AB), renk ise 3’lü (ABC) tekrar ediyor!',
  };
}
