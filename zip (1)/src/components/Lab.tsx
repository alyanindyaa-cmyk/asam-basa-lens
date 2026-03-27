import React, { useState } from 'react';
import TabPH from './lab/TabPH';
import TabIndicator from './lab/TabIndicator';
import TabSimulation from './lab/TabSimulation';
import TabChallenge from './lab/TabChallenge';

interface LabProps {
  onNavigate: (module: string) => void;
  onShowToast: (msg: string) => void;
}

export default function Lab({ onNavigate, onShowToast }: LabProps) {
  const [activeTab, setActiveTab] = useState(1);

  return (
    <div className="pt-20 pb-20 px-4 md:px-5 max-w-7xl mx-auto animate-fade-in">
      <div className="mb-5 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="w-8 h-8 rounded-lg bg-indigo-600 text-white flex items-center justify-center font-black text-sm">03</span>
            <h1 className="text-2xl font-black tracking-tighter text-slate-800">Lab Interaktif</h1>
          </div>
          <p className="text-slate-500 font-bold text-sm">Eksplorasi pH · Indikator · Simulasi · Tantangan</p>
        </div>
        <div className="flex gap-1.5 bg-slate-100 p-1.5 rounded-full w-fit flex-wrap">
          {[
            { id: 1, label: '📏 Skala pH' },
            { id: 2, label: '🔬 Indikator' },
            { id: 3, label: '⚗️ Simulasi' },
            { id: 4, label: '🏆 Tantangan' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 rounded-full font-extrabold text-[0.78rem] cursor-pointer transition-all border-none ${
                activeTab === tab.id
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'bg-slate-200 text-slate-500 hover:bg-slate-300'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {activeTab === 1 && <TabPH onNext={() => setActiveTab(2)} onBack={() => onNavigate('dashboard')} />}
      {activeTab === 2 && <TabIndicator onNext={() => setActiveTab(3)} onBack={() => setActiveTab(1)} />}
      {activeTab === 3 && <TabSimulation onNext={() => setActiveTab(4)} onBack={() => setActiveTab(2)} />}
      {activeTab === 4 && <TabChallenge onBack={() => setActiveTab(3)} onShowToast={onShowToast} onNavigate={onNavigate} />}
    </div>
  );
}
