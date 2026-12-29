import React from 'react';
import { DIRECTION_VECTORS } from './config';

const STEP_CHIP_STYLE = {
  LEFT: 'bg-rose-500 border-rose-700 text-white',
  UP: 'bg-sky-500 border-sky-700 text-white',
  DOWN: 'bg-amber-500 border-amber-700 text-white',
  RIGHT: 'bg-emerald-500 border-emerald-700 text-white',
};

/**
 * Bilgisayar klavyesi yön tuşları düzeni (Ters T):
 *         [ ⬆️ ]
 *  [ ⬅️ ] [ ⬇️ ] [ ➡️ ]
 */
function KeyboardArrowPad({ disabled = false, onDirectionClick, compact = false }) {
  const btnSize = compact ? 'w-16 h-12 sm:w-20 sm:h-13' : 'h-14 w-full';

  const renderKey = (dir, cls, label, arrow) => (
    <button
      type="button"
      disabled={disabled}
      onClick={() => onDirectionClick(dir)}
      aria-label={label}
      title={label}
      className={`dpad-3d-btn ${cls} ${btnSize} flex-col !gap-0.5`}
    >
      <span className={compact ? 'text-2xl leading-none' : 'text-2xl leading-none'}>{arrow}</span>
      <span className="text-[10px] sm:text-[11px] font-black tracking-wide leading-none opacity-95">{label}</span>
    </button>
  );

  return (
    <div className={`grid grid-cols-3 gap-1.5 sm:gap-2 place-items-center ${compact ? '' : 'w-full'}`}>
      <div />
      {renderKey('UP', 'dpad-up', 'Yukarı', '⬆️')}
      <div />
      {renderKey('LEFT', 'dpad-left', 'Sol', '⬅️')}
      {renderKey('DOWN', 'dpad-down', 'Aşağı', '⬇️')}
      {renderKey('RIGHT', 'dpad-right', 'Sağ', '➡️')}
    </div>
  );
}

export default function RouteControls({
  gameMode,
  theme,
  totalGems,
  collectedGemsCount,
  commandQueue,
  activeQueueIndex,
  errorQueueIndex,
  isExecuting,
  onDirectionClick,
  onRunQueue,
  onUndoStep,
  onRemoveQueueIndex,
  onReset,
}) {
  // 1. TEK ADIM MODU: Akıllı tahtada çocukların boyuna uygun en altta klavye düzeninde yön okları
  if (gameMode === 'instant') {
    return (
      <footer className="w-full flex items-end justify-center gap-4 pb-1 shrink-0">
        <KeyboardArrowPad onDirectionClick={onDirectionClick} compact />

        <button
          type="button"
          onClick={onReset}
          className="action-btn subtle !py-3 !px-4 !text-base mb-0.5"
          title="Haritayı Baştan Başlat"
        >
          🔄 Baştan
        </button>
      </footer>
    );
  }

  // 2. ELMASLI ALGORİTMA MODU: Sağ panel en alta kadar uzanır; yön okları ve Başlat en altta kalır
  return (
    <aside className="w-full lg:w-[400px] xl:w-[440px] lg:h-full bg-white rounded-3xl border-4 border-slate-300 shadow-xl p-4 flex flex-col justify-between gap-3 shrink-0">
      <div className="flex flex-wrap items-center justify-between gap-2 bg-slate-50 border-2 border-slate-200 rounded-2xl px-3.5 py-2.5">
        <div className="flex items-center gap-2">
          <span className="text-2xl">{theme.heroIcon}</span>
          <span className="text-slate-400 font-black">➔</span>
          {totalGems > 0 && (
            <>
              <span
                className={`px-2.5 py-1 rounded-xl border font-black text-sm flex items-center gap-1 ${
                  collectedGemsCount === totalGems
                    ? 'bg-emerald-100 border-emerald-400 text-emerald-900'
                    : 'bg-sky-100 border-sky-300 text-sky-900'
                }`}
              >
                💎 {collectedGemsCount}/{totalGems}
              </span>
              <span className="text-slate-400 font-black">➔</span>
            </>
          )}
          <span className="text-2xl">{theme.targetIcon}</span>
        </div>

        <span className="px-2.5 py-1 rounded-xl bg-slate-200 font-black text-xs text-slate-700">
          📋 {commandQueue.length} / 24 Adım
        </span>
      </div>

      <div className="flex-1 min-h-[140px] bg-slate-50 rounded-2xl border-2 border-slate-300 p-3 flex flex-col gap-2 overflow-y-auto shadow-inner">
        <span className="text-xs font-black text-slate-600 uppercase tracking-wider">
          📋 ROTA ALANI (Silmek için adıma dokun)
        </span>

        {commandQueue.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center text-center p-4 gap-1.5 text-slate-400">
            <span className="text-3xl">🧭</span>
            <p className="font-extrabold text-sm">
              Yön tuşlarına basarak rotanı buraya ekle, sonra <strong className="text-emerald-600">▶️ BAŞLAT</strong> tuşuna bas!
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-3 gap-2">
            {commandQueue.map((dir, idx) => {
              const isActive = idx === activeQueueIndex;
              const isError = idx === errorQueueIndex;
              const meta = DIRECTION_VECTORS[dir];

              return (
                <button
                  key={`${dir}-${idx}`}
                  type="button"
                  disabled={isExecuting}
                  onClick={() => onRemoveQueueIndex(idx)}
                  title={`${idx + 1}. adımı sil`}
                  className={`px-2.5 py-2 rounded-xl border-2 font-black text-sm flex items-center justify-between cursor-pointer transition ${
                    STEP_CHIP_STYLE[dir]
                  } ${isActive ? 'ring-4 ring-amber-400 scale-105 z-10' : ''} ${
                    isError ? 'ring-4 ring-red-600 animate-bounce z-10' : ''
                  }`}
                >
                  <span className="text-xs bg-black/20 px-1.5 py-0.5 rounded-md">{idx + 1}.</span>
                  <span className="text-lg leading-none">{meta?.arrow}</span>
                  <span className="text-xs truncate">{meta?.label}</span>
                </button>
              );
            })}
          </div>
        )}
      </div>

      <div className="flex flex-col gap-2.5">
        <KeyboardArrowPad disabled={isExecuting} onDirectionClick={onDirectionClick} />

        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={isExecuting || commandQueue.length === 0}
            onClick={onRunQueue}
            className="action-btn success flex-1 !py-3 !px-4 !text-lg disabled:opacity-50"
          >
            {isExecuting ? '⏳ Yürüyor...' : '▶️ BAŞLAT'}
          </button>

          <button
            type="button"
            disabled={isExecuting || commandQueue.length === 0}
            onClick={onUndoStep}
            className="action-btn subtle !py-3 !px-3.5 !text-base disabled:opacity-50"
            title="Son Eklenen Adımı Sil"
          >
            ⌫ Sil
          </button>

          <button
            type="button"
            disabled={isExecuting}
            onClick={onReset}
            className="action-btn subtle !py-3 !px-3.5 !text-base disabled:opacity-50"
            title="Rotayı ve Haritayı Sıfırla"
          >
            🗑️
          </button>
        </div>
      </div>
    </aside>
  );
}
