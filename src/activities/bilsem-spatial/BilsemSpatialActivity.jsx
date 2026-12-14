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
import { createCubeCountQuestion, createTopViewQuestion } from './config';
import { IsoBlocksSvg, TopViewGridSvg } from './IsoBlocksSvg';

export default function BilsemSpatialActivity({ onBackToHome }) {
  const [mode, setMode] = useState('count'); // 'count' | 'topview'
  const [gridSize, setGridSize] = useState(2); // 2 (2. Sınıf) | 3 (3. Sınıf)
  const [question, setQuestion] = useState(() => createCubeCountQuestion(2));
  const [wrongIdxSet, setWrongIdxSet] = useState([]);
  const [solved, setSolved] = useState(false);
  const [score, setScore] = useState(0);
  const [celebrating, setCelebrating] = useState(false);
  const [soundOn, setSoundOn] = useState(() => isSoundEnabled());

  const loadNext = (nextMode = mode, nextSize = gridSize) => {
    setMode(nextMode);
    setGridSize(nextSize);
    setQuestion(nextMode === 'topview' ? createTopViewQuestion(nextSize) : createCubeCountQuestion(nextSize));
    setWrongIdxSet([]);
    setSolved(false);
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

          <div className="segmented-control" role="group" aria-label="Uzamsal Mod">
            <button
              type="button"
              className={`seg-btn ${mode === 'count' ? 'active' : ''}`}
              onClick={() => { playClick(); loadNext('count', gridSize); }}
            >
              📦 3D Küpleri Say
            </button>
            <button
              type="button"
              className={`seg-btn ${mode === 'topview' ? 'active' : ''}`}
              onClick={() => { playClick(); loadNext('topview', gridSize); }}
            >
              🦅 Kuş Bakışı (Üstten)
            </button>
          </div>

          <div className="segmented-control" role="group" aria-label="Boyut">
            <button
              type="button"
              className={`seg-btn ${gridSize === 2 ? 'active' : ''}`}
              onClick={() => { playClick(); loadNext(mode, 2); }}
            >
              2×2 (2. Sınıf)
            </button>
            <button
              type="button"
              className={`seg-btn ${gridSize === 3 ? 'active' : ''}`}
              onClick={() => { playClick(); loadNext(mode, 3); }}
            >
              3×3 (3. Sınıf)
            </button>
          </div>
        </div>

        <div className="toolbar-group">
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
        <div className="px-5 py-2 rounded-2xl bg-cyan-50 border-2 border-cyan-200 text-cyan-900 font-black text-base sm:text-xl text-center">
          {mode === 'count'
            ? '📦 Altta Gizli Kalanlar Dahil Toplam Kaç Küp Var?'
            : '🦅 Bu 3D Yapıya Tam Tepeden (Kuş Bakışı) Bakınca Hangisi Görünür?'}
        </div>

        <div className="p-3 rounded-3xl bg-slate-50 border-3 border-slate-300 shadow-inner flex items-center justify-center">
          <IsoBlocksSvg heights={question.heights} colorGrid={question.colorGrid} size={question.size} />
        </div>

        {solved && (
          <div className="px-5 py-2 rounded-2xl bg-emerald-50 border-2 border-emerald-300 text-emerald-900 font-black text-sm sm:text-base text-center">
            💡 {question.explain}
          </div>
        )}

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-5 w-full max-w-2xl">
          {question.options.map((opt, idx) => {
            const isWrong = wrongIdxSet.includes(idx);
            const isWinner = solved && opt.isCorrect;

            return (
              <button
                key={idx}
                type="button"
                disabled={solved || isWrong}
                onClick={() => handleSelectOption(opt, idx)}
                className={`p-3.5 rounded-3xl border-3 flex flex-col items-center justify-center gap-1 shadow-md transition-all cursor-pointer ${
                  isWinner
                    ? 'bg-emerald-50 border-emerald-500 scale-105 ring-4 ring-emerald-300'
                    : isWrong
                    ? 'bg-rose-50 border-rose-400 opacity-40 scale-95'
                    : 'bg-white border-slate-300 hover:border-cyan-500 hover:-translate-y-1'
                }`}
              >
                <span className="text-xs font-black text-slate-500">{['A', 'B', 'C', 'D'][idx]}</span>
                {mode === 'count' ? (
                  <span className="text-3xl sm:text-4xl font-black text-slate-800 py-2">
                    {opt.value} <span className="text-base font-bold text-slate-500">Küp</span>
                  </span>
                ) : (
                  <TopViewGridSvg colorGrid={opt.grid} size={question.size} />
                )}
              </button>
            );
          })}
        </div>
      </main>

      <footer className="bottom-action-bar">
        <button
          type="button"
          onClick={() => { playClick(); loadNext(mode, gridSize); }}
          className={`action-btn ${solved ? 'success pulse-attention' : 'primary'}`}
        >
          {solved ? '➡️ SIRADAKİ YAPI' : '🎲 FARKLI YAPI'}
        </button>
        <button type="button" onClick={handleFinish} className="action-btn celebrate">
          🏆 Bitir
        </button>
      </footer>

      {celebrating && (
        <CelebrationModal
          stars={3}
          heroIcon="🧊"
          targetIcon="🦅"
          message={`Müthiş uzamsal düşünme! Toplam ${score} 3D sorusunu doğru çözdünüz!`}
          nextLabel="🔄 Devam Et"
          onNext={() => { setCelebrating(false); loadNext(mode, gridSize); }}
        />
      )}

      <div id="confetti-layer" aria-hidden="true" />
    </div>
  );
}
