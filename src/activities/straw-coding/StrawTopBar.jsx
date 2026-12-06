import React from 'react';
import { playClick, toggleSoundEnabled } from '../../utils/sound';
import { toggleFullscreen } from '../../utils/ui';

const STRAW_MODES = [
  { id: 'lineup', label: '✋ Masada Sırala' },
  { id: 'pattern', label: '🔁 Örüntü' },
  { id: 'raise', label: '🙋 Kaldır' },
];

export default function StrawTopBar({
  mode,
  visualStyle,
  lineupCount,
  lineupStepMode,
  patternRule,
  soundOn,
  isSpinning,
  onBackToHome,
  onChangeMode,
  onChangeVisualStyle,
  onChangeLineupCount,
  onToggleLineupStepMode,
  onChangePatternRule,
  onToggleSound,
  onReset,
}) {
  return (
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

        <div className="segmented-control" role="group" aria-label="Etkinlik Modu">
          {STRAW_MODES.map((m) => (
            <button
              key={m.id}
              type="button"
              className={`seg-btn ${mode === m.id ? 'active' : ''}`}
              onClick={() => {
                if (isSpinning) return;
                playClick();
                onChangeMode(m.id);
              }}
            >
              {m.label}
            </button>
          ))}
        </div>
      </div>

      <div className="toolbar-group">
        {/* Materyal Görünümü: Pipet veya Sade Renk Kartı */}
        <div className="segmented-control" role="group" aria-label="Görünüm Stili">
          <button
            type="button"
            className={`seg-btn ${visualStyle === 'straw' ? 'active' : ''}`}
            onClick={() => {
              playClick();
              onChangeVisualStyle('straw');
            }}
            title="Pipet Görseli"
          >
            🥤 Pipet
          </button>
          <button
            type="button"
            className={`seg-btn ${visualStyle === 'color' ? 'active' : ''}`}
            onClick={() => {
              playClick();
              onChangeVisualStyle('color');
            }}
            title="Sade Renk Kartı (Kağıt, kapak, ponpon vb.)"
          >
            🎨 Renk
          </button>
        </div>

        {mode === 'lineup' && (
          <>
            <div className="segmented-control" role="group" aria-label="Adet">
              {[3, 4, 5, 6].map((cnt) => (
                <button
                  key={cnt}
                  type="button"
                  className={`seg-btn ${lineupCount === cnt ? 'active' : ''}`}
                  onClick={() => {
                    if (isSpinning) return;
                    playClick();
                    onChangeLineupCount(cnt);
                  }}
                >
                  {cnt}’li
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => {
                if (isSpinning) return;
                playClick();
                onToggleLineupStepMode();
              }}
              className={`icon-pill-btn ${lineupStepMode ? 'is-active' : ''}`}
              title="Çarkla sırayla ekle veya tümünü tek tıkla göster"
            >
              {lineupStepMode ? '🎡 Çarklı Sıra' : '⚡ Anında Sıra'}
            </button>
          </>
        )}

        {mode === 'pattern' && (
          <div className="segmented-control" role="group" aria-label="Örüntü Kuralı">
            {[
              { id: 'ab', label: 'AB-AB' },
              { id: 'aabb', label: 'AA-BB' },
              { id: 'abc', label: 'ABC' },
            ].map((r) => (
              <button
                key={r.id}
                type="button"
                className={`seg-btn ${patternRule === r.id ? 'active' : ''}`}
                onClick={() => {
                  playClick();
                  onChangePatternRule(r.id);
                }}
              >
                {r.label}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="toolbar-group">
        <button
          type="button"
          onClick={() => {
            const next = toggleSoundEnabled();
            onToggleSound(next);
            if (next) playClick();
          }}
          className={`icon-pill-btn ${!soundOn ? 'is-muted' : ''}`}
        >
          {soundOn ? '🔊' : '🔇'}
        </button>
        <button type="button" onClick={onReset} className="icon-pill-btn" title="Yenile">
          🔄
        </button>
        <button type="button" onClick={toggleFullscreen} className="icon-pill-btn" title="Tam Ekran">
          ⛶
        </button>
      </div>
    </header>
  );
}
