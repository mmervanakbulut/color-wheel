import React from 'react';

/**
 * İzometrik 3D Küp yapısını arkadan öne (painter's algorithm) çizen saf SVG bileşeni.
 */
export function IsoBlocksSvg({ heights, colorGrid, size }) {
  const dx = size === 3 ? 28 : 36;
  const dy = size === 3 ? 16 : 20;
  const dz = size === 3 ? 28 : 35;
  const originX = 160;
  const originY = size === 3 ? 105 : 115;

  const cubes = [];
  // Arkadan öne (r + c artan) ve aşağıdan yukarıya (z artan) çizim sırası
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      const h = heights[r][c];
      const col = colorGrid[r][c];
      if (!h || !col) continue;

      for (let z = 0; z < h; z++) {
        const cx = originX + (c - r) * dx;
        const cy = originY + (c + r) * dy - z * dz;
        cubes.push({ key: `${r}-${c}-${z}`, cx, cy, col });
      }
    }
  }

  return (
    <svg viewBox="0 0 320 245" className="w-64 h-48 sm:w-80 sm:h-60 drop-shadow-md">
      {/* Zemin taban ızgarası */}
      {Array.from({ length: size }, (_, r) =>
        Array.from({ length: size }, (_, c) => {
          const cx = originX + (c - r) * dx;
          const cy = originY + (c + r) * dy + dz;
          const pts = `${cx},${cy - dy} ${cx + dx},${cy} ${cx},${cy + dy} ${cx - dx},${cy}`;
          return <polygon key={`base-${r}-${c}`} points={pts} fill="#F1F5F9" stroke="#CBD5E1" strokeWidth="2" />;
        })
      )}

      {/* 3D Küpler */}
      {cubes.map(({ key, cx, cy, col }) => {
        const topPts = `${cx},${cy - dy} ${cx + dx},${cy} ${cx},${cy + dy} ${cx - dx},${cy}`;
        const leftPts = `${cx - dx},${cy} ${cx},${cy + dy} ${cx},${cy + dy + dz} ${cx - dx},${cy + dz}`;
        const rightPts = `${cx + dx},${cy} ${cx},${cy + dy} ${cx},${cy + dy + dz} ${cx + dx},${cy + dz}`;

        return (
          <g key={key}>
            <polygon points={leftPts} fill={col.left} stroke="#0F172A" strokeWidth="2" strokeLinejoin="round" />
            <polygon points={rightPts} fill={col.right} stroke="#0F172A" strokeWidth="2" strokeLinejoin="round" />
            <polygon points={topPts} fill={col.top} stroke="#0F172A" strokeWidth="2" strokeLinejoin="round" />
          </g>
        );
      })}
    </svg>
  );
}

export function TopViewGridSvg({ colorGrid, size }) {
  const cell = size === 3 ? 28 : 42;
  const gap = 5;
  const offset = size === 3 ? 13 : 16;

  return (
    <svg viewBox="0 0 120 120" className="w-20 h-20 sm:w-24 sm:h-24">
      {colorGrid.map((row, r) =>
        row.map((col, c) => (
          <rect
            key={`${r}-${c}`}
            x={offset + c * (cell + gap)}
            y={offset + r * (cell + gap)}
            width={cell}
            height={cell}
            rx="6"
            fill={col ? col.top : '#F1F5F9'}
            stroke={col ? col.right : '#CBD5E1'}
            strokeWidth="3"
          />
        ))
      )}
    </svg>
  );
}
