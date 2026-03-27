import React, { useState } from 'react';
import { motion } from 'motion/react';

interface RefleksiProps {
  onNavigate: (module: string) => void;
  onShowToast: (msg: string) => void;
}

export default function Refleksi({ onNavigate, onShowToast }: RefleksiProps) {
  const [reflectionText, setReflectionText] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (reflectionText.trim().length < 20) {
      onShowToast('Tuliskan refleksi minimal 20 karakter ya! 📝');
      return;
    }
    setIsSubmitted(true);
    onShowToast('Refleksi berhasil disimpan! 🎉');
  };

  return (
    <div className="pt-20 pb-20 px-4 md:px-5 max-w-3xl mx-auto animate-fade-in">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="w-8 h-8 rounded-lg bg-emerald-500 text-white flex items-center justify-center font-black text-sm">05</span>
            <h1 className="text-2xl font-black tracking-tighter text-slate-800">Refleksi Belajar</h1>
          </div>
          <p className="text-slate-500 font-bold text-sm">Tuliskan apa yang telah kamu pelajari hari ini</p>
        </div>
      </div>

      <div className="bg-white rounded-3xl p-6 md:p-8 shadow-xl border border-slate-100 mb-6">
        {!isSubmitted ? (
          <form onSubmit={handleSubmit} className="flex flex-col gap-6">
            <div>
              <label htmlFor="reflection" className="block text-sm font-black text-slate-700 mb-2">
                Apa hal baru yang kamu pahami tentang asam, basa, dan pH setelah menggunakan aplikasi ini?
              </label>
              <textarea
                id="reflection"
                value={reflectionText}
                onChange={(e) => setReflectionText(e.target.value)}
                placeholder="Tuliskan refleksimu di sini..."
                className="w-full h-40 p-4 rounded-2xl border-2 border-slate-200 bg-slate-50 text-slate-700 font-medium focus:border-emerald-500 focus:ring-0 outline-none resize-none transition-colors"
              ></textarea>
              <p className="text-[10px] font-bold text-slate-400 mt-2 text-right">
                {reflectionText.length} karakter (minimal 20)
              </p>
            </div>
            <button
              type="submit"
              className="w-full py-4 rounded-xl bg-emerald-600 text-white font-black shadow-md hover:bg-emerald-700 transition-colors"
            >
              Simpan Refleksi 💾
            </button>
          </form>
        ) : (
          <div className="text-center py-8 animate-fade-in">
            <div className="text-6xl mb-4">✨</div>
            <h2 className="text-2xl font-black text-slate-800 mb-2">Terima kasih atas refleksimu!</h2>
            <p className="text-slate-500 font-bold mb-8">
              Refleksi membantu menguatkan pemahaman. Teruslah belajar dan bereksplorasi!
            </p>
            <div className="bg-emerald-50 border border-emerald-100 rounded-2xl p-6 text-left mb-8">
              <p className="text-sm font-bold text-emerald-800 italic">"{reflectionText}"</p>
            </div>
            <div className="flex gap-4 justify-center">
              <button onClick={() => setIsSubmitted(false)} className="px-6 py-3 rounded-xl border-2 border-slate-200 font-black text-slate-600 hover:bg-slate-50 transition-colors">
                ✏️ Edit Refleksi
              </button>
              <button onClick={() => onNavigate('dashboard')} className="px-6 py-3 rounded-xl bg-indigo-600 text-white font-black shadow-md hover:bg-indigo-700 transition-colors">
                🏠 Ke Dashboard
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
