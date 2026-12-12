import React, { useState, useRef, useEffect, useCallback } from 'react';
import { playClick, playTick, playLockIn, playWrong, playCelebration, isSoundEnabled } from '../../utils/sound';
import { launchDomConfetti } from '../../utils/ui';
import CelebrationModal from '../../components/CelebrationModal';
import { STRAW_COLORS, RAISE_TOPICS, createRandomLineup, createStrawPattern } from './config';
import StrawTopBar from './StrawTopBar';
import LineupStage from './LineupStage';
import StrawPatternStage from './StrawPatternStage';
import RaiseStage from './RaiseStage';
import './strawCoding.css';

export default function StrawCodingActivity({ onBackToHome }) {
  const [mode, setMode] = useState('lineup'); // 'lineup' | 'pattern' | 'raise'
  const [visualStyle, setVisualStyle] = useState('straw'); // 'straw' | 'color'
  const [soundOn, setSoundOn] = useState(() => isSoundEnabled());
  const [celebrating, setCelebrating] = useState(false);

  // Mod 1: Masada Sırala
  const [lineupCount, setLineupCount] = useState(4);
  const [lineupStepMode, setLineupStepMode] = useState(false);
  const [lineup, setLineup] = useState(() => createRandomLineup(4));
  const [revealedCount, setRevealedCount] = useState(4);
  const [wheelAngle, setWheelAngle] = useState(0);
  const [isSpinning, setIsSpinning] = useState(false);
  const wheelAnimRef = useRef(null);

  // Mod 2: Örüntü
  const [patternRule, setPatternRule] = useState('ab');
  const [patternPuzzle, setPatternPuzzle] = useState(() => createStrawPattern('ab'));
  const [filledMap, setFilledMap] = useState({});
  const [wrongColorId, setWrongColorId] = useState(null);
  const wrongTimerRef = useRef(null);

  // Mod 3: Pipet / Renk Kaldır (tekrarsız sırayla ilerler)
  const [topicId, setTopicId] = useState(RAISE_TOPICS[0].id);
  const [sideColors, setSideColors] = useState(RAISE_TOPICS[0].defaultColors);
  const [raiseIdx, setRaiseIdx] = useState(0);
  const [raiseRevealed, setRaiseRevealed] = useState(false);

  const activeTopic = RAISE_TOPICS.find((t) => t.id === topicId) || RAISE_TOPICS[0];
  const raiseItem = activeTopic.items[raiseIdx % activeTopic.items.length];
  const isLastRaiseQuestion = raiseIdx + 1 >= activeTopic.items.length;

  useEffect(() => () => {
    clearTimeout(wrongTimerRef.current);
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
    if (revealedCount >= lineupCount) { resetLineup(lineupCount, true); return; }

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
      if (tickIdx !== lastSlice) { lastSlice = tickIdx; playTick(p); }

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

  // Mod 2 yardımcıları
  const activeBlankSlot = patternPuzzle.items.find((it) => it.isHidden && !filledMap[it.index]);

  const startNewPattern = (rule = patternRule) => {
    setPatternRule(rule);
    setPatternPuzzle(createStrawPattern(rule));
    setFilledMap({});
    setWrongColorId(null);
  };

  const handleSelectPatternColor = (colorId) => {
    if (!activeBlankSlot) return;
    if (colorId === activeBlankSlot.expected) {
      const nextFilled = { ...filledMap, [activeBlankSlot.index]: colorId };
      setFilledMap(nextFilled);
      setWrongColorId(null);
      const remaining = patternPuzzle.items.filter((it) => it.isHidden && !nextFilled[it.index]);
      if (remaining.length === 0) {
        playCelebration();
        launchDomConfetti(STRAW_COLORS.map((c) => c.hex));
      } else {
        playLockIn();
      }
    } else {
      playWrong();
      clearTimeout(wrongTimerRef.current);
      setWrongColorId(colorId);
      wrongTimerRef.current = setTimeout(() => setWrongColorId(null), 480);
    }
  };

  // Mod 3 yardımcıları
  const handleSelectTopic = (nextId) => {
    playClick();
    const nextTopic = RAISE_TOPICS.find((t) => t.id === nextId) || RAISE_TOPICS[0];
    setTopicId(nextTopic.id); setSideColors(nextTopic.defaultColors);
    setRaiseIdx(0); setRaiseRevealed(false);
  };

  const handleAdvanceRaise = () => {
    if (!raiseRevealed) { setRaiseRevealed(true); playLockIn(); return; }
    if (isLastRaiseQuestion) {
      setCelebrating(true); playCelebration(); launchDomConfetti(STRAW_COLORS.map((c) => c.hex));
      setRaiseIdx(0); setRaiseRevealed(false);
    } else {
      playClick(); setRaiseIdx((i) => i + 1); setRaiseRevealed(false);
    }
  };

  const handleCycleSideColor = (sideIdx) => {
    playClick();
    const ids = STRAW_COLORS.map((c) => c.id);
    const currPos = ids.indexOf(sideColors[sideIdx]);
    let nextColor = ids[(currPos + 1) % ids.length];
    if (nextColor === sideColors[1 - sideIdx]) nextColor = ids[(currPos + 2) % ids.length];
    setSideColors((prev) => (sideIdx === 0 ? [nextColor, prev[1]] : [prev[0], nextColor]));
  };

  const handleFinish = () => {
    if (isSpinning) return;
    setCelebrating(true); playCelebration(); launchDomConfetti(STRAW_COLORS.map((c) => c.hex));
  };

  return (
    <div className="app-shell">
      <StrawTopBar
        mode={mode} visualStyle={visualStyle} lineupCount={lineupCount} lineupStepMode={lineupStepMode}
        patternRule={patternRule} soundOn={soundOn} isSpinning={isSpinning} onBackToHome={onBackToHome}
        onChangeMode={(m) => { setMode(m); setCelebrating(false); }}
        onChangeVisualStyle={setVisualStyle}
        onChangeLineupCount={(cnt) => resetLineup(cnt, lineupStepMode)}
        onToggleLineupStepMode={() => resetLineup(lineupCount, !lineupStepMode)}
        onChangePatternRule={startNewPattern} onToggleSound={setSoundOn}
        onReset={() => {
          playClick();
          if (mode === 'lineup') resetLineup(lineupCount, lineupStepMode);
          else if (mode === 'pattern') startNewPattern(patternRule);
          else { setRaiseIdx(0); setRaiseRevealed(false); }
        }}
      />

      <main className="flex-1 min-h-0 flex items-center justify-center bg-white rounded-3xl border-2 border-slate-300 shadow-md p-4 md:p-5 relative overflow-y-auto overflow-x-hidden">
        {mode === 'lineup' && (
          <LineupStage
            lineup={lineup} revealedCount={revealedCount} lineupCount={lineupCount}
            lineupStepMode={lineupStepMode} visualStyle={visualStyle}
            wheelAngle={wheelAngle} isSpinning={isSpinning} onSpinWheel={spinForNextStraw}
          />
        )}

        {mode === 'pattern' && (
          <StrawPatternStage
            puzzle={patternPuzzle} filledMap={filledMap} activeBlankIdx={activeBlankSlot?.index ?? -1}
            wrongColorId={wrongColorId} visualStyle={visualStyle} onSelectColor={handleSelectPatternColor}
          />
        )}

        {mode === 'raise' && (
          <RaiseStage
            topic={activeTopic} sideColors={sideColors} currentItem={raiseItem}
            questionIndex={raiseIdx} totalQuestions={activeTopic.items.length}
            revealed={raiseRevealed} visualStyle={visualStyle} onSelectTopic={handleSelectTopic}
            onCycleSideColor={handleCycleSideColor}
            onCheckSide={(sideId) => {
              if (sideId === raiseItem.side) { setRaiseRevealed(true); playLockIn(); }
              else playWrong();
            }}
          />
        )}
      </main>

      <footer className="bottom-action-bar">
        {mode === 'lineup' && (
          <button
            type="button" disabled={isSpinning}
            onClick={() => {
              if (lineupStepMode) spinForNextStraw();
              else { playClick(); resetLineup(lineupCount, false); }
            }}
            className={`action-btn ${isSpinning ? 'is-spinning' : 'primary pulse-attention'}`}
          >
            {isSpinning ? '⏳ Çark Dönüyor...' : lineupStepMode
              ? (revealedCount >= lineupCount ? '🔄 Yeni Çark Turu' : '🎡 ÇARKI ÇEVİR')
              : '🎲 YENİ SIRA'}
          </button>
        )}

        {mode === 'pattern' && (
          <button type="button" onClick={() => { playClick(); startNewPattern(patternRule); }} className={`action-btn ${!activeBlankSlot ? 'success pulse-attention' : 'primary'}`}>
            {!activeBlankSlot ? '➡️ YENİ ÖRÜNTÜ' : '🎲 FARKLI ÖRÜNTÜ'}
          </button>
        )}

        {mode === 'raise' && (
          <button type="button" onClick={handleAdvanceRaise} className={`action-btn ${raiseRevealed ? 'success pulse-attention' : 'primary pulse-attention'}`}>
            {raiseRevealed ? (isLastRaiseQuestion ? '🎉 KONUYU BİTİR' : '➡️ SIRADAKİ GÖRSEL') : '👁️ CEVABI GÖSTER'}
          </button>
        )}

        {!isSpinning && (
          <button type="button" onClick={handleFinish} className="action-btn celebrate">🏆 Bitir</button>
        )}
      </footer>

      {celebrating && (
        <CelebrationModal
          stars={3} heroIcon={visualStyle === 'straw' ? '🥤' : '🌈'} targetIcon="⭐"
          message="Harika çalıştınız! Renkleri ve kuralları süper uyguladınız!"
          nextLabel="🔄 Devam Et" onNext={() => setCelebrating(false)}
        />
      )}

      <div id="confetti-layer" aria-hidden="true" />
    </div>
  );
}
