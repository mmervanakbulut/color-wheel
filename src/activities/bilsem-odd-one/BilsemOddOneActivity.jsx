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
import { createOddOneQuestion } from './config';
import { OddCardSvg } from './OddCardSvg';

export default function BilsemOddOneActivity({ onBackToHome }) {
  const [difficulty, setDifficulty] = useState('easy'); // 'easy' (1. Sınıf) | 'master' (2.-3. Sınıf)
  const [question, setQuestion] = useState(() => createOddOneQuestion('easy'));
  const [wrongIndices, setWrongIndices] = useState([]);
  const [solved, setSolved] = useState(false);
  const [score, setScore] = useState(0);
  const [showCelebration, setShowCelebration] = useState(false);
  const [soundOn, setSoundOn] = useState(() => isSoundEnabled());

  const loadNext = (nextDiff = difficulty) => {
    setDifficulty(nextDiff);
    setQuestion(createOddOneQuestion(nextDiff));
    setWrongIndices([]);
    setSolved(false);
  };

  const handleSelectCard = (card) => {
    if (solved || wrongIndices.includes(card.index)) return;
    if (card.isOdd) {
      setSolved(true);
      setScore((s) => s + 1);
      playLockIn();
    } else {
      playWrong();
      setWrongIndices((prev) => [...prev, card.index]);
    }
  };

  const handleFinish = () => {
    setShowCelebration(true);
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

          <div className="segmented-control" role="group" aria-label="Sınıf Seviyesi">
            <button
              type="button"
              className={`seg-btn ${difficulty === 'easy' ? 'active' : ''}`}
              onClick={() => { playClick(); loadNext('easy'); }}
            >
              🌱 1. Sınıf (Şekil & Detay)
            </button>
            <button
              type="button"
              className={`seg-btn ${difficulty === 'master' ? 'active' : ''}`}
              onClick={() => { playClick(); loadNext('master'); }}
            >
              🧠 2.–3. Sınıf (Döndürme & Ayna)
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

      <main className="flex-1 min-h-0 flex flex-col items-center justify-center gap-5 bg-white rounded-3xl border-2 border-slate-300 shadow-md p-5 overflow-y-auto">
        <div className="px-5 py-2 rounded-2xl bg-indigo-50 border-2 border-indigo-200 text-indigo-900 font-black text-lg md:text-2xl text-center">
          🔍 {question.title}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 w-full max-w-4xl">
          {question.cards.map((card, i) => {
            const isWrong = wrongIndices.includes(card.index);
            const isWinner = solved && card.isOdd;
            const letter = ['A', 'B', 'C', 'D'][i];

            return (
              <button
                key={card.index}
                type="button"
                disabled={solved || isWrong}
                onClick={() => handleSelectCard(card)}
                className={`p-5 rounded-3xl border-4 flex flex-col items-center justify-center gap-3 shadow-md transition-all cursor-pointer ${
                  isWinner
                    ? 'bg-emerald-50 border-emerald-500 scale-105 ring-4 ring-emerald-300'
                    : isWrong
                    ? 'bg-rose-50 border-rose-400 opacity-45 scale-95'
                    : 'bg-slate-50 border-slate-300 hover:border-indigo-400 hover:-translate-y-1'
                }`}
              >
                <span className="px-3 py-0.5 rounded-full bg-white border border-slate-300 font-black text-sm text-slate-700">
                  {letter}
                </span>
                <OddCardSvg card={card} />
                {isWinner && <span className="text-emerald-700 font-black text-sm">✅ Farklı Olan!</span>}
                {isWrong && <span className="text-rose-600 font-black text-sm">❌ Aynı</span>}
              </button>
            );
          })}
        </div>

        {solved && (
          <div className="px-5 py-2.5 rounded-2xl bg-emerald-50 border-2 border-emerald-300 text-emerald-900 font-black text-base sm:text-lg text-center max-w-2xl">
            💡 Kural: {question.ruleExplain}
          </div>
        )}
      </main>

      <footer className="bottom-action-bar">
        <button
          type="button"
          onClick={() => { playClick(); loadNext(difficulty); }}
          className={`action-btn ${solved ? 'success pulse-attention' : 'primary'}`}
        >
          {solved ? '➡️ SIRADAKİ SORU' : '🎲 FARKLI SORU'}
        </button>
        <button type="button" onClick={handleFinish} className="action-btn celebrate">
          🏆 Bitir
        </button>
      </footer>

      {showCelebration && (
        <CelebrationModal
          stars={3}
          heroIcon="🔍"
          targetIcon="🧠"
          message={`Harika dikkat! Toplam ${score} BİLSEM sorusunu doğru çözdünüz!`}
          nextLabel="🔄 Devam Et"
          onNext={() => { setShowCelebration(false); loadNext(difficulty); }}
        />
      )}

      <div id="confetti-layer" aria-hidden="true" />
    </div>
  );
}
