'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function Home() {
  const [query, setQuery] = useState('');
  const router = useRouter();

  const handleSearch = (e) => {
    e.preventDefault();
    if (!query.trim()) return;
    const formattedCity = query.trim().toLowerCase().replace(/\s+/g, '-');
    router.push(`/predict/us/local/${formattedCity}`);
  };

  return (
    // Sets the beautiful winter image as the full screen background
    <div 
      className="min-h-screen bg-cover bg-center text-slate-800 font-sans flex flex-col items-center justify-between p-4 md:p-8 relative overflow-hidden"
      style={{ backgroundImage: "url('/winter-bg.jpg')" }}
    >
      {/* Soft light overlay to make sure text stays 100% readable */}
      <div className="absolute inset-0 bg-white/20 backdrop-blur-[2px] pointer-events-none" />

      {/* 1. Header Layout */}
      <header className="max-w-2xl w-full text-center my-8 md:my-16 z-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/80 border border-blue-200 text-blue-600 text-xs font-bold uppercase tracking-wider mb-4 shadow-sm backdrop-blur-sm">
          ❄️ North American Snow Network
        </div>
        <h1 className="text-4xl md:text-6xl font-black text-slate-900 mb-4 tracking-tight leading-tight drop-shadow-sm">
          Snow <span className="text-blue-600">Predictor</span>
        </h1>
        <p className="text-slate-700 text-sm md:text-base max-w-sm mx-auto leading-relaxed font-semibold">
          Real-time accumulation tracking and automated school cancellation indices for USA & Canada.
        </p>
      </header>

      {/* 2. Main Light Frosted Glass Container Module */}
      <main className="max-w-md w-full bg-white/40 backdrop-blur-xl border border-white/60 rounded-3xl p-6 md:p-8 shadow-2xl shadow-blue-900/10 space-y-6 z-10 relative">
        <form onSubmit={handleSearch} className="space-y-4">
          <div>
            <label className="block text-xs font-extrabold uppercase tracking-widest text-blue-800 mb-2.5">
              Enter City Name or ZIP/Postal Code
            </label>
            <div className="flex gap-2">
              <input 
                type="text" 
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="e.g. Buffalo or Toronto" 
                className="w-full px-4 py-3.5 rounded-xl bg-white/90 text-slate-900 border border-blue-100 shadow-inner focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition placeholder-slate-400 text-sm font-medium"
              />
              <button 
                type="submit"
                className="bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 text-white px-6 py-3.5 rounded-xl font-bold text-sm transition shadow-md shadow-blue-500/20 active:scale-95"
              >
                Check
              </button>
            </div>
          </div>
        </form>

        <div className="text-xs text-slate-500 text-center leading-relaxed px-2 border-t border-white/60 pt-4 font-semibold">
          Multi-model localized analysis across satellite warning systems and regional roadway grids.
        </div>
      </main>

      {/* 3. Ad Space Placeholder */}
      <footer className="w-full max-w-xl my-8 z-10">
        <div className="w-full h-24 bg-white/30 backdrop-blur-md rounded-2xl flex items-center justify-center border border-dashed border-blue-200/80 text-blue-500/70 text-xs tracking-widest font-mono shadow-sm">
          [STICKY HIGH-RPM DISPLAY AD ADVERTISEMENT]
        </div>
      </footer>

    </div>
  );
}
