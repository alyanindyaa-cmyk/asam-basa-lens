import React from 'react';
import { GOALS } from '../data';

interface DashboardProps {
  onNavigate: (module: string) => void;
}

export default function Dashboard({ onNavigate }: DashboardProps) {
  return (
    <main className="pt-[76px] pb-20 px-4 md:px-6 animate-fade-in">
      <div className="grid grid-cols-1 xl:grid-cols-[1fr_2.2fr] gap-6 max-w-7xl mx-auto items-stretch">
        
        {/* LEFT SIDEBAR */}
        <div className="rounded-3xl p-6 shadow-xl flex flex-col border overflow-hidden relative bg-white border-slate-100">
          <div className="absolute top-0 right-0 w-48 h-48 bg-blue-50 rounded-full blur-[60px] -mr-24 -mt-24 opacity-50 pointer-events-none"></div>

          <div className="relative z-10">
            <h1 className="text-2xl md:text-3xl font-black leading-tight mb-6 tracking-tighter text-[#0f172a]">
              Pengantar Asam Basa
            </h1>

            <div className="p-5 rounded-3xl border-2 shadow-lg mb-8 relative overflow-hidden bg-blue-900 border-white/10">
              <div className="absolute top-3 right-3 text-white/5 text-5xl font-black select-none italic pointer-events-none">pH</div>
              <div className="flex flex-col gap-3 relative z-10">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-white/10 rounded-xl flex items-center justify-center text-lg animate-pulse">💡</div>
                  <span className="text-blue-300 font-black uppercase tracking-[0.2em] text-[9px]">Tahukah Kamu?</span>
                </div>
                <p className="text-blue-50 font-bold text-xs leading-relaxed italic">
                  "Istilah pH berasal dari kata 'potential of Hydrogen'. Skala ini bersifat logaritmik, artinya setiap perubahan satu unit pH mewakili perubahan <strong className="text-blue-200">sepuluh kali lipat</strong> dalam konsentrasi ion hidrogen."
                </p>
                <div className="h-1 w-24 bg-gradient-to-r from-blue-400 via-red-400 to-transparent rounded-full"></div>
              </div>
            </div>

            <h2 className="text-lg font-black mb-5 flex items-center gap-3 text-slate-800">
              <span className="w-8 h-8 bg-blue-600 text-white rounded-xl flex items-center justify-center shadow-md shadow-blue-200 text-xs">✓</span>
              Misi Pembelajaranmu
            </h2>

            <div className="grid grid-cols-2 gap-3 mb-8">
              {GOALS.map((g, i) => (
                <div key={i} className="relative p-4 rounded-2xl min-h-[100px] border border-white cursor-help transition-all hover:scale-105 hover:shadow-xl group" style={{ background: g.bg }}>
                  <span className="text-2xl">{g.icon}</span>
                  <div className="font-black text-slate-800 text-[11px] leading-tight mt-2 pr-1">{g.title}</div>
                  <div className="absolute inset-0 bg-slate-900/95 text-white p-4 rounded-2xl flex items-center justify-center text-center text-[10px] font-bold leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10">
                    {g.detail}
                  </div>
                </div>
              ))}
            </div>

            <div className="w-full p-6 rounded-3xl border shadow-md text-center bg-gradient-to-br from-blue-50 to-white border-white">
              <p className="text-slate-400 font-black text-[10px] uppercase tracking-[0.3em] mb-3">Inspirasi Sains Hari Ini</p>
              <p className="font-black text-sm italic leading-relaxed text-blue-900/65 mb-5">
                "Keseimbangan adalah kunci kehidupan, begitu pula dalam kimia. Asam dan basa yang saling menetralkan mengajarkan kita tentang harmoni dalam perbedaan."
              </p>
            </div>
          </div>
        </div>

        {/* RIGHT: INTRODUCTION */}
        <div className="rounded-3xl p-6 md:p-8 shadow-xl border flex flex-col relative overflow-hidden bg-white border-slate-100">
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-50 rounded-full blur-[80px] -ml-32 -mb-32 opacity-40 pointer-events-none"></div>

          <div className="mb-6 relative z-10 w-full">
            <h3 className="text-2xl md:text-3xl font-black mb-4 tracking-tighter text-slate-800">Fenomena Asam Basa di Sekitar Kita</h3>
            <p className="text-slate-600 leading-relaxed font-medium mb-6">
              Tanpa kita sadari, reaksi asam dan basa terus terjadi di sekeliling kita dan bahkan di dalam tubuh kita sendiri. Memahami literasi sains tentang asam basa membantu kita menjelaskan berbagai fenomena alam dan memecahkan masalah sehari-hari.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div className="bg-red-50 border border-red-100 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow">
                <div className="w-12 h-12 bg-red-100 text-red-500 rounded-xl flex items-center justify-center text-2xl mb-4">🌧️</div>
                <h4 className="text-lg font-black text-red-700 mb-2">Hujan Asam</h4>
                <p className="text-sm text-red-900/70 leading-relaxed font-medium">
                  Gas buang kendaraan dan pabrik (SO₂ dan NOx) bereaksi dengan uap air di udara membentuk asam. Hujan asam ini dapat merusak bangunan, melarutkan nutrisi tanah, dan membahayakan ekosistem perairan.
                </p>
              </div>
              
              <div className="bg-blue-50 border border-blue-100 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow">
                <div className="w-12 h-12 bg-blue-100 text-blue-500 rounded-xl flex items-center justify-center text-2xl mb-4">💊</div>
                <h4 className="text-lg font-black text-blue-700 mb-2">Kesehatan Pencernaan</h4>
                <p className="text-sm text-blue-900/70 leading-relaxed font-medium">
                  Lambung kita memproduksi asam kuat (HCl) untuk mencerna makanan. Saat asam diproduksi berlebih, kita merasa perih (maag). Obat antasida yang bersifat basa digunakan untuk menetralkan kelebihan asam tersebut.
                </p>
              </div>

              <div className="bg-green-50 border border-green-100 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow">
                <div className="w-12 h-12 bg-green-100 text-green-500 rounded-xl flex items-center justify-center text-2xl mb-4">🦷</div>
                <h4 className="text-lg font-black text-green-700 mb-2">Kerusakan Gigi</h4>
                <p className="text-sm text-green-900/70 leading-relaxed font-medium">
                  Bakteri di mulut mengubah sisa makanan manis menjadi asam. Asam ini perlahan melarutkan mineral email gigi (demineralisasi). Menyikat gigi dengan pasta gigi (basa lemah) membantu menetralkan asam dan melindungi gigi.
                </p>
              </div>

              <div className="bg-amber-50 border border-amber-100 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow">
                <div className="w-12 h-12 bg-amber-100 text-amber-500 rounded-xl flex items-center justify-center text-2xl mb-4">🌱</div>
                <h4 className="text-lg font-black text-amber-700 mb-2">Kesuburan Tanah</h4>
                <p className="text-sm text-amber-900/70 leading-relaxed font-medium">
                  Tanaman membutuhkan pH tanah yang spesifik untuk menyerap nutrisi secara optimal. Tanah yang terlalu asam akibat pupuk kimia berlebih seringkali ditaburi kapur pertanian (basa) agar kembali netral dan subur.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-auto flex flex-col items-center gap-5 relative z-10 w-full">
            <button
              onClick={() => onNavigate('teori')}
              className="group w-full md:w-auto md:px-12 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-full font-black text-lg shadow-xl hover:-translate-y-1 hover:shadow-2xl transition-all active:scale-95 flex items-center justify-center gap-3"
            >
              Mulai Pelajari Teori
              <span className="bg-white/20 w-8 h-8 rounded-xl flex items-center justify-center group-hover:translate-x-2 transition-transform">→</span>
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
