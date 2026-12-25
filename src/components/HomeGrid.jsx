import React from 'react';
import { ACTIVITIES } from '../data/activities';
import { playClick } from '../utils/sound';
import { toggleFullscreen } from '../utils/ui';

const CATEGORIES = [
  { id: 'all', label: '🌟 Tümü' },
  { id: 'kindergarten', label: '🧸 Anasınıfı' },
  { id: 'coding', label: '💻 Kodlama' },
  { id: 'bilsem', label: '🧠 BİLSEM' },
];

export default function HomeGrid({ activeCategory, onChangeCategory, onSelectActivity }) {
  const bilsemList = ACTIVITIES.filter((a) => a.category === 'bilsem');
  const visibleActivities =
    activeCategory === 'all'
      ? ACTIVITIES.filter((a) => a.category !== 'bilsem')
      : ACTIVITIES.filter((a) => a.category === activeCategory);

  const handleCardClick = (id) => {
    playClick();
    onSelectActivity(id);
  };

  return (
    <div className="w-screen h-screen flex flex-col bg-slate-50 overflow-hidden select-none">
      {/* ÜST BAŞLIK VE KATEGORİ ÇUBUĞU */}
      <header className="flex flex-wrap items-center justify-between gap-3 px-6 py-3.5 bg-white border-b-2 border-slate-200 shadow-xs shrink-0">
        <div className="flex items-center gap-3">
          <span className="text-3xl">🎲</span>
          <h1 className="text-xl sm:text-2xl font-black text-slate-800 tracking-tight">
            Etkileşimli Etkinlikler
          </h1>
        </div>

        <div className="segmented-control" role="tablist" aria-label="Etkinlik Kategorileri">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={activeCategory === cat.id}
              onClick={() => {
                playClick();
                onChangeCategory(cat.id);
              }}
              className={`seg-btn !px-3.5 !py-2 !text-sm sm:!text-base ${
                activeCategory === cat.id ? 'active' : ''
              }`}
            >
              {cat.label}
              {cat.id === 'bilsem' && (
                <span className="ml-1.5 px-1.5 py-0.5 rounded-full text-xs bg-black/15">
                  {bilsemList.length}
                </span>
              )}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2.5">
          <a
            href="https://atolye-typing.netlify.app/"
            target="_blank"
            rel="noopener noreferrer"
            onClick={playClick}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border-2 border-sky-300 bg-sky-50 hover:bg-sky-100 text-sky-900 font-extrabold text-sm sm:text-base cursor-pointer transition active:scale-95"
            title="Klavye Atölyesi Uygulamasını Yeni Sekmede Aç"
          >
            <span>⌨️</span>
            <span>Klavye Atölyesi</span>
            <span className="text-xs opacity-75">↗</span>
          </a>

          <button
            type="button"
            onClick={toggleFullscreen}
            className="px-4 py-2 rounded-xl border-2 border-slate-200 bg-slate-100 hover:bg-slate-200 text-slate-700 font-extrabold text-sm sm:text-base cursor-pointer transition active:scale-95"
            title="Tam Ekran Aç/Kapa"
          >
            ⛶ Tam Ekran
          </button>
        </div>
      </header>

      {/* UYGULAMA KARTLARI (GRIDVIEW) */}
      <main className="flex-1 overflow-y-auto p-6 md:p-8">
        <div className="max-w-6xl mx-auto flex flex-col gap-5">
          {activeCategory === 'bilsem' && (
            <div className="flex flex-wrap items-center justify-between gap-3 bg-gradient-to-r from-indigo-600 via-violet-600 to-sky-600 text-white rounded-3xl px-6 py-4 shadow-md">
              <div className="flex items-center gap-3">
                <span className="text-4xl">🧠</span>
                <div>
                  <h2 className="text-xl sm:text-2xl font-black">BİLSEM Hazırlık Etkinlikleri</h2>
                  <p className="text-sm font-bold text-indigo-100">
                    1. sınıftan 3. sınıfa doğru sırayla seçip tek tek çalıştırabilirsiniz.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  playClick();
                  onChangeCategory('all');
                }}
                className="px-4 py-2 rounded-2xl bg-white/20 hover:bg-white/30 border border-white/40 font-black text-sm cursor-pointer transition"
              >
                ⬅️ Ana Menüye Dön
              </button>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {/* Ana Menüde BİLSEM Klasör Kartı (Tıklandığında BİLSEM listesini açar) */}
            {activeCategory === 'all' && (
              <button
                type="button"
                onClick={() => {
                  playClick();
                  onChangeCategory('bilsem');
                }}
                className="group relative flex flex-col items-center justify-center p-7 rounded-3xl border-4 border-indigo-400 hover:border-violet-600 bg-gradient-to-br from-indigo-100 via-white to-violet-100 shadow-lg hover:shadow-xl transition-all duration-200 cursor-pointer hover:-translate-y-1 active:scale-98 text-center min-h-[220px]"
              >
                <span className="absolute top-3 right-3 px-2.5 py-0.5 rounded-full bg-indigo-600 text-white text-xs font-black">
                  {bilsemList.length} Etkinlik ➔
                </span>
                <div className="w-16 h-2 rounded-full bg-gradient-to-r from-indigo-600 via-violet-500 to-sky-500 mb-4 group-hover:w-24 transition-all" />
                <div className="text-6xl mb-4 transform group-hover:scale-110 transition-transform duration-200">
                  🧠
                </div>
                <h2 className="text-xl font-black text-indigo-950 group-hover:text-indigo-700 transition-colors">
                  BİLSEM
                </h2>
                <p className="mt-1.5 text-sm font-bold text-indigo-700/80">
                  1.–3. Sınıf • Matris • Döndürme • 3D Uzamsal
                </p>
              </button>
            )}

            {visibleActivities.map((act, idx) => (
              <button
                key={act.id}
                type="button"
                onClick={() => handleCardClick(act.id)}
                className={`group relative flex flex-col items-center justify-center p-7 rounded-3xl border-4 ${act.borderColor} ${act.cardBg} shadow-md hover:shadow-xl transition-all duration-200 cursor-pointer hover:-translate-y-1 active:scale-98 text-center min-h-[220px]`}
              >
                {activeCategory === 'bilsem' && (
                  <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-indigo-600 text-white text-xs font-black">
                    {idx + 1}.
                  </span>
                )}
                {act.gradeBadge && (
                  <span className="absolute top-3 right-3 px-2.5 py-0.5 rounded-full bg-white/90 border border-slate-300 text-slate-700 text-xs font-black">
                    {act.gradeBadge}
                  </span>
                )}

                <div
                  className={`w-16 h-2 rounded-full bg-gradient-to-r ${act.accentBg} mb-4 opacity-85 group-hover:w-24 transition-all`}
                />
                <div className="text-6xl mb-4 transform group-hover:scale-110 transition-transform duration-200">
                  {act.icon}
                </div>
                <h2 className="text-xl font-black text-slate-800 group-hover:text-blue-600 transition-colors">
                  {act.title}
                </h2>
                {act.subtitle && (
                  <p className="mt-1.5 text-sm font-bold text-slate-500">{act.subtitle}</p>
                )}
              </button>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
