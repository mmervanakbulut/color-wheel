import React from 'react';

function renderDots(count) {
  const pos = {
    1: [[50, 50]],
    2: [[39, 50], [61, 50]],
    3: [[50, 39], [39, 60], [61, 60]],
  };
  return (pos[count] || []).map(([cx, cy], i) => (
    <circle key={i} cx={cx} cy={cy} r="5.5" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />
  ));
}

export function MatrixCellSvg({ cell, sizeClass = 'w-16 h-16 sm:w-20 sm:h-20' }) {
  const fill = cell.hollow ? '#FFFFFF' : cell.color.hex;
  const stroke = cell.hollow ? cell.color.hex : cell.color.dark;
  const sw = cell.hollow ? 7 : 4.5;
  const scale = cell.size === 'sm' ? 0.72 : 1;

  return (
    <svg viewBox="0 0 100 100" className={sizeClass}>
      <g transform={`translate(50 50) scale(${scale}) rotate(${cell.rot || 0}) translate(-50 -50)`}>
        {cell.shape === 'circle' && <circle cx="50" cy="50" r="36" fill={fill} stroke={stroke} strokeWidth={sw} />}
        {cell.shape === 'square' && <rect x="16" y="16" width="68" height="68" rx="12" fill={fill} stroke={stroke} strokeWidth={sw} />}
        {cell.shape === 'triangle' && (
          <polygon points="50,14 88,84 12,84" fill={fill} stroke={stroke} strokeWidth={sw} strokeLinejoin="round" />
        )}
        {cell.shape === 'diamond' && (
          <polygon points="50,12 88,50 50,88 12,50" fill={fill} stroke={stroke} strokeWidth={sw} strokeLinejoin="round" />
        )}
        {cell.shape === 'arrow' && (
          <path
            d="M14 38 L54 38 L54 20 L88 50 L54 80 L54 62 L14 62 Z"
            fill={fill}
            stroke={stroke}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
        )}
      </g>
      {cell.dots > 0 && renderDots(cell.dots)}
    </svg>
  );
}
