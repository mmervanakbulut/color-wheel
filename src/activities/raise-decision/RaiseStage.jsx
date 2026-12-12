import React from 'react';
import { RAISE_TOPICS, COLOR_BY_ID } from './topics';
import { PencilSvg, EraserSvg, StrawOrColorBadge } from './RaiseVisuals';

export default function RaiseStage({
  topic,
  materialMode, // 'pencil-eraser' | 'straw' | 'color'
  pencilOnLeft,
  sideColors,
  currentItem,
  questionIndex,
  totalQuestions,
  revealed,
  onSelectTopic,
  onSwapPencilEraser,
  onCycleSideColor,
  onCheckSide,
}) {
  const correctSideIdx = topic.sides.findIndex((s) => s.id === currentItem.side);
  const isPencilMode = materialMode === 'pencil-eraser';

  const getSideDisplay = (idx) => {
    if (isPencilMode) {
      const isPencil = (idx === 0 && pencilOnLeft) || (idx === 1 && !pencilOnLeft);
      return isPencil
        ? {
            name: 'Kalemi',
            badge: <PencilSvg />,
            bg: '#FEF9C3',
            border: '#EAB308',
            dark: '#854D0E',
            bannerBg: '#EAB308',
            bannerText: '#0F172A',
            actionText: '🙋 Kalemi Kaldır!',
            winText: '✏️ Kalemi Kaldıranlar Kazandı!',
          }
        : {
            name: 'Silgiyi',
            badge: <EraserSvg />,
            bg: '#FFE4E6',
            border: '#F43F5E',
            dark: '#9F1239',
            bannerBg: '#F43F5E',
            bannerText: '#FFFFFF',
            actionText: '🙋 Silgiyi Kaldır!',
            winText: '🧼 Silgiyi Kaldıranlar Kazandı!',
          };
    }

    const colorObj = COLOR_BY_ID[sideColors[idx]] || COLOR_BY_ID.blue;
    const itemWord = materialMode === 'straw' ? 'Pipeti' : 'Rengi';
    return {
      name: `${colorObj.name} ${itemWord}`,
      badge: <StrawOrColorBadge colorId={colorObj.id} mode={materialMode} />,
      bg: colorObj.light,
      border: colorObj.hex,
      dark: colorObj.dark,
      bannerBg: colorObj.hex,
      bannerText: colorObj.text,
      actionText: `🙋 ${colorObj.name} ${itemWord} Kaldır!`,
      winText: `${colorObj.name} ${itemWord} Kaldıranlar Kazandı!`,
    };
  };

  const winningDisplay = getSideDisplay(correctSideIdx >= 0 ? correctSideIdx : 0);
  const promptObject = isPencilMode
    ? 'kalemini veya silgisini'
    : materialMode === 'straw'
    ? 'doğru pipeti'
    : 'doğru rengi';

  return (
    <div className="w-full h-full flex flex-col items-center justify-between gap-3">
      {/* 1. Konu Seçim Çubuğu */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        {RAISE_TOPICS.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => onSelectTopic(t.id)}
            className={`px-3.5 py-1.5 rounded-2xl border-2 font-black text-xs sm:text-sm transition-all cursor-pointer ${
              topic.id === t.id
                ? 'bg-indigo-600 border-indigo-700 text-white shadow-sm'
                : 'bg-slate-50 border-slate-300 text-slate-700 hover:bg-slate-100'
            }`}
          >
            {t.icon} {t.title}
          </button>
        ))}
      </div>

      {/* 2. İkili Karar Kural Kartları */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full max-w-4xl">
        {topic.sides.map((side, idx) => {
          const disp = getSideDisplay(idx);
          const isWinner = revealed && side.id === currentItem.side;
          const isDimmed = revealed && side.id !== currentItem.side;

          return (
            <div
              key={side.id}
              onClick={() => onCheckSide(side.id)}
              className={`rounded-3xl border-4 p-4 flex items-center justify-between gap-4 cursor-pointer transition-all shadow-md ${
                isWinner
                  ? 'raise-winner-glow ring-4 ring-emerald-400'
                  : isDimmed
                  ? 'opacity-45 scale-95'
                  : 'hover:-translate-y-0.5'
              }`}
              style={{ backgroundColor: disp.bg, borderColor: disp.border }}
            >
              <div className="flex items-center gap-3.5">
                {disp.badge}
                <div className="flex flex-col">
                  <span className="text-xl sm:text-2xl font-black text-slate-900 flex items-center gap-2">
                    <span>{side.icon}</span>
                    <span>{side.label}</span>
                  </span>
                  <span className="text-sm sm:text-base font-extrabold" style={{ color: disp.dark }}>
                    {disp.actionText}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  if (isPencilMode) onSwapPencilEraser();
                  else onCycleSideColor(idx);
                }}
                title={isPencilMode ? 'Kalem ve Silginin yerini değiştir' : 'Bu kuralın rengini değiştir'}
                className="px-2.5 py-1.5 rounded-xl bg-white/90 border border-slate-300 text-xs font-black text-slate-700 hover:bg-white shrink-0 cursor-pointer"
              >
                {isPencilMode ? '⇄ Değiştir' : '🎨 Renk'}
              </button>
            </div>
          );
        })}
      </div>

      {/* 3. Ortada Dev Görsel Kartı */}
      <div className="flex-1 flex flex-col items-center justify-center gap-3">
        <div
          className={`w-60 h-56 sm:w-72 sm:h-60 rounded-3xl border-4 flex flex-col items-center justify-center gap-2 shadow-xl transition-all relative ${
            revealed ? 'bg-emerald-50 border-emerald-500 scale-105' : 'bg-white border-slate-300'
          }`}
        >
          <span className="absolute top-3 right-3 px-3 py-0.5 rounded-full bg-slate-100 border border-slate-300 text-xs sm:text-sm font-black text-slate-700">
            {questionIndex + 1} / {totalQuestions}
          </span>
          <span className="text-7xl sm:text-8xl leading-none">{currentItem.emoji}</span>
          <span className="text-xl sm:text-2xl font-black text-slate-800">{currentItem.name}</span>
        </div>

        <div
          className="px-5 py-2 rounded-2xl font-black text-base sm:text-xl text-center shadow-xs transition-all"
          style={
            revealed
              ? { backgroundColor: winningDisplay.bannerBg, color: winningDisplay.bannerText }
              : { backgroundColor: '#F1F5F9', color: '#475569' }
          }
        >
          {revealed
            ? `✅ Doğru Cevap: ${winningDisplay.winText}`
            : `🤔 Tüm sınıf elindeki ${promptObject} havaya kaldırsın!`}
        </div>
      </div>
    </div>
  );
}
