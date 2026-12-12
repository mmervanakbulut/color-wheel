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
import { RAISE_COLORS, RAISE_TOPICS } from './topics';
import RaiseStage from './RaiseStage';
import './raiseDecision.css';

const MATERIAL_MODES = [
  { id: 'pencil-eraser', label: '✏️ Kalem–Silgi' },
  { id: 'straw', label: '🥤 Pipet' },
  { id: 'color', label: '🎨 Renk' },
];

export default function RaiseDecisionActivity({ onBackToHome }) {
  const [materialMode, setMaterialMode] = useState('pencil-eraser');
  const [pencilOnLeft, setPencilOnLeft] = useState(true);
  const [topicId, setTopicId] = useState(RAISE_TOPICS[0].id);
  const [sideColors, setSideColors] = useState(RAISE_TOPICS[0].defaultColors);
  const [questionIdx, setQuestionIdx] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [celebrating, setCelebrating] = useState(false);
  const [soundOn, setSoundOn] = useState(() => isSoundEnabled());

  const activeTopic = RAISE_TOPICS.find((t) => t.id === topicId) || RAISE_TOPICS[0];
  const currentItem = activeTopic.items[questionIdx % activeTopic.items.length];
  const isLastQuestion = questionIdx + 1 >= activeTopic.items.length;

  const handleSelectTopic = (nextId) => {
    playClick();
    const nextTopic = RAISE_TOPICS.find((t) => t.id === nextId) || RAISE_TOPICS[0];
    setTopicId(nextTopic.id);
    setSideColors(nextTopic.defaultColors);
    setQuestionIdx(0);
    setRevealed(false);
  };

  const handleCycleSideColor = (sideIdx) => {
    playClick();
    const ids = RAISE_COLORS.map((c) => c.id);
    const currPos = ids.indexOf(sideColors[sideIdx]);
    let nextColor = ids[(currPos + 1) % ids.length];
    if (nextColor === sideColors[1 - sideIdx]) nextColor = ids[(currPos + 2) % ids.length];
    setSideColors((prev) => (sideIdx === 0 ? [nextColor, prev[1]] : [prev[0], nextColor]));
  };

  const handleAdvance = () => {
    if (!revealed) {
      setRevealed(true);
      playLockIn();
      return;
    }
    if (isLastQuestion) {
      setCelebrating(true);
      playCelebration();
      launchDomConfetti(RAISE_COLORS.map((c) => c.hex));
      setQuestionIdx(0);
      setRevealed(false);
    } else {
      playClick();
      setQuestionIdx((i) => i + 1);
      setRevealed(false);
    }
  };

  const handleFinish = () => {
    setCelebrating(true);
    playCelebration();
    launchDomConfetti(RAISE_COLORS.map((c) => c.hex));
  };

  return (
    <div className="app-shell">
      <header className="top-toolbar">
        <div className="toolbar-group">
          <button
            type="button"
            onClick={() => {
              playClick();
              onBackToHome?.();
            }}
            className="icon-pill-btn"
          >
            🏠 <span>Etkinlikler</span>
          </button>

          <div className="segmented-control" role="group" aria-label="Sınıf Materyali">
            {MATERIAL_MODES.map((m) => (
              <button
                key={m.id}
                type="button"
                className={`seg-btn ${materialMode === m.id ? 'active' : ''}`}
                onClick={() => {
                  playClick();
                  setMaterialMode(m.id);
                }}
              >
                {m.label}
              </button>
            ))}
          </div>
        </div>

        <div className="toolbar-group">
          <button
            type="button"
            onClick={() => {
              const next = toggleSoundEnabled();
              setSoundOn(next);
              if (next) playClick();
            }}
            className={`icon-pill-btn ${!soundOn ? 'is-muted' : ''}`}
          >
            {soundOn ? '🔊' : '🔇'}
          </button>
          <button
            type="button"
            onClick={() => {
              playClick();
              setQuestionIdx(0);
              setRevealed(false);
            }}
            className="icon-pill-btn"
            title="Konuyu Baştan Başlat"
          >
            🔄
          </button>
          <button type="button" onClick={toggleFullscreen} className="icon-pill-btn" title="Tam Ekran">
            ⛶
          </button>
        </div>
      </header>

      <main className="flex-1 min-h-0 flex items-center justify-center bg-white rounded-3xl border-2 border-slate-300 shadow-md p-4 md:p-5 relative overflow-y-auto overflow-x-hidden">
        <RaiseStage
          topic={activeTopic}
          materialMode={materialMode}
          pencilOnLeft={pencilOnLeft}
          sideColors={sideColors}
          currentItem={currentItem}
          questionIndex={questionIdx}
          totalQuestions={activeTopic.items.length}
          revealed={revealed}
          onSelectTopic={handleSelectTopic}
          onSwapPencilEraser={() => {
            playClick();
            setPencilOnLeft((v) => !v);
          }}
          onCycleSideColor={handleCycleSideColor}
          onCheckSide={(sideId) => {
            if (sideId === currentItem.side) {
              setRevealed(true);
              playLockIn();
            } else {
              playWrong();
            }
          }}
        />
      </main>

      <footer className="bottom-action-bar">
        <button
          type="button"
          onClick={handleAdvance}
          className={`action-btn ${revealed ? 'success pulse-attention' : 'primary pulse-attention'}`}
        >
          {revealed
            ? isLastQuestion
              ? '🎉 KONUYU BİTİR'
              : '➡️ SIRADAKİ GÖRSEL'
            : '👁️ CEVABI GÖSTER'}
        </button>

        <button type="button" onClick={handleFinish} className="action-btn celebrate">
          🏆 Bitir
        </button>
      </footer>

      {celebrating && (
        <CelebrationModal
          stars={3}
          heroIcon={materialMode === 'pencil-eraser' ? '✏️' : '🥤'}
          targetIcon="⭐"
          message="Harika kararlar verdiniz! Tüm sınıf süper yarıştı!"
          nextLabel="🔄 Devam Et"
          onNext={() => setCelebrating(false)}
        />
      )}

      <div id="confetti-layer" aria-hidden="true" />
    </div>
  );
}
