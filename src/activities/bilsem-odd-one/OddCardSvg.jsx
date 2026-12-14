import React from 'react';

function renderDots(count) {
  const layouts = {
    1: [[60, 60]],
    2: [[46, 60], [74, 60]],
    3: [[60, 46], [46, 72], [74, 72]],
    4: [[46, 48], [74, 48], [46, 72], [74, 72]],
  };
  return (layouts[count] || []).map(([cx, cy], i) => (
    <circle key={i} cx={cx} cy={cy} r="7" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2.5" />
  ));
}

export function OddCardSvg({ card }) {
  if (card.kind === 'grid') {
    const activeSet = new Set(card.cells.map(([r, c]) => `${r}-${c}`));
    return (
      <svg viewBox="0 0 120 120" className="w-28 h-28 sm:w-32 sm:h-32">
        {[0, 1, 2].map((r) =>
          [0, 1, 2].map((c) => {
            const filled = activeSet.has(`${r}-${c}`);
            return (
              <rect
                key={`${r}-${c}`}
                x={12 + c * 34}
                y={12 + r * 34}
                width="28"
                height="28"
                rx="7"
                fill={filled ? card.color.hex : '#F1F5F9'}
                stroke={filled ? card.color.dark : '#CBD5E1'}
                strokeWidth="3"
              />
            );
          })
        )}
      </svg>
    );
  }

  const fill = card.hollow ? '#FFFFFF' : card.color.hex;
  const stroke = card.hollow ? card.color.hex : card.color.dark;
  const sw = card.hollow ? 8 : 5;

  return (
    <svg viewBox="0 0 120 120" className="w-28 h-28 sm:w-32 sm:h-32">
      {card.shape === 'circle' && <circle cx="60" cy="60" r="42" fill={fill} stroke={stroke} strokeWidth={sw} />}
      {card.shape === 'square' && <rect x="20" y="20" width="80" height="80" rx="14" fill={fill} stroke={stroke} strokeWidth={sw} />}
      {card.shape === 'triangle' && (
        <polygon points="60,16 104,98 16,98" fill={fill} stroke={stroke} strokeWidth={sw} strokeLinejoin="round" />
      )}
      {card.shape === 'diamond' && (
        <polygon points="60,14 106,60 60,106 14,60" fill={fill} stroke={stroke} strokeWidth={sw} strokeLinejoin="round" />
      )}
      {card.shape === 'star' && (
        <polygon
          points="60,14 73,44 106,48 81,70 88,103 60,86 32,103 39,70 14,48 47,44"
          fill={fill}
          stroke={stroke}
          strokeWidth={sw}
          strokeLinejoin="round"
        />
      )}
      {card.dots > 0 && renderDots(card.dots)}
    </svg>
  );
}
