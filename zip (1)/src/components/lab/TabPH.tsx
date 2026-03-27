import React, { useState } from 'react';
import { SUBSTANCES, PC, PX } from '../../data';
import { Info } from 'lucide-react';

interface TabPHProps {
  onNext: () => void;
  onBack: () => void;
}

export default function TabPH({ onNext, onBack }: TabPHProps) {
  const [selectedSubstance, setSelectedSubstance] = useState<typeof SUBSTANCES[0] | null>(null);

  return (
    <div className="animate-fade-in relative">
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 md:p-8">
        <h2 className="text-xl font-black text-center text-slate-800 mb-1">The pH Scale</h2>
        <p className="text-center text-slate-500 font-bold text-sm mb-8 flex items-center justify-center gap-2">
          <Info size={16} className="text-blue-500" />
          Klik pada ikon zat untuk melihat detail informasi.
        </p>
        
        <div className="overflow-x-auto no-scrollbar pb-2">
          <div className="min-w-[820px] mx-auto flex flex-col px-4">
            <div className="relative h-48 w-full">
              {SUBSTANCES.map((s, i) => {
                const p = (i / 15) * 100 + (100 / 15 / 2);
                const hi = i % 2 === 0;
                return (
                  <div 
                    key={s.id} 
                    className="absolute bottom-0 flex flex-col items-center cursor-pointer -translate-x-1/2 hover:z-20 group" 
                    style={{ left: `${p}%` }}
                    onClick={() => setSelectedSubstance(s)}
                  >
                    <div className="text-[10px] font-bold text-slate-700 mb-1 text-center leading-tight w-[60px]">{s.name}</div>
                    <div className="w-11 h-11 rounded-full flex items-center justify-center text-lg shadow-md transition-transform group-hover:scale-110 relative z-10" style={{ background: s.color }}>
                      <span>{s.icon}</span>
                      <div className="absolute -top-1 -right-1 w-4 h-4 bg-white rounded-full shadow flex items-center justify-center text-[10px] font-black text-slate-800 opacity-0 group-hover:opacity-100 transition-opacity border border-slate-200">
                        i
                      </div>
                    </div>
                    <div className="w-[3px] rounded-sm transition-all" style={{ height: hi ? '80px' : '35px', background: s.color }}></div>
                  </div>
                );
              })}
            </div>
            <div className="flex w-full h-12 rounded-lg overflow-hidden shadow border border-slate-200">
              {SUBSTANCES.map((s, i) => (
                <div key={i} className="flex-1 flex items-center justify-center text-white font-extrabold text-base" style={{ background: s.color }}>
                  {i}
                </div>
              ))}
            </div>
            <div className="flex justify-between mt-3 font-black text-sm text-slate-700 uppercase tracking-widest px-1">
              <span className="text-red-500">ACIDIC</span><span>NEUTRAL</span><span className="text-blue-600">ALKALINE</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8">
          <div className="bg-red-50 border border-red-100 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-2"><span className="w-6 h-6 bg-red-500 rounded-md flex items-center justify-center text-white font-black text-xs">A</span><span className="font-black text-red-700">Asam (pH &lt; 7)</span></div>
            <p className="text-xs text-red-600 font-bold leading-relaxed">Semakin ke kiri, sifat asam semakin kuat karena konsentrasi H⁺ semakin tinggi.</p>
          </div>
          <div className="bg-emerald-50 border border-emerald-100 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-2"><span className="w-6 h-6 bg-emerald-500 rounded-md flex items-center justify-center text-white font-black text-xs">N</span><span className="font-black text-emerald-700">Netral (pH = 7)</span></div>
            <p className="text-xs text-emerald-600 font-bold leading-relaxed">Kondisi seimbang di mana konsentrasi ion H⁺ sama dengan ion OH⁻.</p>
          </div>
          <div className="bg-blue-50 border border-blue-100 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-2"><span className="w-6 h-6 bg-blue-500 rounded-md flex items-center justify-center text-white font-black text-xs">B</span><span className="font-black text-blue-700">Basa (pH &gt; 7)</span></div>
            <p className="text-xs text-blue-600 font-bold leading-relaxed">Semakin ke kanan, sifat basa semakin kuat karena konsentrasi OH⁻ semakin tinggi.</p>
          </div>
        </div>

        <div className="flex justify-between mt-8">
          <button onClick={onBack} className="px-6 py-3 rounded-xl border-2 border-slate-200 font-black text-slate-500 hover:bg-slate-50 text-sm">← Kembali</button>
          <button onClick={onNext} className="px-6 py-3 rounded-xl bg-indigo-600 text-white font-black text-sm shadow hover:-translate-y-0.5 transition-all">🔬 Indikator →</button>
        </div>
      </div>

      {/* Modal Detail Zat */}
      {selectedSubstance && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-fade-in" onClick={() => setSelectedSubstance(null)}>
          <div 
            className="bg-white rounded-3xl shadow-2xl max-w-md w-full overflow-hidden animate-scale-in border border-slate-100"
            onClick={e => e.stopPropagation()}
          >
            <div className="h-32 flex items-center justify-center relative" style={{ background: selectedSubstance.color }}>
              <div className="absolute inset-0 bg-black/10"></div>
              <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center text-4xl shadow-lg relative z-10 border-4 border-white">
                {selectedSubstance.icon}
              </div>
              <button 
                onClick={() => setSelectedSubstance(null)}
                className="absolute top-4 right-4 w-8 h-8 bg-black/20 hover:bg-black/40 text-white rounded-full flex items-center justify-center transition-colors"
              >
                ✕
              </button>
            </div>
            
            <div className="p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-2xl font-black text-slate-800">{selectedSubstance.name}</h3>
                  <div className="text-sm font-bold text-slate-400 mt-1 uppercase tracking-wider">{selectedSubstance.formula}</div>
                </div>
                <div className="flex flex-col items-end">
                  <div className="text-3xl font-black" style={{ color: selectedSubstance.color }}>pH {selectedSubstance.ph}</div>
                  <div className="text-[10px] font-black uppercase tracking-widest px-2 py-1 rounded-md mt-1" style={{ background: `${selectedSubstance.color}20`, color: selectedSubstance.color }}>
                    {PX[selectedSubstance.ph]}
                  </div>
                </div>
              </div>
              
              <div className="space-y-4">
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                  <div className="text-xs font-black text-slate-400 uppercase tracking-wider mb-1">Karakteristik</div>
                  <p className="text-sm font-medium text-slate-700 leading-relaxed">{selectedSubstance.desc}</p>
                </div>
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                  <div className="text-xs font-black text-slate-400 uppercase tracking-wider mb-1">Penggunaan Sehari-hari</div>
                  <p className="text-sm font-medium text-slate-700 leading-relaxed">{selectedSubstance.usage}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
