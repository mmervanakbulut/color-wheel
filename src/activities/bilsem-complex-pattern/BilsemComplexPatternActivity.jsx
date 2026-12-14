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
import { createComplexPatternQuestion } from './config';
import { ComplexTileSvg } from './ComplexTileSvg';

export default function BilsemComplexPatternActivity({ onBackToHome }) {
  const [question, setQuestion] = useState(() => createComplexPatternQuestion());
  const [wrongIdxSet, setWrongIdxSet] = useState([]);
  const [solved, setSolved] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [score, setScore] = useState(0);
  const [celebrating, setCelebrating] = useState(false);
  const [soundOn, setSoundOn] = useState(() => isSoundEnabled());

  const loadNext = () => {
    setQuestion(createComplexPatternQuestion());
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
          <span className="px-3.5 py-1.5 rounded-xl bg-violet-100 border border-violet-300 font-black text-sm text-violet-900">
            🧬 3. Sınıf Çok Kurallı Örüntü
          </span>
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

      <main className="flex-1 min-h-0 flex flex-col items-center justify-center gap-5 bg-white rounded-3xl border-2 border-slate-300 shadow-md p-4 md:p-6 overflow-y-auto">
        <div className="px-5 py-2 rounded-2xl bg-violet-50 border-2 border-violet-200 text-violet-900 font-black text-base sm:text-xl text-center">
          🧬 Birden Fazla Kuralı Aynı Anda Takip Et — 5. Sıraya Ne Gelmeli?
        </div>

        {/* 4 Adımlı Dizi + 5. Boş Kutu */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-4 p-4 rounded-3xl bg-slate-50 border-3 border-slate-300 shadow-inner w-full max-w-4xl">
          {question.sequence.map((tile, idx) => (
            <React.Fragment key={idx}>
              <div className="p-2.5 rounded-2xl bg-white border-3 border-slate-300 shadow-xs flex flex-col items-center gap-1">
                <span className="text-xs font-black text-slate-400">{idx + 1}.</span>
                <ComplexTileSvg tile={tile} />
              </div>
              <span className="text-xl font-black text-slate-400">➔</span>
            </React.Fragment>
          ))}

          <div
            className={`w-24 h-28 sm:w-28 sm:h-32 rounded-2xl border-4 flex flex-col items-center justify-center gap-1 transition-all ${
              solved
                ? 'bg-emerald-50 border-emerald-500 scale-105 shadow-md'
                : 'bg-amber-50 border-amber-400 border-dashed animate-pulse'
            }`}
          >
            <span className="text-xs font-black text-slate-500">5.</span>
            {solved ? (
              <ComplexTileSvg tile={question.answer} />
            ) : (
              <span className="text-4xl font-black text-amber-500">❓</span>
            )}
          </div>
        </div>

        {(showHint || solved) && (
          <div className="px-5 py-2 rounded-2xl bg-amber-50 border-2 border-amber-300 text-amber-950 font-black text-sm sm:text-base text-center max-w-2xl">
            💡 {question.ruleHint}
          </div>
        )}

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
                className={`p-3.5 rounded-3xl border-3 flex flex-col items-center justify-center gap-1 shadow-md transition-all cursor-pointer ${
                  isWinner
                    ? 'bg-emerald-50 border-emerald-500 scale-105 ring-4 ring-emerald-300'
                    : isWrong
                    ? 'bg-rose-50 border-rose-400 opacity-40 scale-95'
                    : 'bg-white border-slate-300 hover:border-violet-500 hover:-translate-y-1'
                }`}
              >
                <span className="text-xs font-black text-slate-500">{['A', 'B', 'C', 'D'][idx]}</span>
                <ComplexTileSvg tile={opt} sizeClass="w-20 h-20 sm:w-24 sm:h-24" />
              </button>
            );
          })}
        </div>
      </main>

      <footer className="bottom-action-bar">
        <button
          type="button"
          onClick={() => { playClick(); loadNext(); }}
          className={`action-btn ${solved ? 'success pulse-attention' : 'primary'}`}
        >
          {solved ? '➡️ SIRADAKİ ÖRÜNTÜ' : '🎲 FARKLI ÖRÜNTÜ'}
        </button>
        <button type="button" onClick={handleFinish} className="action-btn celebrate">
          🏆 Bitir
        </button>
      </footer>

      {celebrating && (
        <CelebrationModal
          stars={3}
          heroIcon="🧬"
          targetIcon="🧠"
          message={`Harika analiz! Toplam ${score} karmaşık örüntüyü doğru çözdünüz!`}
          nextLabel="🔄 Devam Et"
          onNext={() => { setCelebrating(false); loadNext(); }}
        />
      )}

      <div id="confetti-layer" aria-hidden="true" />
    </div>
  );
}
