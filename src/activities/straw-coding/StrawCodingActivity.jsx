import React, { useState, useRef, useEffect, useCallback } from 'react';
import { playClick, playTick, playLockIn, playCelebration, isSoundEnabled } from '../../utils/sound';
import { launchDomConfetti } from '../../utils/ui';
import CelebrationModal from '../../components/CelebrationModal';
import { STRAW_COLORS, createRandomLineup } from './config';
import StrawTopBar from './StrawTopBar';
import LineupStage from './LineupStage';
import './strawCoding.css';

export default function StrawCodingActivity({ onBackToHome }) {
  const [visualStyle, setVisualStyle] = useState('straw'); // 'straw' | 'color'
  const [lineupCount, setLineupCount] = useState(4);
  const [lineupStepMode, setLineupStepMode] = useState(false);
  const [lineup, setLineup] = useState(() => createRandomLineup(4));
  const [revealedCount, setRevealedCount] = useState(4);
  const [wheelAngle, setWheelAngle] = useState(0);
  const [isSpinning, setIsSpinning] = useState(false);
  const [celebrating, setCelebrating] = useState(false);
  const [soundOn, setSoundOn] = useState(() => isSoundEnabled());
  const wheelAnimRef = useRef(null);

  useEffect(() => () => {
    if (wheelAnimRef.current) cancelAnimationFrame(wheelAnimRef.current);
  }, []);

  const resetLineup = useCallback((cnt = lineupCount, stepMode = lineupStepMode) => {
    setLineupCount(cnt);
    setLineupStepMode(stepMode);
    setLineup(stepMode ? [] : createRandomLineup(cnt));
    setRevealedCount(stepMode ? 0 : cnt);
  }, [lineupCount, lineupStepMode]);

  const spinForNextStraw = () => {
    if (isSpinning) return;
    if (revealedCount >= lineupCount) {
      resetLineup(lineupCount, true);
      return;
    }

    setIsSpinning(true);
    const winnerIdx = Math.floor(Math.random() * STRAW_COLORS.length);
    const desiredMod = (360 - (winnerIdx * 90 + 45)) % 360;
    const currentMod = ((wheelAngle % 360) + 360) % 360;
    const totalDelta = 360 * 4 + ((desiredMod - currentMod + 360) % 360);
    const startAngle = wheelAngle;
    const startTime = performance.now();
    let lastSlice = -1;

    const animate = (now) => {
      const p = Math.min(1, (now - startTime) / 1700);
      const curr = startAngle + totalDelta * (1 - Math.pow(1 - p, 3));
      setWheelAngle(curr);

      const tickIdx = Math.floor(curr / 90);
      if (tickIdx !== lastSlice) {
        lastSlice = tickIdx;
        playTick(p);
      }

      if (p < 1) {
        wheelAnimRef.current = requestAnimationFrame(animate);
      } else {
        setLineup((prev) => [...prev, STRAW_COLORS[winnerIdx].id]);
        setRevealedCount((c) => c + 1);
        setIsSpinning(false);
        playLockIn();
      }
    };
    wheelAnimRef.current = requestAnimationFrame(animate);
  };

  const handleFinish = () => {
    if (isSpinning) return;
    setCelebrating(true);
    playCelebration();
    launchDomConfetti(STRAW_COLORS.map((c) => c.hex));
  };

  return (
    <div className="app-shell">
      <StrawTopBar
        visualStyle={visualStyle}
        lineupCount={lineupCount}
        lineupStepMode={lineupStepMode}
        soundOn={soundOn}
        isSpinning={isSpinning}
        onBackToHome={onBackToHome}
        onChangeVisualStyle={setVisualStyle}
        onChangeLineupCount={(cnt) => resetLineup(cnt, lineupStepMode)}
        onToggleLineupStepMode={() => resetLineup(lineupCount, !lineupStepMode)}
        onToggleSound={setSoundOn}
        onReset={() => {
          playClick();
          resetLineup(lineupCount, lineupStepMode);
        }}
      />

      <main className="flex-1 min-h-0 flex items-center justify-center bg-white rounded-3xl border-2 border-slate-300 shadow-md p-4 md:p-5 relative overflow-y-auto overflow-x-hidden">
        <LineupStage
          lineup={lineup}
          revealedCount={revealedCount}
          lineupCount={lineupCount}
          lineupStepMode={lineupStepMode}
          visualStyle={visualStyle}
          wheelAngle={wheelAngle}
          isSpinning={isSpinning}
          onSpinWheel={spinForNextStraw}
        />
      </main>

      <footer className="bottom-action-bar">
        <button
          type="button"
          disabled={isSpinning}
          onClick={() => {
            if (lineupStepMode) spinForNextStraw();
            else {
              playClick();
              resetLineup(lineupCount, false);
            }
          }}
          className={`action-btn ${isSpinning ? 'is-spinning' : 'primary pulse-attention'}`}
        >
          {isSpinning
            ? '⏳ Çark Dönüyor...'
            : lineupStepMode
            ? revealedCount >= lineupCount
              ? '🔄 Yeni Çark Turu'
              : '🎡 ÇARKI ÇEVİR'
            : '🎲 YENİ SIRA'}
        </button>

        {!isSpinning && (
          <button type="button" onClick={handleFinish} className="action-btn celebrate">
            🏆 Bitir
          </button>
        )}
      </footer>

      {celebrating && (
        <CelebrationModal
          stars={3}
          heroIcon={visualStyle === 'straw' ? '🥤' : '🌈'}
          targetIcon="⭐"
          message="Harika! Renkleri soldan sağa doğru süper sıraladınız!"
          nextLabel="🔄 Devam Et"
          onNext={() => setCelebrating(false)}
        />
      )}

      <div id="confetti-layer" aria-hidden="true" />
    </div>
  );
}
