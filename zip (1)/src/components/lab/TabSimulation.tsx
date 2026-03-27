import React, { useState, useEffect, useRef } from 'react';
import { SACIDS, SBASES, SINDS, PC, PX } from '../../data';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

interface TabSimulationProps {
  onNext: () => void;
  onBack: () => void;
}

export default function TabSimulation({ onNext, onBack }: TabSimulationProps) {
  const [sAi, setSAi] = useState(0);
  const [sBi, setSBi] = useState(0);
  const [sIi, setSIi] = useState(0);
  const [sVol, setSVol] = useState(0);
  const [sDripping, setSDripping] = useState(false);
  const [sEqD, setSEqD] = useState(false);
  const [sLog, setSLog] = useState<any[]>([]);
  const [chartData, setChartData] = useState<{ labels: string[], data: number[] }>({ labels: [], data: [] });

  const dripInterval = useRef<NodeJS.Timeout | null>(null);
  const dripSound = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    dripSound.current = new Audio('https://assets.mixkit.co/active_storage/sfx/2442/2442-preview.mp3');
    dripSound.current.volume = 0.3;
  }, []);

  const calcPH = (vol: number, acid: any, base: any) => {
    const Va = 0.025, Vb = vol / 1000, na = acid.c * Va, nb = base.c * Vb, Vt = Va + Vb;
    let ph;
    if (vol === 0) {
      ph = acid.st ? -Math.log10(acid.c) : -Math.log10(Math.sqrt(1e-5 * acid.c));
    } else if (nb < na - 1e-9) {
      const ex = na - nb;
      ph = acid.st ? -Math.log10(ex / Vt) : Math.max(2, -Math.log10(Math.sqrt(1e-5 * ex / Vt)));
    } else if (Math.abs(nb - na) < 1e-8) {
      ph = (acid.st && base.st) ? 7 : acid.st ? 5.5 : base.st ? 8.5 : 7;
    } else {
      const ex = nb - na;
      const poh = base.st ? -Math.log10(ex / Vt) : Math.max(2, -Math.log10(Math.sqrt(1.8e-5 * ex / Vt)));
      ph = 14 - poh;
    }
    return Math.max(0, Math.min(14, parseFloat(ph.toFixed(2))));
  };

  const eqVol = (a: any, b: any) => (a.c * 0.025 / b.c) * 1000;

  const a = SACIDS[sAi];
  const b = SBASES[sBi];
  const ph = calcPH(sVol, a, b);
  const idx = Math.min(14, Math.max(0, Math.round(ph)));
  const phC = PC[idx];
  const cls = PX[idx];
  const ind = SINDS[sIi].g(ph);

  const na = a.c * 0.025;
  const nb = b.c * (sVol / 1000);
  const isEq = Math.abs(nb - na) < na * 0.06 && sVol > 0;

  useEffect(() => {
    if (!sEqD && isEq) {
      setSEqD(true);
    }
  }, [isEq, sEqD]);

  useEffect(() => {
    // Initial chart data
    setChartData({ labels: ['0.0'], data: [calcPH(0, a, b)] });
  }, [sAi, sBi]);

  const addLog = (vol: number, currentPh: number, currentCls: string, currentEq: boolean) => {
    setSLog(prev => [{ v: vol.toFixed(1), ph: currentPh.toFixed(2), cls: currentCls, eq: currentEq }, ...prev]);
    setChartData(prev => ({
      labels: [...prev.labels, vol.toFixed(1)],
      data: [...prev.data, parseFloat(currentPh.toFixed(2))]
    }));
    
    // Play drip sound
    if (dripSound.current) {
      dripSound.current.currentTime = 0;
      dripSound.current.play().catch(e => console.log('Audio play failed:', e));
    }
  };

  const startDrip = () => {
    if (sDripping) return;
    setSDripping(true);
    dripInterval.current = setInterval(() => {
      setSVol(prev => {
        if (prev >= 50) {
          stopDrip();
          return prev;
        }
        const nextVol = Math.round((prev + 0.5) * 10) / 10;
        const nextPh = calcPH(nextVol, a, b);
        const nextIdx = Math.min(14, Math.max(0, Math.round(nextPh)));
        const nextEq = Math.abs(b.c * (nextVol / 1000) - a.c * 0.025) < (a.c * 0.025) * 0.06 && nextVol > 0;
        
        addLog(nextVol, nextPh, PX[nextIdx], nextEq);
        return nextVol;
      });
    }, 280);
  };

  const stopDrip = () => {
    setSDripping(false);
    if (dripInterval.current) {
      clearInterval(dripInterval.current);
      dripInterval.current = null;
    }
  };

  const simAuto = () => {
    stopDrip();
    const targetVol = Math.min(50, parseFloat((eqVol(a, b) + Math.random() * 0.3 - 0.15).toFixed(1)));
    setSVol(targetVol);
    const nextPh = calcPH(targetVol, a, b);
    const nextIdx = Math.min(14, Math.max(0, Math.round(nextPh)));
    const nextEq = Math.abs(b.c * (targetVol / 1000) - a.c * 0.025) < (a.c * 0.025) * 0.06 && targetVol > 0;
    addLog(targetVol, nextPh, PX[nextIdx], nextEq);
  };

  const resetSim = () => {
    stopDrip();
    setSVol(0);
    setSEqD(false);
    setSLog([]);
    setChartData({ labels: ['0.0'], data: [calcPH(0, a, b)] });
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    animation: { duration: 0 },
    plugins: { legend: { display: false } },
    scales: {
      x: { title: { display: true, text: 'Volume Basa (mL)' } },
      y: { min: 0, max: 14, title: { display: true, text: 'pH' } }
    }
  };

  const chartDataObj = {
    labels: chartData.labels,
    datasets: [{
      data: chartData.data,
      borderColor: '#6366f1',
      backgroundColor: 'rgba(99,102,241,0.08)',
      borderWidth: 2.2,
      pointRadius: 2,
      tension: 0.35,
      fill: true
    }]
  };

  return (
    <div className="flex flex-col xl:flex-row gap-5 items-start animate-fade-in">
      <div className="w-full xl:w-[250px] flex-shrink-0 bg-white rounded-2xl border border-slate-100 shadow-sm p-5 flex flex-col items-center gap-3 order-2 xl:order-none">
        <div className="w-full flex items-center justify-between">
          <p className="font-black text-slate-700 text-sm">⚗️ Simulasi Titrasi</p>
          <button onClick={resetSim} className="px-2.5 py-1.5 rounded-lg border border-slate-200 font-black text-slate-500 text-xs hover:bg-slate-50">Reset</button>
        </div>
        
        <div className="bg-slate-900 rounded-xl p-3 w-full flex flex-col items-center gap-1 shadow-inner border border-slate-800">
          <div className="text-[10px] font-black tracking-widest text-slate-400 uppercase">pH Meter</div>
          <div className="text-4xl font-black tabular-nums transition-colors duration-300" style={{ color: phC }}>{ph.toFixed(2)}</div>
        </div>

        <div className="relative w-[170px] h-[285px] shrink-0">
          <svg viewBox="0 0 170 285" xmlns="http://www.w3.org/2000/svg" width="170" height="285">
            <rect x="25" y="0" width="5" height="280" rx="2" fill="#475569"/>
            <rect x="4" y="273" width="72" height="7" rx="3" fill="#334155"/>
            <rect x="20" y="23" width="15" height="9" rx="2" fill="#64748b"/>
            <line x1="84" y1="0" x2="84" y2="14" stroke="#64748b" strokeWidth="3"/>
            <rect x="74" y="11" width="20" height="7" rx="2" fill="#64748b"/>
            
            {/* Buret */}
            <rect x="75" y="18" width="18" height="118" rx="3" fill="#dbeafe" stroke="#93c5fd" strokeWidth="1.5"/>
            <clipPath id="sbc"><rect x="76" y="19" width="16" height="116" rx="2"/></clipPath>
            <rect x="76" y="19" width="16" height={Math.max(0, (1 - sVol / 50) * 92)} clipPath="url(#sbc)" fill={phC} style={{ transition: 'height 0.5s, fill 0.5s' }}/>
            
            {/* Buret markings */}
            <line x1="75" y1="44" x2="68" y2="44" stroke="#93c5fd" strokeWidth="1"/>
            <line x1="75" y1="76" x2="68" y2="76" stroke="#93c5fd" strokeWidth="1"/>
            <line x1="75" y1="108" x2="68" y2="108" stroke="#93c5fd" strokeWidth="1"/>
            
            {/* Stopcock */}
            <rect x="80" y="137" width="9" height="6" rx="2" fill="#94a3b8"/>
            <rect x="82" y="143" width="4" height="17" rx="2" fill="#94a3b8"/>
            
            {/* Erlenmeyer */}
            <path d="M60 172 L60 205 L30 270 L138 270 L108 205 L108 172 Z" fill="none" stroke="#94a3b8" strokeWidth="2.5" strokeLinejoin="round"/>
            <clipPath id="sfc"><path d="M60 172 L60 205 L30 270 L138 270 L108 205 L108 172 Z"/></clipPath>
            <rect x="24" y={232 - Math.min(22, sVol * 0.44)} width="118" height="55" clipPath="url(#sfc)" fill={ind.b === '#f1f5f9' ? '#e8eef4' : ind.b} style={{ transition: 'fill 0.5s, y 0.5s' }}/>
            <rect x="54" y="167" width="58" height="7" rx="3" fill="#cbd5e1" stroke="#94a3b8" strokeWidth="1.5"/>
          </svg>
          {sDripping && (
            <div className="absolute left-[82px] top-[159px] w-[6px] h-[9px] rounded-full animate-drip" style={{ background: phC }}></div>
          )}
        </div>

        <button
          onPointerDown={startDrip}
          onPointerUp={stopDrip}
          onPointerLeave={stopDrip}
          className={`w-full py-3 rounded-xl text-white font-black text-xs shadow active:scale-95 select-none transition-colors ${sDripping ? 'bg-violet-600' : 'bg-indigo-600'}`}
        >
          💧 Tahan untuk Menetes
        </button>
        <button onClick={simAuto} className="w-full py-2.5 rounded-xl bg-slate-100 text-slate-600 font-black text-xs hover:bg-slate-200">
          ⚡ Otomatis ke Ekuivalen
        </button>

        <div className="grid grid-cols-2 gap-2 w-full pt-2 border-t border-slate-100 text-center">
          <div><p className="text-[8px] font-black text-slate-400 uppercase">Volume</p><p className="font-black text-indigo-600">{sVol.toFixed(1)} mL</p></div>
          <div><p className="text-[8px] font-black text-slate-400 uppercase">Status</p><p className="font-black text-slate-700">{cls}</p></div>
        </div>
      </div>

      <div className="contents xl:flex xl:flex-1 xl:flex-col xl:gap-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 order-1 xl:order-none w-full">
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-4">
            <label className="block text-[9px] font-black text-slate-400 uppercase mb-2">Asam (Erlenmeyer)</label>
            <div className="flex flex-col gap-1.5">
              {SACIDS.map((ac, i) => (
                <button key={i} onClick={() => { setSAi(i); resetSim(); }} className={`px-3 py-2 rounded-xl border-2 font-bold text-xs transition-colors ${sAi === i ? 'bg-blue-600 text-white border-blue-600' : 'bg-white text-slate-600 border-slate-200 hover:border-blue-300'}`}>
                  {ac.l}
                </button>
              ))}
            </div>
          </div>
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-4">
            <label className="block text-[9px] font-black text-slate-400 uppercase mb-2">Basa (Buret)</label>
            <div className="flex flex-col gap-1.5">
              {SBASES.map((bs, i) => (
                <button key={i} onClick={() => { setSBi(i); resetSim(); }} className={`px-3 py-2 rounded-xl border-2 font-bold text-xs transition-colors ${sBi === i ? 'bg-blue-600 text-white border-blue-600' : 'bg-white text-slate-600 border-slate-200 hover:border-blue-300'}`}>
                  {bs.l}
                </button>
              ))}
            </div>
          </div>
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-4">
            <label className="block text-[9px] font-black text-slate-400 uppercase mb-2">Indikator</label>
            <div className="flex flex-col gap-1.5">
              {SINDS.map((ind, i) => (
                <button key={i} onClick={() => setSIi(i)} className={`px-3 py-2 rounded-xl border-2 font-bold text-xs transition-colors ${sIi === i ? 'bg-blue-600 text-white border-blue-600' : 'bg-white text-slate-600 border-slate-200 hover:border-blue-300'}`}>
                  {ind.l}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-2 mt-2 pt-2 border-t border-slate-100">
              <div className="w-7 h-7 rounded-lg transition-all duration-300" style={{ background: ind.b, border: ind.d ? '2px dashed #cbd5e1' : '2px solid transparent' }}></div>
              <p className="font-black text-slate-700 text-xs">{ind.n}</p>
            </div>
          </div>
        </div>

        {sEqD && (
          <div className="bg-emerald-50 border-2 border-emerald-400 rounded-2xl p-3 text-center animate-pop-in order-3 xl:order-none w-full">
            <p className="text-xl">🎉</p><p className="font-black text-emerald-700 text-sm">Titik Ekuivalen Tercapai!</p>
            <p className="text-xs text-emerald-600 font-bold mt-0.5">V: {sVol.toFixed(1)} mL | pH: {ph.toFixed(2)}</p>
          </div>
        )}

        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 order-4 xl:order-none w-full">
          <div className="flex items-center justify-between mb-2">
            <div><h3 className="font-black text-slate-800 text-sm">📈 Kurva Titrasi Real-time</h3><p className="text-[10px] text-slate-400 font-bold">pH vs Volume Basa</p></div>
            {isEq && <div className="bg-emerald-100 text-emerald-700 font-black text-[10px] px-2 py-0.5 rounded-full border border-emerald-200">✓ Ekuivalen</div>}
          </div>
          <div className="h-[200px] w-full">
            <Line data={chartDataObj} options={chartOptions as any} />
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 order-5 xl:order-none w-full">
          <div className="flex items-center justify-between mb-2">
            <div><h3 className="font-black text-slate-800 text-sm">📋 Log Eksperimen</h3></div>
            <button onClick={() => { setSLog([]); setChartData({ labels: ['0.0'], data: [calcPH(0, a, b)] }); }} className="text-[10px] font-black text-slate-400 hover:text-red-500">Hapus</button>
          </div>
          <div className="grid grid-cols-3 gap-4 bg-slate-100 rounded-lg mb-1 p-2">
            <span className="text-[10px] font-black text-slate-500 uppercase">V. Basa (mL)</span>
            <span className="text-[10px] font-black text-slate-500 uppercase">pH</span>
            <span className="text-[10px] font-black text-slate-500 uppercase">Status</span>
          </div>
          <div className="max-h-40 overflow-y-auto flex flex-col gap-1">
            {sLog.length === 0 ? (
              <p className="text-center text-slate-400 font-bold text-xs py-3">Belum ada data — mulai menetes!</p>
            ) : (
              sLog.map((log, i) => (
                <div key={i} className={`grid grid-cols-3 gap-4 p-2 rounded-md text-xs font-bold ${log.eq ? 'bg-emerald-50 text-emerald-700' : i % 2 === 0 ? 'bg-white' : 'bg-slate-50'}`}>
                  <span className="text-blue-600">{log.v} mL</span>
                  <span className={log.eq ? 'text-emerald-600' : 'text-slate-700'}>{log.ph} {log.eq && '⭐'}</span>
                  <span className="text-slate-500">{log.cls}</span>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="flex gap-3 order-6 xl:order-none w-full">
          <button onClick={onBack} className="flex-1 py-3 rounded-xl border-2 border-slate-200 font-black text-slate-500 text-sm hover:bg-slate-50">← Indikator</button>
          <button onClick={onNext} className="flex-1 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 text-white font-black text-sm shadow hover:opacity-90">🏆 Tantangan →</button>
        </div>
      </div>
    </div>
  );
}
