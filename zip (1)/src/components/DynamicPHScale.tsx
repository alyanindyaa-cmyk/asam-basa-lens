import React, { useState } from 'react';

const PH_COLORS = ['#e81c24','#f05a28','#f7941d','#fbc00e','#fff200','#d9e021','#8cc63f','#00a651','#00a99d','#0072bc','#2e3192','#662d91','#92278f','#b05b9e','#c373a8'];
const PH_LABELS = ['Asam Sangat Kuat','Asam Kuat','Asam Kuat','Asam Lemah','Asam Lemah','Asam Lemah','Asam Lemah','Netral','Basa Lemah','Basa Lemah','Basa Lemah','Basa Lemah','Basa Kuat','Basa Kuat','Basa Sangat Kuat'];

export const DynamicPHScale = () => {
  const [ph, setPh] = useState(7);

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-6 my-5 shadow-sm">
      <p className="font-sans font-black text-slate-700 text-center mb-1">Eksplorasi Skala pH</p>
      <p className="text-xs text-slate-400 text-center mb-5 font-sans">Geser slider untuk melihat nilai pH!</p>
      
      <div className="flex flex-col items-center gap-4">
        <input 
          type="range" 
          min="0" 
          max="14" 
          step="1" 
          value={ph} 
          onChange={(e) => setPh(parseInt(e.target.value))}
          className="w-full max-w-xs h-2 rounded-full appearance-none cursor-pointer outline-none"
          style={{ background: 'linear-gradient(to right,#e81c24,#f05a28,#f7941d,#fbc00e,#fff200,#d9e021,#8cc63f,#00a651,#00a99d,#0072bc,#2e3192,#662d91,#92278f,#b05b9e,#c373a8)' }}
        />
        
        <div className="flex justify-between w-full max-w-xs font-sans text-[10px] font-black text-slate-400 px-1">
          <span className="text-red-500">0</span>
          <span>7</span>
          <span className="text-blue-500">14</span>
        </div>
        
        <div 
          className="w-24 h-24 rounded-full flex items-center justify-center font-sans text-4xl font-black text-white shadow-lg transition-colors duration-300 mt-2"
          style={{ backgroundColor: PH_COLORS[ph] }}
        >
          {ph}
        </div>
        
        <div className="font-sans font-black text-slate-700 text-sm">
          {PH_LABELS[ph]}
        </div>
      </div>
    </div>
  );
};
