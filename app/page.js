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
    <div className="h-screen w-screen bg-[#1c1d36] text-slate-800 font-sans flex flex-col items-center justify-between p-3 md:p-6 relative overflow-hidden select-none">
      
      {/* 1. Base Static Background Image Layer */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat pointer-events-none"
        style={{ backgroundImage: "url('/winter-bg.jpg')" }}
      />

      {/* 2. Pure CSS Lightweight Particle Snow Animation Layer */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden font-serif select-none opacity-80">
        {/* Large drifting slow flakes */}
        <div className="absolute top-[-10%] left-[10%] animate-[bounce_12s_infinite_linear] text-white/40 text-xl text-shadow-sm select-none">❄</div>
        <div className="absolute top-[-10%] left-[30%] animate-[bounce_16s_infinite_linear] text-white/30 text-2xl text-shadow-sm delay-700 select-none">❅</div>
        <div className="absolute top-[-10%] left-[60%] animate-[bounce_14s_infinite_linear] text-white/50 text-xl text-shadow-sm delay-2000 select-none">❆</div>
        <div className="absolute top-[-10%] left-[85%] animate-[bounce_18s_infinite_linear] text-white/30 text-3xl text-shadow-sm delay-1000 select-none">❄</div>
        
        {/* Tiny, fast fluttering micro-flakes */}
        <div className="absolute top-[-5%] left-[20%] animate-[pulse_6s_infinite_linear] text-white/40 text-sm select-none">.</div>
        <div className="absolute top-[-5%] left-[45%] animate-[pulse_8s_infinite_linear] text-white/60 text-xs select-none">.</div>
        <div className="absolute top-[-5%] left-[75%] animate-[pulse_7s_infinite_linear] text-white/50 text-sm select-none">.</div>
        <div className="absolute top-[-5%] left-[90%] animate-[pulse_9s_infinite_linear] text-white/40 text-xs select-none">.</div>
      </div>

      {/* High-contrast gradient protection overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-white/20 via-transparent to-[#1c1d36]/10 pointer-events-none z-0" />

      {/* 3. Main Interactive App Blocks */}
      <header className="max-w-xl w-full text-center mt-2 md:mt-4 z-10 flex flex-col items-center">
        <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-white/90 border border-blue-200 text-blue-700 text-[10px] md:text-xs font-bold uppercase tracking-wider mb-2 shadow-md">
          ❄️ North American Snow Network
        </div>
        <h1 className="text-4xl md:text-6xl font-black text-slate-950 mb-1 tracking-tight drop-shadow-[0_2px_6px_rgba(255,255,255,1)]">
          Snow <span className="text-blue-600 drop-shadow-[0_2px_6px_rgba(255,255,255,1)]">Predictor</span>
        </h1>
        <p className="text-slate-950 text-xs md:text-sm max-w-xs mx-auto leading-relaxed font-extrabold bg-white/70 px-3 py-1.5 rounded-xl border border-white/40 shadow-sm">
          Real-time accumulation tracking and automated school cancellation indices for USA & Canada.
        </p>
      </header>

      <main className="max-w-sm w-full bg-white/85 border border-white/60 rounded-2xl p-5 shadow-2xl space-y-4 z-10 relative">
        <form onSubmit={handleSearch} className="space-y-3">
          <div>
            <label className="block text-[10px] md:text-xs font-black uppercase tracking-widest text-blue-900 mb-2">
              Enter City Name or ZIP/Postal Code
            </label>
            <div className="flex gap-2">
              <input 
                type="text" 
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="e.g. Buffalo or Toronto" 
                className="w-full px-3 py-2.5 rounded-xl bg-white text-slate-950 border border-blue-200 shadow-inner focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600/10 transition placeholder-slate-400 text-xs md:text-sm font-bold"
              />
              <button 
                type="submit"
                className="bg-blue-600 hover:bg-blue-500 text-white px-5 py-2.5 rounded-xl font-black text-xs md:text-sm transition shadow-md shadow-blue-600/30 active:scale-95 whitespace-nowrap"
              >
                Check
              </button>
            </div>
          </div>
        </form>

        <div className="text-[10px] text-slate-700 text-center leading-relaxed px-1 border-t border-slate-200/60 pt-3 font-bold">
          Multi-model localized analysis across satellite warning systems and regional roadway grids.
        </div>
      </main>

      <footer className="w-full max-w-xl mb-2 md:mb-4 z-10">
        <div className="w-full h-20 md:h-24 bg-white/95 rounded-xl flex items-center justify-center border border-dashed border-blue-300 text-blue-900 text-xs tracking-widest font-black shadow-lg">
          [STICKY HIGH-RPM DISPLAY AD ADVERTISEMENT]
        </div>
      </footer>

    </div>
  );
}
