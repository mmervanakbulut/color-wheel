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
import { createRotationQuestion } from './config';
import { RotationGridSvg } from './RotationGridSvg';

export default function BilsemRotationActivity({ onBackToHome }) {
  const [mode, setMode] = useState('rotate'); // 'rotate' | 'mirror'
  const [question, setQuestion] = useState(() => createRotationQuestion('rotate'));
  const [wrongIdxSet, setWrongIdxSet] = useState([]);
  const [solved, setSolved] = useState(false);
  const [score, setScore] = useState(0);
  const [celebrating, setCelebrating] = useState(false);
  const [soundOn, setSoundOn] = useState(() => isSoundEnabled());

  const loadNext = (nextMode = mode) => {
    setMode(nextMode);
    setQuestion(createRotationQuestion(nextMode));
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

          <div className="segmented-control" role="group" aria-label="Döndürme Modu">
            <button
              type="button"
              className={`seg-btn ${mode === 'rotate' ? 'active' : ''}`}
              onClick={() => { playClick(); loadNext('rotate'); }}
            >
              🔄 Şekli Döndür (90°/180°)
            </button>
            <button
              type="button"
              className={`seg-btn ${mode === 'mirror' ? 'active' : ''}`}
              onClick={() => { playClick(); loadNext('mirror'); }}
            >
              🪞 Ayna Simetrisi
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

      <main className="flex-1 min-h-0 flex flex-col items-center justify-center gap-5 bg-white rounded-3xl border-2 border-slate-300 shadow-md p-4 md:p-5 overflow-y-auto">
        <div className="px-5 py-2 rounded-2xl bg-purple-50 border-2 border-purple-200 text-purple-900 font-black text-base sm:text-xl text-center">
          {question.prompt}
        </div>

        {/* Kaynak Şekil + Canlı Animasyonlu Kanıt Alanı */}
        <div
          className={`flex items-center justify-center gap-5 ${
            question.axis === 'horizontal' ? 'flex-col' : 'flex-row'
          }`}
        >
          <div className="p-4 rounded-3xl bg-slate-50 border-4 border-slate-300 shadow-inner flex flex-col items-center gap-1">
            <span className="text-xs font-black text-slate-500">
              {solved ? '✨ CANLI KANIT' : 'BAŞLANGIÇ ŞEKLİ'}
            </span>
            <RotationGridSvg
              grid={question.sourceGrid}
              palette={question.palette}
              sizeClass="w-32 h-32 sm:w-36 sm:h-36"
              transformStyle={solved ? question.transformCss : 'none'}
            />
          </div>

          {question.mode === 'mirror' && (
            <div
              className={`${
                question.axis === 'horizontal'
                  ? 'w-44 h-2 border-t-4 border-dashed border-sky-500'
                  : 'h-36 w-2 border-l-4 border-dashed border-sky-500'
              }`}
              title="Ayna Çizgisi"
            />
          )}

          {question.mode === 'rotate' && (
            <div className="px-4 py-2 rounded-2xl bg-indigo-100 border-2 border-indigo-300 text-indigo-900 font-black text-base sm:text-lg text-center">
              {question.opLabel}
            </div>
          )}
        </div>

        {/* 4 Seçenek */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-5 w-full max-w-3xl">
          {question.options.map((opt, idx) => {
            const isWrong = wrongIdxSet.includes(idx);
            const isWinner = solved && opt.isCorrect;

            return (
              <button
                key={idx}
                type="button"
                disabled={solved || isWrong}
                onClick={() => handleSelectOption(opt, idx)}
                className={`p-3.5 rounded-3xl border-3 flex flex-col items-center justify-center gap-1.5 shadow-md transition-all cursor-pointer ${
                  isWinner
                    ? 'bg-emerald-50 border-emerald-500 scale-105 ring-4 ring-emerald-300'
                    : isWrong
                    ? 'bg-rose-50 border-rose-400 opacity-40 scale-95'
                    : 'bg-white border-slate-300 hover:border-purple-500 hover:-translate-y-1'
                }`}
              >
                <span className="text-xs font-black text-slate-500">{['A', 'B', 'C', 'D'][idx]}</span>
                <RotationGridSvg grid={opt.grid} palette={question.palette} sizeClass="w-24 h-24" />
              </button>
            );
          })}
        </div>
      </main>

      <footer className="bottom-action-bar">
        <button
          type="button"
          onClick={() => { playClick(); loadNext(mode); }}
          className={`action-btn ${solved ? 'success pulse-attention' : 'primary'}`}
        >
          {solved ? '➡️ SIRADAKİ SORU' : '🎲 FARKLI ŞEKİL'}
        </button>
        <button type="button" onClick={handleFinish} className="action-btn celebrate">
          🏆 Bitir
        </button>
      </footer>

      {celebrating && (
        <CelebrationModal
          stars={3}
          heroIcon="🔄"
          targetIcon="🪞"
          message={`Harika görsel zeka! Toplam ${score} döndürme & simetri sorusu çözdünüz!`}
          nextLabel="🔄 Devam Et"
          onNext={() => { setCelebrating(false); loadNext(mode); }}
        />
      )}

      <div id="confetti-layer" aria-hidden="true" />
    </div>
  );
}
