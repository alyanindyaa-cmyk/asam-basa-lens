import React from 'react';

interface IntroProps {
  onStart: () => void;
}

export default function Intro({ onStart }: IntroProps) {
  return (
    <section className="min-h-screen flex items-center justify-center p-6 relative overflow-hidden bg-slate-900 text-white">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40vw] h-[40vw] bg-blue-600/20 rounded-full blur-[100px] animate-pulse"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40vw] h-[40vw] bg-purple-600/20 rounded-full blur-[100px] animate-pulse" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150vw] h-[150vw] border-[1px] rounded-full animate-spin-slow border-white/5"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120vw] h-[120vw] border-[1px] rounded-full animate-spin-rev border-white/5"></div>
      </div>

      <div className="relative z-10 text-center max-w-4xl px-4 animate-fade-in">
        <div className="mb-10 inline-block relative">
          <div className="absolute inset-0 bg-gradient-to-tr from-blue-500 to-purple-500 blur-[40px] opacity-50 animate-pulse rounded-full"></div>
          <div className="relative w-32 h-32 bg-slate-800/50 backdrop-blur-xl border border-white/10 rounded-3xl flex items-center justify-center text-6xl shadow-2xl animate-float">
            🧪
          </div>
        </div>

        <div className="space-y-6">
          <p className="text-blue-400 font-bold uppercase tracking-[0.3em] text-sm">Media Pembelajaran Interaktif</p>
          <h1 className="text-5xl md:text-7xl font-black tracking-tight leading-tight">
            <span
              className="inline-block"
              style={{
                background: 'linear-gradient(135deg, #60a5fa, #c084fc, #f472b6)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              Literasi Sains: Asam & Basa
            </span>
          </h1>
          <p className="text-lg md:text-xl font-medium max-w-2xl mx-auto leading-relaxed text-slate-300">
            Tingkatkan kemampuan literasi sainsmu melalui eksplorasi interaktif, simulasi laboratorium, dan tantangan berbasis PISA.
          </p>
          <div className="pt-8">
            <button
              onClick={onStart}
              className="group relative px-10 py-5 bg-white text-slate-900 rounded-full font-black text-xl shadow-[0_0_40px_rgba(255,255,255,0.3)] hover:-translate-y-1 hover:shadow-[0_0_60px_rgba(255,255,255,0.5)] transition-all active:scale-95 inline-flex items-center gap-4 overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-blue-100 to-purple-100 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <span className="relative z-10">Mulai Petualangan Sains</span>
              <span className="relative z-10 w-10 h-10 bg-slate-900 text-white rounded-full flex items-center justify-center group-hover:rotate-12 transition-transform">🚀</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
