import React, { useState } from 'react';
import {
  playClick,
  playLockIn,
  playWrong,
  playCelebration,
  isSoundEnabled,
  toggleSoundEnabled,
} from '../../utils/sound';
import { toggleFullscreen, launchDomConfetti } from '../../utils/ui';
import CelebrationModal from '../../components/CelebrationModal';
import { createMatrix2x2, createMatrix3x3 } from './config';
import { MatrixCellSvg } from './MatrixCellSvg';

export default function BilsemMatrixActivity({ onBackToHome }) {
  const [matrixSize, setMatrixSize] = useState(2); // 2 (2. Sınıf) | 3 (3. Sınıf)
  const [puzzle, setPuzzle] = useState(() => createMatrix2x2());
  const [wrongIdxSet, setWrongIdxSet] = useState([]);
  const [solved, setSolved] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [score, setScore] = useState(0);
  const [celebrating, setCelebrating] = useState(false);
  const [soundOn, setSoundOn] = useState(() => isSoundEnabled());

  const loadNext = (nextSize = matrixSize) => {
    setMatrixSize(nextSize);
    setPuzzle(nextSize === 3 ? createMatrix3x3() : createMatrix2x2());
    setWrongIdxSet([]);
    setSolved(false);
    setShowHint(false);
  };

  const handleSelectOption = (opt, idx) => {
    if (solved || wrongIdxSet.includes(idx)) return;
    if (opt.isCorrect) {
      setSolved(true);
      setScore((s) => s + 1);
      playLockIn();
    } else {
      playWrong();
      setWrongIdxSet((prev) => [...prev, idx]);
    }
  };

  const handleFinish = () => {
    setCelebrating(true);
    playCelebration();
    launchDomConfetti();
  };

  const lastIdx = puzzle.cells.length - 1;

  return (
    <div className="app-shell">
      <header className="top-toolbar">
        <div className="toolbar-group">
          <button
            type="button"
            onClick={() => { playClick(); onBackToHome?.(); }}
            className="icon-pill-btn"
          >
            🏠 <span>Etkinlikler</span>
          </button>

          <div className="segmented-control" role="group" aria-label="Matris Seviyesi">
            <button
              type="button"
              className={`seg-btn ${matrixSize === 2 ? 'active' : ''}`}
              onClick={() => { playClick(); loadNext(2); }}
            >
              🟦 2×2 Şekil İlişkisi (2. Sınıf)
            </button>
            <button
              type="button"
              className={`seg-btn ${matrixSize === 3 ? 'active' : ''}`}
              onClick={() => { playClick(); loadNext(3); }}
            >
              🧩 3×3 Matris (3. Sınıf)
            </button>
          </div>
        </div>

        <div className="toolbar-group">
          <button
            type="button"
            onClick={() => { playClick(); setShowHint((v) => !v); }}
            className={`icon-pill-btn ${showHint ? 'is-active' : ''}`}
          >
            💡 Kural İpucu
          </button>
          <span className="px-3 py-1.5 rounded-xl bg-amber-100 border border-amber-300 font-black text-sm text-amber-900">
            ⭐ {score}
          </span>
          <button
            type="button"
            onClick={() => { const n = toggleSoundEnabled(); setSoundOn(n); if (n) playClick(); }}
            className={`icon-pill-btn ${!soundOn ? 'is-muted' : ''}`}
          >
            {soundOn ? '🔊' : '🔇'}
          </button>
          <button type="button" onClick={toggleFullscreen} className="icon-pill-btn" title="Tam Ekran">
            ⛶
          </button>
        </div>
      </header>

      <main className="flex-1 min-h-0 flex flex-col items-center justify-center gap-4 bg-white rounded-3xl border-2 border-slate-300 shadow-md p-4 md:p-5 overflow-y-auto">
        <div className="px-5 py-1.5 rounded-2xl bg-sky-50 border-2 border-sky-200 text-sky-900 font-black text-base sm:text-xl text-center">
          🧩 Satır ve Sütun Kuralını Çöz — ❓ Yerine Hangi Şekil Gelmeli?
        </div>

        {/* Matris Tablosu */}
        <div className="p-3 sm:p-4 rounded-3xl bg-slate-100 border-3 border-slate-300 shadow-inner">
          <div
            className="grid gap-2.5 sm:gap-3"
            style={{ gridTemplateColumns: `repeat(${puzzle.gridSize}, minmax(0, 1fr))` }}
          >
            {puzzle.cells.map((cell, idx) => {
              const isBlank = idx === lastIdx && !solved;
              const isJustSolved = idx === lastIdx && solved;

              return (
                <div
                  key={idx}
                  className={`${
                    puzzle.gridSize === 3 ? 'w-20 h-20 sm:w-24 sm:h-24' : 'w-24 h-24 sm:w-28 sm:h-28'
                  } rounded-2xl border-3 flex items-center justify-center transition-all ${
                    isBlank
                      ? 'bg-amber-50 border-amber-400 border-dashed animate-pulse'
                      : isJustSolved
                      ? 'bg-emerald-50 border-emerald-500 scale-105 shadow-md'
                      : 'bg-white border-slate-300 shadow-xs'
                  }`}
                >
                  {isBlank ? (
                    <span className="text-4xl font-black text-amber-500">❓</span>
                  ) : (
                    <MatrixCellSvg
                      cell={cell}
                      sizeClass={puzzle.gridSize === 3 ? 'w-16 h-16 sm:w-20 sm:h-20' : 'w-20 h-20 sm:w-24 sm:h-24'}
                    />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {(showHint || solved) && (
          <div className="px-4 py-1.5 rounded-2xl bg-amber-50 border-2 border-amber-300 text-amber-950 font-black text-sm sm:text-base text-center max-w-2xl">
            💡 {puzzle.ruleHint}
          </div>
        )}

        {/* 4 Seçenek */}
        <div className="grid grid-cols-4 gap-3 sm:gap-4 w-full max-w-2xl">
          {puzzle.options.map((opt, idx) => {
            const isWrong = wrongIdxSet.includes(idx);
            const isWinner = solved && opt.isCorrect;

            return (
              <button
                key={idx}
                type="button"
                disabled={solved || isWrong}
                onClick={() => handleSelectOption(opt, idx)}
                className={`p-3 rounded-2xl border-3 flex flex-col items-center justify-center gap-1 shadow-md transition-all cursor-pointer ${
                  isWinner
                    ? 'bg-emerald-50 border-emerald-500 scale-105 ring-3 ring-emerald-300'
                    : isWrong
                    ? 'bg-rose-50 border-rose-400 opacity-40 scale-95'
                    : 'bg-white border-slate-300 hover:border-sky-500 hover:-translate-y-1'
                }`}
              >
                <span className="text-xs font-black text-slate-500">{['A', 'B', 'C', 'D'][idx]}</span>
                <MatrixCellSvg cell={opt} sizeClass="w-16 h-16 sm:w-20 sm:h-20" />
              </button>
            );
          })}
        </div>
      </main>

      <footer className="bottom-action-bar">
        <button
          type="button"
          onClick={() => { playClick(); loadNext(matrixSize); }}
          className={`action-btn ${solved ? 'success pulse-attention' : 'primary'}`}
        >
          {solved ? '➡️ SIRADAKİ MATRİS' : '🎲 FARKLI MATRİS'}
        </button>
        <button type="button" onClick={handleFinish} className="action-btn celebrate">
          🏆 Bitir
        </button>
      </footer>

      {celebrating && (
        <CelebrationModal
          stars={3}
          heroIcon="🧩"
          targetIcon="🧠"
          message={`Harika mantık! Toplam ${score} görsel matrisi doğru çözdünüz!`}
          nextLabel="🔄 Devam Et"
          onNext={() => { setCelebrating(false); loadNext(matrixSize); }}
        />
      )}

      <div id="confetti-layer" aria-hidden="true" />
    </div>
  );
}
