import React from 'react';
import { COLOR_BY_ID } from './topics';

/**
 * Kalem (pencil) SVG görseli
 */
export function PencilSvg() {
  return (
    <svg viewBox="0 0 80 110" className="w-14 h-20 drop-shadow-md shrink-0" aria-label="Kalem">
      {/* Silgili üst kısım */}
      <rect x="28" y="8" width="24" height="14" rx="5" fill="#F472B6" stroke="#9D174D" strokeWidth="3" />
      <rect x="28" y="20" width="24" height="8" fill="#CBD5E1" stroke="#475569" strokeWidth="2.5" />
      {/* Sarı gövde */}
      <rect x="28" y="28" width="24" height="52" fill="#FACC15" stroke="#A16207" strokeWidth="3" />
      <line x1="36" y1="28" x2="36" y2="80" stroke="#CA8A04" strokeWidth="2.5" />
      <line x1="44" y1="28" x2="44" y2="80" stroke="#CA8A04" strokeWidth="2.5" />
      {/* Ahşap uç */}
      <polygon points="28,80 52,80 40,104" fill="#FDE68A" stroke="#92400E" strokeWidth="3" strokeLinejoin="round" />
      {/* Kurşun uç */}
      <polygon points="36,96 44,96 40,104" fill="#1E293B" />
    </svg>
  );
}

/**
 * Klasik okul silgisi (eraser) SVG görseli (pembe-mavi çift renkli, çocukların hemen tanıdığı silgi)
 */
export function EraserSvg() {
  return (
    <svg viewBox="0 0 90 110" className="w-14 h-20 drop-shadow-md shrink-0" aria-label="Silgi">
      <g transform="rotate(-14 45 55)">
        {/* Üst pembe bölüm */}
        <path
          d="M20 26 Q20 14 32 14 L58 14 Q70 14 70 26 L70 58 L20 58 Z"
          fill="#FB7185"
          stroke="#9F1239"
          strokeWidth="3.5"
          strokeLinejoin="round"
        />
        {/* Alt mavi bölüm */}
        <path
          d="M20 58 L70 58 L70 84 Q70 96 58 96 L32 96 Q20 96 20 84 Z"
          fill="#38BDF8"
          stroke="#0369A1"
          strokeWidth="3.5"
          strokeLinejoin="round"
        />
        {/* Orta karton şerit */}
        <rect x="19" y="50" width="52" height="16" rx="2" fill="#FFFFFF" stroke="#334155" strokeWidth="3" />
        {/* Parlaklık çizgisi */}
        <line x1="29" y1="24" x2="29" y2="43" stroke="#FFE4E6" strokeWidth="4" strokeLinecap="round" />
      </g>
    </svg>
  );
}

/**
 * Pipet veya sade Renk Kartı görseli
 */
export function StrawOrColorBadge({ colorId, mode = 'straw' }) {
  const color = COLOR_BY_ID[colorId] || COLOR_BY_ID.blue;

  if (mode === 'color') {
    return (
      <div
        className="w-14 h-14 rounded-2xl border-4 shadow-md flex items-center justify-center shrink-0"
        style={{ backgroundColor: color.hex, borderColor: color.dark }}
      >
        <div className="w-6 h-6 rounded-full bg-white/40" />
      </div>
    );
  }

  return (
    <svg viewBox="0 0 80 150" className="w-12 h-20 drop-shadow-md shrink-0" aria-label={`${color.name} Pipet`}>
      <path d="M42 28 L64 12 L71 21 L50 38 Z" fill={color.hex} stroke={color.dark} strokeWidth="3.5" strokeLinejoin="round" />
      <rect x="33" y="30" width="18" height="14" rx="4" fill={color.stripe} stroke={color.dark} strokeWidth="3" />
      <rect x="32" y="42" width="20" height="100" rx="6" fill={color.hex} stroke={color.dark} strokeWidth="3.5" />
      <rect x="37" y="46" width="5" height="92" rx="2.5" fill={color.stripe} opacity="0.85" />
      <path d="M33 65 L51 57 M33 90 L51 82 M33 115 L51 107" stroke="#FFFFFF" strokeWidth="3" opacity="0.55" />
    </svg>
  );
}
