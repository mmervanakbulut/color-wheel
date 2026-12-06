import React from 'react';
import { STRAW_COLORS } from './config';
import { MaterialToken, HandGuide } from './StrawVisuals';

export default function StrawPatternStage({
  puzzle,
  filledMap,
  activeBlankIdx,
  wrongColorId,
  visualStyle,
  onSelectColor,
}) {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center gap-5">
      <div className="px-5 py-2 rounded-2xl bg-purple-50 border-2 border-purple-200 text-purple-900 font-black text-lg md:text-2xl text-center">
        🔁 Örüntüyü Masanda Kur ve Sıradaki Rengi Bul! ({puzzle.ruleName})
      </div>

      {/* Sol El -> Örüntü Şeridi -> Sağ El */}
      <div className="w-full max-w-5xl straw-desk-mat p-4 sm:p-5 flex flex-col md:flex-row items-center justify-between gap-4">
        <HandGuide side="left" />

        <div className="flex-1 flex flex-wrap items-center justify-center gap-2.5 sm:gap-4">
          {puzzle.items.map((slot) => {
            const filledColor = filledMap[slot.index];
            const showColor = !slot.isHidden ? slot.expected : filledColor;
            const isCurrentTarget = slot.isHidden && !filledColor && slot.index === activeBlankIdx;

            return (
              <div
                key={slot.index}
                className={`min-w-[82px] sm:min-w-[98px] min-h-[150px] sm:min-h-[185px] rounded-3xl border-3 p-2 flex flex-col items-center justify-between transition-all ${
                  showColor
                    ? slot.isHidden
                      ? 'bg-emerald-50 border-emerald-500 shadow-md straw-token-pop'
                      : 'bg-white border-slate-300 shadow-sm'
                    : isCurrentTarget
                    ? 'bg-amber-50 border-amber-400 border-dashed scale-105 animate-pulse shadow-md'
                    : 'bg-white/60 border-slate-200 border-dashed'
                }`}
              >
                <span className="text-xs font-black text-slate-400">{slot.index + 1}.</span>
                <div className="flex-1 flex items-center justify-center">
                  {showColor ? (
                    <MaterialToken colorId={showColor} visualStyle={visualStyle} size="lg" />
                  ) : (
                    <span className="text-4xl sm:text-5xl font-black text-amber-500">❓</span>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        <HandGuide side="right" />
      </div>

      {/* 4 Renk Seçenek Butonu */}
      <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-5">
        {STRAW_COLORS.map((color) => {
          const isWrong = wrongColorId === color.id;
          return (
            <button
              key={color.id}
              type="button"
              onClick={() => onSelectColor(color.id)}
              className={`px-4 py-3 rounded-3xl border-3 bg-white shadow-md hover:-translate-y-1 transition-all cursor-pointer flex flex-col items-center gap-1 ${
                isWrong ? 'straw-shake !border-rose-500 !bg-rose-50' : 'border-slate-300 hover:border-sky-400'
              }`}
            >
              <MaterialToken colorId={color.id} visualStyle={visualStyle} size="sm" />
            </button>
          );
        })}
      </div>
    </div>
  );
}
