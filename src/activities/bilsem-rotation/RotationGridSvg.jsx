import React from 'react';

export function RotationGridSvg({ grid, palette, sizeClass = 'w-24 h-24 sm:w-28 sm:h-28', transformStyle }) {
  return (
    <svg
      viewBox="0 0 120 120"
      className={`${sizeClass} transition-transform duration-700 ease-in-out`}
      style={transformStyle ? { transform: transformStyle } : undefined}
    >
      {grid.map((row, r) =>
        row.map((val, c) => {
          const fill = val === 2 ? palette.b : val === 1 ? palette.a : '#F1F5F9';
          const stroke = val === 2 ? palette.bDark : val === 1 ? palette.aDark : '#CBD5E1';
          return (
            <g key={`${r}-${c}`}>
              <rect
                x={10 + c * 35}
                y={10 + r * 35}
                width="30"
                height="30"
                rx="7"
                fill={fill}
                stroke={stroke}
                strokeWidth="3"
              />
              {val === 2 && (
                <circle cx={25 + c * 35} cy={25 + r * 35} r="5.5" fill="#FFFFFF" opacity="0.9" />
              )}
            </g>
          );
        })
      )}
    </svg>
  );
}
