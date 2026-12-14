/**
 * @file src/activities/bilsem-odd-one/config.js
 * @description BİLSEM Farklı Olanı Bul (1.-2. Sınıf) için şekil, desen ve döndürme-ayna farkı soru üreticisi.
 */

const COLORS = [
  { id: 'red', hex: '#EF4444', dark: '#B91C1C' },
  { id: 'blue', hex: '#3B82F6', dark: '#1D4ED8' },
  { id: 'green', hex: '#22C55E', dark: '#15803D' },
  { id: 'amber', hex: '#F59E0B', dark: '#B45309' },
  { id: 'purple', hex: '#8B5CF6', dark: '#6D28D9' },
];

const SHAPES = ['circle', 'square', 'triangle', 'diamond', 'star'];

const ASYM_POLYS = [
  // L şekli
  [[0, 0], [1, 0], [2, 0], [2, 1]],
  // T-benzeri asimetrik
  [[0, 0], [0, 1], [1, 1], [2, 1], [2, 2]],
  // Bayrak / P şekli
  [[0, 0], [0, 1], [1, 0], [1, 1], [2, 0]],
  // Çengel şekli
  [[0, 1], [0, 2], [1, 1], [2, 1], [2, 0]],
];

function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function shuffle(arr) {
  return [...arr].sort(() => Math.random() - 0.5);
}

function rotateCells90(cells) {
  return cells.map(([r, c]) => [c, 2 - r]);
}

function rotateCells(cells, times) {
  let out = cells;
  for (let i = 0; i < times; i++) out = rotateCells90(out);
  return out;
}

function mirrorCells(cells) {
  return cells.map(([r, c]) => [r, 2 - c]);
}

/**
 * 1. Sınıf (Kolay): Şekil, renk, iç dolgu, nokta sayısı veya boyut farkı
 */
function createEasyOddQuestion() {
  const ruleIdx = Math.floor(Math.random() * 4);
  const cols = shuffle(COLORS);
  const shapes = shuffle(SHAPES);
  const oddIndex = Math.floor(Math.random() * 4);

  if (ruleIdx === 0) {
    // 3 aynı şekil + 1 farklı şekil (aynı renk)
    const c = cols[0];
    const cards = [0, 1, 2, 3].map((i) => ({
      index: i,
      kind: 'shape',
      shape: i === oddIndex ? shapes[1] : shapes[0],
      color: c,
      dots: 0,
      hollow: false,
      isOdd: i === oddIndex,
    }));
    return {
      title: 'Hangi Şekil Diğerlerinden Farklı?',
      ruleExplain: '3 kart aynı geometrik şekilden oluşuyor, 1 tanesi farklı şekil!',
      cards,
    };
  }

  if (ruleIdx === 1) {
    // 3 içi dolu + 1 içi boş (veya tam tersi)
    const c = cols[0];
    const sh = shapes[0];
    const oddHollow = Math.random() < 0.5;
    const cards = [0, 1, 2, 3].map((i) => ({
      index: i,
      kind: 'shape',
      shape: sh,
      color: c,
      dots: 0,
      hollow: i === oddIndex ? oddHollow : !oddHollow,
      isOdd: i === oddIndex,
    }));
    return {
      title: 'İç Dolgusu Farklı Olanı Bul!',
      ruleExplain: oddHollow
        ? 'Diğer 3 şeklin içi dolu, farklı olanın içi boş!'
        : 'Diğer 3 şeklin içi boş, farklı olanın içi dolu!',
      cards,
    };
  }

  if (ruleIdx === 2) {
    // Nokta sayısı farkı (ör. 3 tanesinde 2 nokta, 1 tanesinde 3 nokta)
    const c = cols[0];
    const sh = shapes[0];
    const baseDots = 1 + Math.floor(Math.random() * 3);
    const oddDots = baseDots === 3 ? 1 : baseDots + 1;
    const cards = [0, 1, 2, 3].map((i) => ({
      index: i,
      kind: 'shape',
      shape: sh,
      color: c,
      dots: i === oddIndex ? oddDots : baseDots,
      hollow: false,
      isOdd: i === oddIndex,
    }));
    return {
      title: 'İçindeki Nokta Sayısı Farklı Olanı Bul!',
      ruleExplain: `Diğer 3 şekilde ${baseDots} nokta var, farklı olanda ${oddDots} nokta var!`,
      cards,
    };
  }

  // 3 aynı renk (farklı şekiller) + 1 farklı renk
  const cards = [0, 1, 2, 3].map((i) => ({
    index: i,
    kind: 'shape',
    shape: shapes[i],
    color: i === oddIndex ? cols[1] : cols[0],
    dots: 0,
    hollow: false,
    isOdd: i === oddIndex,
  }));
  return {
    title: 'Rengi Diğerlerinden Farklı Olanı Bul!',
    ruleExplain: 'Şekiller farklı olsa da 3 tanesi aynı renkte, 1 tanesinin rengi farklı!',
    cards,
  };
}

/**
 * 2.-3. Sınıf (Usta): 3 şekil birbirinin 90°/180°/270° dönmüş hali, 1'i ayna tersi!
 */
function createMasterOddQuestion() {
  const basePoly = pick(ASYM_POLYS);
  const color = pick(COLORS);
  const oddIndex = Math.floor(Math.random() * 4);
  const rots = shuffle([0, 1, 2, 3]);

  const cards = [0, 1, 2, 3].map((i) => {
    const isOdd = i === oddIndex;
    const raw = isOdd ? mirrorCells(basePoly) : basePoly;
    const cells = rotateCells(raw, rots[i]);
    return {
      index: i,
      kind: 'grid',
      cells,
      color,
      isOdd,
    };
  });

  return {
    title: 'Döndürüldüğünde Diğerleriyle Eşleşmeyen Şekli Bul!',
    ruleExplain: 'Diğer 3 blok aynı şeklin döndürülmüş halidir; farklı olan ise ayna tersidir!',
    cards,
  };
}

export function createOddOneQuestion(difficulty = 'easy') {
  return difficulty === 'master' ? createMasterOddQuestion() : createEasyOddQuestion();
}
