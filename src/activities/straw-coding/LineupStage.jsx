import React from 'react';
import { STRAW_COLORS } from './config';
import { MaterialToken, HandGuide } from './StrawVisuals';

function MiniColorWheel({ angle, isSpinning, onSpin }) {
  return (
    <div
      className="wheel-wrapper cursor-pointer shrink-0"
      onClick={() => !isSpinning && onSpin()}
      title="Sıradaki rengi belirlemek için çarkı çevir!"
    >
      <div className="wheel-pointer" style={{ borderLeftWidth: 12, borderRightWidth: 12, borderTopWidth: 22 }} />
      <svg viewBox="0 0 200 200" className="w-40 h-40 sm:w-48 sm:h-48 drop-shadow-lg block">
        {/* Yalnızca iç dilim grubunu döndürerek SVG dış kutusunun genişleyip daralmasını önler */}
        <g transform={`rotate(${angle} 100 100)`}>
          <path d="M100 100 L100 8 A92 92 0 0 1 192 100 Z" fill={STRAW_COLORS[0].hex} stroke="#FFFFFF" strokeWidth="4" />
          <path d="M100 100 L192 100 A92 92 0 0 1 100 192 Z" fill={STRAW_COLORS[1].hex} stroke="#FFFFFF" strokeWidth="4" />
          <path d="M100 100 L100 192 A92 92 0 0 1 8 100 Z" fill={STRAW_COLORS[2].hex} stroke="#FFFFFF" strokeWidth="4" />
          <path d="M100 100 L8 100 A92 92 0 0 1 100 8 Z" fill={STRAW_COLORS[3].hex} stroke="#FFFFFF" strokeWidth="4" />
        </g>
        <circle cx="100" cy="100" r="92" fill="none" stroke="#1E293B" strokeWidth="6" />
        <circle cx="100" cy="100" r="22" fill="#FFFFFF" stroke="#1E293B" strokeWidth="4" />
        <text x="100" y="106" textAnchor="middle" fontSize="18">🎡</text>
      </svg>
    </div>
  );
}

export default function LineupStage({
  lineup,
  revealedCount,
  lineupCount,
  lineupStepMode,
  visualStyle,
  wheelAngle,
  isSpinning,
  onSpinWheel,
}) {
  const isComplete = revealedCount >= lineupCount;

  return (
    <div className="w-full h-full flex flex-col items-center justify-center gap-5">
      <div className="px-5 py-2 rounded-2xl bg-sky-50 border-2 border-sky-200 text-sky-900 font-black text-lg md:text-2xl text-center">
        ✋ Sol Elinden Sağ Eline Doğru Masana Diz!
      </div>

      {/* Masa Sıralama Alanı: Sol El -> Pipet/Renk Yuvaları -> Sağ El */}
      <div className="w-full max-w-5xl straw-desk-mat p-4 sm:p-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <HandGuide side="left" />

        <div className="flex-1 flex flex-wrap items-center justify-center gap-3 sm:gap-5">
          {Array.from({ length: lineupCount }, (_, idx) => {
            const colorId = lineup[idx];
            const isShown = idx < revealedCount && Boolean(colorId);
            const isNextSlot = lineupStepMode && idx === revealedCount;

            return (
              <div
                key={idx}
                className={`min-w-[88px] sm:min-w-[106px] min-h-[155px] sm:min-h-[195px] rounded-3xl border-3 p-2.5 flex flex-col items-center justify-between transition-all ${
                  isShown
                    ? 'bg-white border-slate-300 shadow-md straw-token-pop'
                    : isNextSlot
                    ? 'bg-amber-50 border-amber-400 border-dashed scale-105 animate-pulse'
                    : 'bg-white/60 border-slate-200 border-dashed'
                }`}
              >
                <span
                  className={`px-2.5 py-0.5 rounded-full text-xs font-black ${
                    isShown
                      ? 'bg-sky-600 text-white'
                      : isNextSlot
                      ? 'bg-amber-500 text-white'
                      : 'bg-slate-200 text-slate-500'
                  }`}
                >
                  {idx + 1}.
                </span>

                <div className="flex-1 flex items-center justify-center">
                  {isShown ? (
                    <MaterialToken colorId={colorId} visualStyle={visualStyle} size="lg" />
                  ) : (
                    <span className="text-4xl font-black text-slate-300">
                      {isNextSlot ? '❓' : '•'}
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        <HandGuide side="right" />
      </div>

      {/* Çarklı Modda Ortada Çark */}
      {lineupStepMode && (
        <div className="flex items-center justify-center gap-5">
          <MiniColorWheel angle={wheelAngle} isSpinning={isSpinning} onSpin={onSpinWheel} />
          <div className="w-64 sm:w-72 shrink-0 text-left flex flex-col gap-1">
            <span className="font-black text-slate-800 text-lg">
              {isComplete
                ? '✅ Tüm sıra tamamlandı!'
                : isSpinning
                ? '⏳ Çark dönüyor...'
                : `👆 ${revealedCount + 1}. sıradaki renk için çarkı çevir!`}
            </span>
            <span className="text-sm font-bold text-slate-500">
              Her çıkan rengi soldan sağa doğru masana ekle.
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
