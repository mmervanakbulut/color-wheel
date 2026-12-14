import React from 'react';

function renderDots(count) {
  const layouts = {
    1: [[50, 50]],
    2: [[38, 50], [62, 50]],
    3: [[50, 38], [38, 60], [62, 60]],
    4: [[38, 40], [62, 40], [38, 62], [62, 62]],
    5: [[36, 38], [64, 38], [50, 50], [36, 64], [64, 64]],
  };
  return (layouts[count] || []).map(([cx, cy], i) => (
    <circle key={i} cx={cx} cy={cy} r="4.8" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />
  ));
}

export function ComplexTileSvg({ tile, sizeClass = 'w-20 h-20 sm:w-24 sm:h-24' }) {
  if (tile.kind === 'orbit') {
    const posMap = [
      { x: 28, y: 28 }, // 0: sol-üst
      { x: 72, y: 28 }, // 1: sağ-üst
      { x: 28, y: 72 }, // 2: sol-alt
      { x: 72, y: 72 }, // 3: sağ-alt
    ];
    const p = posMap[tile.corner] || posMap[0];

    return (
      <svg viewBox="0 0 100 100" className={sizeClass}>
        <rect x="8" y="8" width="84" height="84" rx="14" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="3.5" />
        <line x1="50" y1="8" x2="50" y2="92" stroke="#CBD5E1" strokeWidth="2.5" strokeDasharray="4 4" />
        <line x1="8" y1="50" x2="92" y2="50" stroke="#CBD5E1" strokeWidth="2.5" strokeDasharray="4 4" />
        {tile.shape === 'circle' ? (
          <circle cx={p.x} cy={p.y} r="14" fill={tile.color.hex} stroke={tile.color.dark} strokeWidth="3.5" />
        ) : (
          <rect x={p.x - 13} y={p.y - 13} width="26" height="26" rx="5" fill={tile.color.hex} stroke={tile.color.dark} strokeWidth="3.5" />
        )}
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 100 100" className={sizeClass}>
      <g transform={`rotate(${tile.rot || 0} 50 50)`}>
        {tile.shape === 'arrow' && (
          <path
            d="M14 36 L54 36 L54 18 L88 50 L54 82 L54 64 L14 64 Z"
            fill={tile.color.hex}
            stroke={tile.color.dark}
            strokeWidth="4"
            strokeLinejoin="round"
          />
        )}
        {tile.shape === 'circle' && <circle cx="50" cy="50" r="38" fill={tile.color.hex} stroke={tile.color.dark} strokeWidth="4.5" />}
        {tile.shape === 'square' && <rect x="14" y="14" width="72" height="72" rx="12" fill={tile.color.hex} stroke={tile.color.dark} strokeWidth="4.5" />}
        {tile.shape === 'triangle' && (
          <polygon points="50,12 88,86 12,86" fill={tile.color.hex} stroke={tile.color.dark} strokeWidth="4.5" strokeLinejoin="round" />
        )}
        {tile.shape === 'diamond' && (
          <polygon points="50,10 90,50 50,90 10,50" fill={tile.color.hex} stroke={tile.color.dark} strokeWidth="4.5" strokeLinejoin="round" />
        )}
      </g>
      {tile.dots > 0 && renderDots(tile.dots)}
    </svg>
  );
}
