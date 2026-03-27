import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, HelpCircle, BookOpen, FlaskConical, PenTool, Home, Calculator, Book, Moon, Sun } from 'lucide-react';

interface HeaderProps {
  onHomeClick: () => void;
}

export default function Header({ onHomeClick }: HeaderProps) {
  const [showProfile, setShowProfile] = useState(false);
  const [showHelp, setShowHelp] = useState(false);
  const [showGlossary, setShowGlossary] = useState(false);
  const [showCalculator, setShowCalculator] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    const savedMode = localStorage.getItem('dark_mode');
    if (savedMode === 'true') {
      setIsDarkMode(true);
      document.documentElement.classList.add('dark');
    }
  }, []);

  const toggleDarkMode = () => {
    const newMode = !isDarkMode;
    setIsDarkMode(newMode);
    localStorage.setItem('dark_mode', newMode.toString());
    if (newMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  // Calculator state
  const [calcMolarity, setCalcMolarity] = useState('');
  const [calcType, setCalcType] = useState('strong_acid');
  const [calcResult, setCalcResult] = useState<string | null>(null);
  const [calcSteps, setCalcSteps] = useState<string[]>([]);

  const calculatePH = () => {
    const m = parseFloat(calcMolarity);
    if (isNaN(m) || m <= 0) {
      setCalcResult('Masukkan nilai molaritas yang valid (> 0)');
      setCalcSteps([]);
      return;
    }

    let ph = 0;
    let steps: string[] = [];

    if (calcType === 'strong_acid') {
      ph = -Math.log10(m);
      steps = [
        `1. Asam kuat terionisasi sempurna: [H⁺] = M = ${m} M`,
        `2. Rumus: pH = -log[H⁺]`,
        `3. pH = -log(${m})`,
        `4. pH = ${ph.toFixed(2)}`
      ];
    } else if (calcType === 'strong_base') {
      const poh = -Math.log10(m);
      ph = 14 - poh;
      steps = [
        `1. Basa kuat terionisasi sempurna: [OH⁻] = M = ${m} M`,
        `2. Rumus: pOH = -log[OH⁻]`,
        `3. pOH = -log(${m}) = ${poh.toFixed(2)}`,
        `4. Rumus: pH = 14 - pOH`,
        `5. pH = 14 - ${poh.toFixed(2)} = ${ph.toFixed(2)}`
      ];
    } else if (calcType === 'weak_acid') {
      const ka = 1.8e-5; // Example Ka for Acetic Acid
      const h = Math.sqrt(ka * m);
      ph = -Math.log10(h);
      steps = [
        `1. Asam lemah terionisasi sebagian. Asumsi Ka = 1.8 × 10⁻⁵`,
        `2. Rumus: [H⁺] = √(Ka × M)`,
        `3. [H⁺] = √(1.8 × 10⁻⁵ × ${m}) = ${h.toExponential(2)} M`,
        `4. Rumus: pH = -log[H⁺]`,
        `5. pH = -log(${h.toExponential(2)}) = ${ph.toFixed(2)}`
      ];
    } else if (calcType === 'weak_base') {
      const kb = 1.8e-5; // Example Kb for Ammonia
      const oh = Math.sqrt(kb * m);
      const poh = -Math.log10(oh);
      ph = 14 - poh;
      steps = [
        `1. Basa lemah terionisasi sebagian. Asumsi Kb = 1.8 × 10⁻⁵`,
        `2. Rumus: [OH⁻] = √(Kb × M)`,
        `3. [OH⁻] = √(1.8 × 10⁻⁵ × ${m}) = ${oh.toExponential(2)} M`,
        `4. Rumus: pOH = -log[OH⁻]`,
        `5. pOH = -log(${oh.toExponential(2)}) = ${poh.toFixed(2)}`,
        `6. Rumus: pH = 14 - pOH`,
        `7. pH = 14 - ${poh.toFixed(2)} = ${ph.toFixed(2)}`
      ];
    }

    setCalcResult(ph.toFixed(2));
    setCalcSteps(steps);
  };

  const glossaryItems = [
    { term: "Asam", def: "Zat yang mendonorkan proton (H⁺) atau menerima pasangan elektron." },
    { term: "Basa", def: "Zat yang menerima proton (H⁺) atau mendonorkan pasangan elektron." },
    { term: "pH", def: "Derajat keasaman yang digunakan untuk menyatakan tingkat keasaman atau kebasaan yang dimiliki oleh suatu larutan." },
    { term: "Indikator", def: "Zat yang warnanya berubah bergantung pada pH larutan." },
    { term: "Titrasi", def: "Metode analisis kuantitatif untuk menentukan konsentrasi suatu larutan dengan mereaksikannya dengan larutan standar." },
    { term: "Titran", def: "Larutan standar yang sudah diketahui konsentrasinya, biasanya ditempatkan di dalam buret." },
    { term: "Titrat", def: "Larutan yang akan ditentukan konsentrasinya, biasanya ditempatkan di dalam erlenmeyer." },
    { term: "Titik Ekuivalen", def: "Titik di mana asam dan basa tepat habis bereaksi secara stoikiometri." },
    { term: "Titik Akhir Titrasi", def: "Titik di mana indikator berubah warna, menandakan titrasi harus dihentikan." },
    { term: "Larutan Penyangga (Buffer)", def: "Larutan yang dapat mempertahankan nilai pH-nya meskipun ditambahkan sedikit asam, basa, atau diencerkan." },
    { term: "Hidrolisis Garam", def: "Reaksi penguraian garam oleh air yang menghasilkan ion H⁺ atau OH⁻, sehingga mengubah pH larutan." },
    { term: "Asam Konjugasi", def: "Spesi yang terbentuk ketika basa menerima proton." },
    { term: "Basa Konjugasi", def: "Spesi yang tersisa setelah asam mendonorkan proton." }
  ];

  return (
    <>
      <header className="fixed top-0 left-0 right-0 h-[60px] flex items-center justify-between px-3 sm:px-6 bg-gradient-to-r from-blue-600 via-violet-600 to-red-600 border-b border-white/15 shadow-lg z-50">
        <div className="flex items-center gap-2 sm:gap-3 cursor-pointer group" onClick={onHomeClick}>
          <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center font-black text-lg sm:text-xl border-2 shadow-lg bg-white text-blue-600 border-blue-100 group-hover:scale-110 transition-transform">AB</div>
          <div className="flex flex-col transition-all duration-300 group-hover:-translate-y-1 group-hover:drop-shadow-md">
            <span className="font-black text-sm sm:text-base leading-none tracking-tight text-white">AsamBasaVerse</span>
            <span className="text-[9px] mt-1 uppercase tracking-[0.12em] font-bold text-white/75 hidden sm:block">Eksplorasi pH & Keseimbangan Kimia</span>
          </div>
        </div>

        <div className="absolute left-1/2 -translate-x-1/2 hidden lg:block">
          <span className="font-black text-[10px] uppercase tracking-[0.4em] text-white/70">Pusat Eksplorasi Sains Digital</span>
        </div>

        <div className="flex items-center gap-1 sm:gap-3">
          <button 
            onClick={toggleDarkMode}
            className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors flex items-center justify-center shadow-md hover:scale-105"
            title={isDarkMode ? "Mode Terang" : "Mode Gelap"}
          >
            {isDarkMode ? <Sun size={16} className="sm:w-[18px] sm:h-[18px]" /> : <Moon size={16} className="sm:w-[18px] sm:h-[18px]" />}
          </button>
          <button 
            onClick={() => setShowCalculator(true)}
            className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors flex items-center justify-center shadow-md hover:scale-105"
            title="Kalkulator pH"
          >
            <Calculator size={16} className="sm:w-[18px] sm:h-[18px]" />
          </button>
          <button 
            onClick={() => setShowGlossary(true)}
            className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors flex items-center justify-center shadow-md hover:scale-105"
            title="Kamus Istilah"
          >
            <Book size={16} className="sm:w-[18px] sm:h-[18px]" />
          </button>
          <button 
            onClick={() => setShowHelp(true)}
            className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors flex items-center justify-center shadow-md hover:scale-105"
            title="Petunjuk Penggunaan"
          >
            <HelpCircle size={18} className="sm:w-[20px] sm:h-[20px]" />
          </button>
          <button 
            onClick={() => setShowProfile(true)}
            className="w-8 h-8 sm:w-10 sm:h-10 rounded-full overflow-hidden border-2 border-white/40 hover:border-white transition-colors flex items-center justify-center shadow-md hover:scale-105 ml-1 sm:ml-2"
          >
            <img 
              src="https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEi3M3tDIWmBpZN9cLgdFbLBWxIV4y3U7wC167ntFhaBtk12wwdP8HQSaMcLj2JOCvi1JH4NDQ_ZAS06W7ORJ7C0y6zdFHUIsUf7xSfoLv3Y7YgLcswtsTfN2_iPjXagTK9oeYDp9y68iLulz1MeBg6Zi9_eRyzZ6Kut5Tez9GtgXAipsJGt5-hJxv27MQh7/w1684-h1069-p-k-no-nu/profile.jpeg" 
              alt="Alya Nindya Karina" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {showProfile && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowProfile(false)}
              className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative bg-white rounded-3xl shadow-2xl w-full max-w-sm overflow-hidden"
            >
              <div className="h-32 bg-gradient-to-r from-blue-500 to-violet-500 relative">
                <button 
                  onClick={() => setShowProfile(false)}
                  className="absolute top-4 right-4 w-8 h-8 bg-black/20 hover:bg-black/40 text-white rounded-full flex items-center justify-center transition-colors backdrop-blur-md"
                >
                  <X size={16} />
                </button>
              </div>
              <div className="px-8 pb-8 pt-0 relative flex flex-col items-center text-center">
                <div className="w-24 h-24 rounded-full border-4 border-white shadow-xl overflow-hidden -mt-12 mb-4 bg-white">
                  <img 
                    src="https://ui-avatars.com/api/?name=Alya+Nindya+Karina&background=random&color=fff&size=256" 
                    alt="Alya Nindya Karina" 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <h3 className="text-2xl font-black text-slate-800 mb-1">Alya Nindya Karina</h3>
                <p className="text-indigo-600 font-bold text-sm mb-4 uppercase tracking-wider">Pembuat Media</p>
                <p className="text-slate-600 text-sm leading-relaxed mb-6">
                  Selamat datang di AsamBasaVerse! Media pembelajaran interaktif ini dirancang untuk membuat belajar kimia menjadi lebih menyenangkan, visual, dan mudah dipahami.
                </p>
                <div className="w-full h-px bg-slate-100 mb-6"></div>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                  © 2026 Hak Cipta Dilindungi
                </p>
              </div>
            </motion.div>
          </div>
        )}

        {showGlossary && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowGlossary(false)}
              className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative bg-white rounded-3xl shadow-2xl w-full max-w-2xl overflow-hidden flex flex-col max-h-[90vh]"
            >
              <div className="p-6 bg-gradient-to-r from-emerald-500 to-teal-600 flex items-center justify-between shrink-0">
                <div className="flex items-center gap-3 text-white">
                  <Book size={28} />
                  <h2 className="text-2xl font-black tracking-tight">Kamus Istilah Kimia</h2>
                </div>
                <button 
                  onClick={() => setShowGlossary(false)}
                  className="w-8 h-8 bg-white/20 hover:bg-white/40 text-white rounded-full flex items-center justify-center transition-colors backdrop-blur-md"
                >
                  <X size={16} />
                </button>
              </div>
              
              <div className="p-6 overflow-y-auto bg-slate-50 flex-1">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {glossaryItems.map((item, idx) => (
                    <div key={idx} className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 hover:border-emerald-200 transition-colors">
                      <h3 className="text-emerald-700 font-black mb-2">{item.term}</h3>
                      <p className="text-slate-600 text-sm leading-relaxed">{item.def}</p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        )}

        {showCalculator && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowCalculator(false)}
              className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative bg-white rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden flex flex-col max-h-[90vh]"
            >
              <div className="p-6 bg-gradient-to-r from-amber-500 to-orange-600 flex items-center justify-between shrink-0">
                <div className="flex items-center gap-3 text-white">
                  <Calculator size={28} />
                  <h2 className="text-2xl font-black tracking-tight">Kalkulator pH Pintar</h2>
                </div>
                <button 
                  onClick={() => setShowCalculator(false)}
                  className="w-8 h-8 bg-white/20 hover:bg-white/40 text-white rounded-full flex items-center justify-center transition-colors backdrop-blur-md"
                >
                  <X size={16} />
                </button>
              </div>
              
              <div className="p-6 overflow-y-auto bg-slate-50 flex-1">
                <div className="space-y-5">
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Jenis Larutan</label>
                    <select 
                      value={calcType}
                      onChange={(e) => setCalcType(e.target.value)}
                      className="w-full p-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none transition-all"
                    >
                      <option value="strong_acid">Asam Kuat (contoh: HCl)</option>
                      <option value="strong_base">Basa Kuat (contoh: NaOH)</option>
                      <option value="weak_acid">Asam Lemah (contoh: CH₃COOH, Ka=1.8×10⁻⁵)</option>
                      <option value="weak_base">Basa Lemah (contoh: NH₃, Kb=1.8×10⁻⁵)</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Konsentrasi (Molaritas)</label>
                    <div className="relative">
                      <input 
                        type="number" 
                        step="0.001"
                        min="0"
                        placeholder="Contoh: 0.1"
                        value={calcMolarity}
                        onChange={(e) => setCalcMolarity(e.target.value)}
                        className="w-full p-3 pr-12 rounded-xl border border-slate-200 focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none transition-all font-mono"
                      />
                      <div className="absolute right-4 top-1/2 -translate-y-1/2 font-bold text-slate-400">M</div>
                    </div>
                  </div>

                  <button 
                    onClick={calculatePH}
                    className="w-full py-3 bg-amber-500 hover:bg-amber-600 text-white font-black rounded-xl shadow-md transition-colors"
                  >
                    Hitung pH
                  </button>

                  {calcResult && (
                    <div className="mt-6 bg-white p-5 rounded-2xl border border-amber-100 shadow-sm">
                      <div className="text-center mb-4">
                        <div className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-1">Hasil Perhitungan</div>
                        <div className="text-4xl font-black text-amber-600">{calcResult}</div>
                      </div>
                      
                      {calcSteps.length > 0 && (
                        <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                          <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Langkah-langkah:</div>
                          <div className="space-y-1">
                            {calcSteps.map((step, idx) => (
                              <div key={idx} className="text-sm text-slate-700 font-mono">{step}</div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        )}

        {showHelp && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowHelp(false)}
              className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative bg-white rounded-3xl shadow-2xl w-full max-w-2xl overflow-hidden flex flex-col max-h-[90vh]"
            >
              <div className="p-6 bg-gradient-to-r from-blue-600 to-violet-600 flex items-center justify-between shrink-0">
                <div className="flex items-center gap-3 text-white">
                  <HelpCircle size={28} />
                  <h2 className="text-2xl font-black tracking-tight">Petunjuk Penggunaan Media</h2>
                </div>
                <button 
                  onClick={() => setShowHelp(false)}
                  className="w-8 h-8 bg-white/20 hover:bg-white/40 text-white rounded-full flex items-center justify-center transition-colors backdrop-blur-md"
                >
                  <X size={16} />
                </button>
              </div>
              
              <div className="p-6 overflow-y-auto bg-slate-50 flex-1">
                <div className="space-y-6">
                  <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100">
                    <div className="flex items-center gap-3 mb-3 text-blue-600">
                      <Home size={24} />
                      <h3 className="text-lg font-bold text-slate-800">1. Beranda (Dashboard)</h3>
                    </div>
                    <p className="text-slate-600 leading-relaxed">
                      Halaman utama yang menampilkan menu navigasi ke berbagai fitur. Anda dapat kembali ke halaman ini kapan saja dengan mengklik logo <strong>AsamBasaVerse</strong> di pojok kiri atas.
                    </p>
                  </div>

                  <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100">
                    <div className="flex items-center gap-3 mb-3 text-emerald-600">
                      <BookOpen size={24} />
                      <h3 className="text-lg font-bold text-slate-800">2. Modul Teori</h3>
                    </div>
                    <p className="text-slate-600 leading-relaxed">
                      Berisi materi pembelajaran interaktif tentang Asam Basa. Gunakan tombol navigasi di sebelah kiri untuk berpindah antar topik. Beberapa topik dilengkapi dengan animasi interaktif untuk memperjelas konsep.
                    </p>
                  </div>

                  <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100">
                    <div className="flex items-center gap-3 mb-3 text-violet-600">
                      <FlaskConical size={24} />
                      <h3 className="text-lg font-bold text-slate-800">3. Lab Interaktif</h3>
                    </div>
                    <p className="text-slate-600 leading-relaxed">
                      Fasilitas simulasi praktikum virtual. Anda dapat mensimulasikan pengukuran pH berbagai larutan menggunakan indikator universal dan melihat perubahan warna secara langsung.
                    </p>
                  </div>

                  <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100">
                    <div className="flex items-center gap-3 mb-3 text-rose-600">
                      <PenTool size={24} />
                      <h3 className="text-lg font-bold text-slate-800">4. Quiz Evaluasi</h3>
                    </div>
                    <p className="text-slate-600 leading-relaxed">
                      Uji pemahaman Anda melalui serangkaian soal pilihan ganda. Setelah menjawab, Anda akan langsung mendapatkan umpan balik (benar/salah) beserta penjelasan lengkap untuk setiap soal.
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="p-6 bg-white border-t border-slate-100 shrink-0 text-center">
                <button 
                  onClick={() => setShowHelp(false)}
                  className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl transition-colors shadow-md hover:shadow-lg"
                >
                  Mengerti, Tutup Panduan
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
