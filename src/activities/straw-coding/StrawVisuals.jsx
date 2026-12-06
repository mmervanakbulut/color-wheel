import React from 'react';
import { COLOR_BY_ID } from './config';

/**
 * Seçili materyal görünümüne göre dikey gerçekçi çizgili Pipet (SVG)
 * veya her türlü renkli materyale (kağıt, kapak, ponpon) uyan sade Renk Kartı çizer.
 */
export function MaterialToken({ colorId, visualStyle = 'straw', size = 'lg', showLabel = true }) {
  const color = COLOR_BY_ID[colorId] || COLOR_BY_ID.red;
  const isSmall = size === 'sm';

  if (visualStyle === 'color') {
    return (
      <div className="flex flex-col items-center gap-1.5">
        <div
          className={`${
            isSmall ? 'w-14 h-14' : 'w-20 h-20 sm:w-24 sm:h-24'
          } rounded-3xl border-4 shadow-md flex items-center justify-center transition-all`}
          style={{
            backgroundColor: color.hex,
            borderColor: color.dark,
          }}
        >
          <div
            className={`${isSmall ? 'w-7 h-7' : 'w-10 h-10'} rounded-full opacity-40`}
            style={{ backgroundColor: '#FFFFFF' }}
          />
        </div>
        {showLabel && (
          <span className="text-xs sm:text-sm font-black text-slate-700">{color.name}</span>
        )}
      </div>
    );
  }

  // Varsayılan: Dikey gerçekçi kıvrımlı & çizgili Pipet SVG
  return (
    <div className="flex flex-col items-center gap-1.5">
      <svg
        viewBox="0 0 80 150"
        className={`${
          isSmall ? 'w-12 h-20' : 'w-16 h-32 sm:w-20 sm:h-40'
        } drop-shadow-md transition-all`}
        aria-label={`${color.name} Pipet`}
      >
        {/* Üst eğik ağızlık */}
        <path
          d="M42 28 L64 12 L71 21 L50 38 Z"
          fill={color.hex}
          stroke={color.dark}
          strokeWidth="3.5"
          strokeLinejoin="round"
        />
        {/* Kıvrım körük çizgileri */}
        <rect x="33" y="30" width="18" height="14" rx="4" fill={color.stripe} stroke={color.dark} strokeWidth="3" />
        <line x1="34" y1="35" x2="50" y2="35" stroke={color.dark} strokeWidth="2" />
        <line x1="34" y1="40" x2="50" y2="40" stroke={color.dark} strokeWidth="2" />

        {/* Ana gövde */}
        <rect
          x="32"
          y="42"
          width="20"
          height="100"
          rx="6"
          fill={color.hex}
          stroke={color.dark}
          strokeWidth="3.5"
        />
        {/* Parlak şerit & çizgiler */}
        <rect x="37" y="46" width="5" height="92" rx="2.5" fill={color.stripe} opacity="0.85" />
        <path d="M33 65 L51 57 M33 88 L51 80 M33 111 L51 103 M33 132 L51 124" stroke="#FFFFFF" strokeWidth="3" opacity="0.55" />
      </svg>
      {showLabel && (
        <span className="text-xs sm:text-sm font-black text-slate-700">{color.name}</span>
      )}
    </div>
  );
}

/**
 * Anasınıfı çocuklarının soldan sağa yönü masada net kurabilmesi için Sol El / Sağ El işareti.
 */
export function HandGuide({ side = 'left' }) {
  const isLeft = side === 'left';

  return (
    <div
      className={`flex flex-col items-center justify-center gap-1.5 px-3 py-3 sm:px-4 sm:py-4 rounded-3xl border-3 shrink-0 shadow-xs ${
        isLeft
          ? 'bg-orange-50 border-orange-300 text-orange-900'
          : 'bg-emerald-50 border-emerald-300 text-emerald-900'
      }`}
    >
      <span
        className="text-4xl sm:text-5xl leading-none select-none"
        style={{ transform: isLeft ? 'none' : 'scaleX(-1)', display: 'inline-block' }}
        aria-hidden="true"
      >
        ✋
      </span>
      <span className="text-xs sm:text-sm font-black tracking-wide">
        {isLeft ? 'SOL EL' : 'SAĞ EL'}
      </span>
      <span className="text-[11px] font-extrabold opacity-75">
        {isLeft ? 'Başla ➡️' : '🏁 Bitiş'}
      </span>
    </div>
  );
}
