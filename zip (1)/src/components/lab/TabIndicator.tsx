import React, { useState, useEffect } from 'react';
import { IND } from '../../data';

interface TabIndicatorProps {
  onNext: () => void;
  onBack: () => void;
}

export default function TabIndicator({ onNext, onBack }: TabIndicatorProps) {
  const [selectedInd, setSelectedInd] = useState(0);
  const [cScore, setCScore] = useState(0);
  const [cCor, setCCor] = useState(0);
  const [cWrg, setCWrg] = useState(0);
  const [cQ, setCQ] = useState(0);
  const [cTot] = useState(10);
  const [cCur, setCCur] = useState<any>(null);
  const [cAns, setCAns] = useState(false);
  const [cDone, setCDone] = useState(false);
  const [options, setOptions] = useState<number[]>([]);
  const [fbMsg, setFbMsg] = useState<{ ok: boolean; msg: string } | null>(null);

  const d = IND[selectedInd];

  useEffect(() => {
    startChal();
  }, []);

  const startChal = () => {
    setCScore(0); setCCor(0); setCWrg(0); setCQ(0); setCAns(false); setCDone(false);
    nxtQ(1, 0, 0, 0);
  };

  const nxtQ = (qNum: number, score: number, cor: number, wrg: number) => {
    if (qNum > cTot) {
      setCDone(true);
      return;
    }
    setCAns(false);
    setFbMsg(null);
    setCQ(qNum);
    
    const ii = Math.floor(Math.random() * IND.length);
    const ind = IND[ii];
    const ph = Math.floor(Math.random() * 15);
    setCCur({ ii, ind, ph });

    const opts = [ph, ...[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14].filter(p => p !== ph).sort(() => Math.random() - 0.5).slice(0, 3)].sort(() => Math.random() - 0.5);
    setOptions(opts);
  };

  const ansQ = (picked: number) => {
    if (cAns) return;
    setCAns(true);
    const cor = cCur.ph;
    const ok = picked === cor;
    
    let newScore = cScore;
    let newCor = cCor;
    let newWrg = cWrg;

    if (ok) {
      newScore += 10;
      newCor++;
    } else {
      newWrg++;
    }

    setCScore(newScore);
    setCCor(newCor);
    setCWrg(newWrg);

    setFbMsg({
      ok,
      msg: ok ? '✅ Benar! +10 poin' : `❌ Salah. pH ${cor} = ${cCur.ind.cn[cor]}.`
    });

    if (cQ === cTot) {
      setTimeout(() => setCDone(true), 1200);
    }
  };

  const renderSpec = () => {
    const rows: any[] = [];
    let cur: any = null;
    for (let i = 0; i <= 14; i++) {
      if (!cur || cur.color !== d.c[i]) {
        cur = { phs: [i], color: d.c[i], name: d.cn[i], interp: d.ip[i], cls: d.cl[i] };
        rows.push(cur);
      } else {
        cur.phs.push(i);
      }
    }

    return rows.map((r, i) => {
      const lbl = r.phs.length === 1 ? `pH ${r.phs[0]}` : `pH ${r.phs[0]}–${r.phs[r.phs.length - 1]}`;
      const cc = r.cls === 'ASAM' ? '#ef4444' : r.cls === 'BASA' ? '#3b82f6' : '#22c55e';
      const tr = r.color === '#f1f5f9';
      return (
        <div key={i} className={`flex items-center gap-2 p-1 rounded-md ${r.cls === 'NETRAL' ? 'bg-green-50' : ''}`}>
          <span className="w-[68px] text-[10px] font-extrabold text-slate-500 shrink-0">{lbl}</span>
          <div className="w-8 h-5 rounded-md shrink-0" style={{ background: r.color, border: tr ? '1.5px dashed #cbd5e1' : '1px solid rgba(0,0,0,0.06)' }}></div>
          <div className="flex-1 min-w-0">
            <span className="text-[11px] font-extrabold text-slate-800">{r.name}</span>
            <span className="text-[10px] text-slate-400 font-bold ml-1">— {r.interp}</span>
          </div>
          <span className="w-9 text-[9px] font-black shrink-0 text-right" style={{ color: cc }}>{r.cls}</span>
        </div>
      );
    });
  };

  return (
    <div className="flex flex-col xl:flex-row gap-5 items-start animate-fade-in">
      <div className="w-full xl:w-[385px] flex-shrink-0 flex flex-col gap-4">
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
          <h2 className="font-black text-slate-800 text-base mb-1">🔬 Spektrum Indikator</h2>
          <p className="text-xs text-slate-500 font-bold mb-4">Pilih indikator → lihat interpretasi warna per pH</p>
          <div className="grid grid-cols-3 gap-2 mb-4">
            {IND.map((ind, i) => (
              <div key={i} onClick={() => setSelectedInd(i)} className={`rounded-2xl border-2 p-3 cursor-pointer transition-all flex flex-col items-center gap-1.5 ${selectedInd === i ? 'border-blue-600 bg-blue-50' : 'border-slate-200 bg-white hover:border-indigo-300 hover:-translate-y-0.5'}`}>
                <div className="w-11 h-11 rounded-full shadow-md" style={{ background: ind.g }}></div>
                <span className="text-[10px] font-extrabold text-slate-700 text-center leading-tight">{ind.s}</span>
              </div>
            ))}
          </div>
          <div className="bg-slate-800 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-1.5"><span className="text-yellow-400">💡</span><span className="font-black text-white text-xs">{d.n}</span></div>
            <p className="text-slate-300 font-bold text-[11px] leading-relaxed">{d.info}</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
          <h3 className="font-black text-slate-700 text-sm mb-1">Spektrum Warna: {d.n}</h3>
          <p className="text-[10px] text-slate-400 font-bold mb-3">Interpretasi per zona pH</p>
          <div className="flex flex-col gap-0.5 mb-3">
            {renderSpec()}
          </div>
          <div className="flex gap-3 flex-wrap pt-3 border-t border-slate-100">
            <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded-full bg-red-400"></div><span className="text-[10px] font-black text-slate-500">Asam</span></div>
            <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded-full bg-emerald-400"></div><span className="text-[10px] font-black text-slate-500">Netral</span></div>
            <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded-full bg-blue-400"></div><span className="text-[10px] font-black text-slate-500">Basa</span></div>
            <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded-full border-2 border-dashed border-slate-300"></div><span className="text-[10px] font-black text-slate-500">Tak Berwarna</span></div>
          </div>
        </div>
      </div>

      <div className="flex-1 flex flex-col gap-4">
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="font-black text-slate-800 text-base">🎯 Tantangan Identifikasi</h2>
              <p className="text-xs text-slate-500 font-bold mt-0.5">Tebak range pH dari warna indikator!</p>
            </div>
            <div className="text-right">
              <p className="text-[9px] font-black text-slate-400 uppercase">Skor</p>
              <p className="font-black text-2xl text-indigo-600">{cScore}</p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3 mb-4">
            <div className="bg-indigo-50 rounded-xl p-3 text-center border border-indigo-100"><p className="text-[9px] font-black text-indigo-400 uppercase">Soal</p><p className="font-black text-xl text-indigo-700">{cQ}/{cTot}</p></div>
            <div className="bg-emerald-50 rounded-xl p-3 text-center border border-emerald-100"><p className="text-[9px] font-black text-emerald-400 uppercase">Benar</p><p className="font-black text-xl text-emerald-700">{cCor}</p></div>
            <div className="bg-red-50 rounded-xl p-3 text-center border border-red-100"><p className="text-[9px] font-black text-red-400 uppercase">Salah</p><p className="font-black text-xl text-red-500">{cWrg}</p></div>
          </div>

          {!cDone && cCur ? (
            <div>
              <div className="flex items-center gap-5 bg-slate-50 rounded-2xl p-4 border border-slate-100 mb-4">
                <div className="w-[76px] h-[76px] rounded-2xl shadow-lg border-4 shrink-0" style={{ background: cCur.ind.c[cCur.ph] === '#f1f5f9' ? '#e2e8f0' : cCur.ind.c[cCur.ph], borderColor: cCur.ind.c[cCur.ph] === '#f1f5f9' ? '#cbd5e1' : 'white', borderStyle: cCur.ind.c[cCur.ph] === '#f1f5f9' ? 'dashed' : 'solid' }}></div>
                <div>
                  <p className="text-[9px] font-black text-slate-400 uppercase mb-1">Indikator</p>
                  <p className="font-black text-slate-800 text-base">{cCur.ind.n}</p>
                  <p className="text-xs text-slate-500 font-bold mt-1">Warna ini menunjukkan range pH berapa?</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 mb-3">
                {options.map((p, i) => {
                  const isCor = p === cCur.ph;
                  let btnCls = "px-4 py-2.5 rounded-xl border-2 border-slate-200 bg-white font-extrabold text-sm text-slate-700 hover:border-indigo-300 transition-all";
                  if (cAns) {
                    if (isCor) btnCls = "px-4 py-2.5 rounded-xl border-2 border-emerald-500 bg-emerald-100 font-extrabold text-sm text-emerald-700";
                    else btnCls = "px-4 py-2.5 rounded-xl border-2 border-red-500 bg-red-100 font-extrabold text-sm text-red-700 opacity-50";
                  }
                  return (
                    <button key={i} disabled={cAns} onClick={() => ansQ(p)} className={btnCls}>
                      {p === 0 ? 'pH 0 (Asam Sangat Kuat)' : p <= 3 ? `pH ${p} (Asam Kuat)` : p <= 6 ? `pH ${p} (Asam Lemah)` : p === 7 ? 'pH 7 (Netral)' : p <= 10 ? `pH ${p} (Basa Lemah)` : `pH ${p} (Basa Kuat)`}
                    </button>
                  );
                })}
              </div>

              {fbMsg && (
                <div className={`rounded-xl p-3 text-center font-black text-sm mb-3 ${fbMsg.ok ? 'bg-emerald-50 border border-emerald-200 text-emerald-700' : 'bg-red-50 border border-red-200 text-red-700'}`}>
                  {fbMsg.msg}
                </div>
              )}

              {cAns && cQ < cTot && (
                <button onClick={() => nxtQ(cQ + 1, cScore, cCor, cWrg)} className="w-full py-3 rounded-xl bg-indigo-600 text-white font-black text-sm shadow animate-fade-in">
                  Soal Berikutnya →
                </button>
              )}
            </div>
          ) : (
            <div className="text-center py-5 animate-fade-in">
              <p className="text-4xl mb-3">🏅</p>
              <p className="font-black text-slate-800 text-xl mb-1">Tantangan Selesai!</p>
              <p className="text-slate-500 font-bold text-sm mb-6">
                Skor: {cScore}/100 ({Math.round((cCor / cTot) * 100)}%) — {Math.round((cCor / cTot) * 100) >= 90 ? '🌟 Luar biasa!' : Math.round((cCor / cTot) * 100) >= 70 ? '👍 Bagus!' : Math.round((cCor / cTot) * 100) >= 50 ? '📚 Cukup baik' : '💪 Terus berlatih!'}
              </p>
              <button onClick={startChal} className="px-6 py-3 rounded-xl bg-indigo-600 text-white font-black text-sm shadow hover:bg-indigo-700 transition-colors">
                🔄 Ulangi Tantangan
              </button>
            </div>
          )}
        </div>

        <div className="flex gap-3">
          <button onClick={onBack} className="flex-1 py-3 rounded-xl border-2 border-slate-200 font-black text-slate-500 text-sm hover:bg-slate-50">← Skala pH</button>
          <button onClick={onNext} className="flex-1 py-3 rounded-xl bg-indigo-600 text-white font-black text-sm shadow hover:bg-indigo-700">⚗️ Simulasi →</button>
        </div>
      </div>
    </div>
  );
}
