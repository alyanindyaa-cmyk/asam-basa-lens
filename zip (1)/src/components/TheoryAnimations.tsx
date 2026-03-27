import React, { useState, useEffect, useRef, Component, ErrorInfo, ReactNode } from 'react';
import Markdown from 'react-markdown';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import rehypeRaw from 'rehype-raw';
import 'katex/dist/katex.min.css';
// import { geminiService } from '../services/geminiService';
import { CheckCircle, BookOpen, ChevronLeft, ChevronRight } from 'lucide-react';
import { DynamicPHScale } from '../components/DynamicPHScale';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

// --- Animation Components ---

export const ArrheniusAnimation = () => {
  return (
    <div className="bg-blue-50/50 rounded-2xl p-6 my-6 border border-blue-100 flex flex-col items-center shadow-inner overflow-hidden">
      <p className="text-xs font-black text-blue-600 uppercase tracking-widest mb-4">Arrhenius — Pelepasan Ion HCl dalam Air</p>
      <div className="relative w-full max-w-xs h-32 bg-white/80 rounded-xl border-b-4 border-blue-200 flex items-center justify-center">
        <span className="absolute bottom-2 left-1/2 -translate-x-1/2 text-[10px] font-mono text-blue-300 font-bold">H₂O</span>
        
        {/* HCl Molecule */}
        <motion.div 
          className="flex items-center gap-1 z-10"
          animate={{ 
            x: [0, 0, -40], 
            opacity: [1, 1, 0],
            scale: [1, 1, 0.8]
          }}
          transition={{ duration: 4, repeat: Infinity, times: [0, 0.4, 0.6] }}
        >
          <div className="w-8 h-8 rounded-full bg-slate-100 border border-slate-300 flex items-center justify-center text-xs font-bold text-slate-600">H</div>
          <div className="w-10 h-10 rounded-full bg-emerald-100 border border-emerald-300 flex items-center justify-center text-xs font-bold text-emerald-700">Cl</div>
        </motion.div>

        {/* H+ Ion */}
        <motion.div 
          className="absolute w-8 h-8 rounded-full bg-red-100 border border-red-300 flex items-center justify-center text-[10px] font-bold text-red-600 shadow-sm"
          initial={{ opacity: 0, x: 0 }}
          animate={{ 
            opacity: [0, 1, 1, 0],
            x: [0, 0, 40, 60],
            y: [0, 0, -20, -30]
          }}
          transition={{ duration: 4, repeat: Infinity, times: [0, 0.5, 0.8, 1] }}
        >
          H⁺
        </motion.div>

        {/* Cl- Ion */}
        <motion.div 
          className="absolute w-10 h-10 rounded-full bg-emerald-100 border border-emerald-300 flex items-center justify-center text-[10px] font-bold text-emerald-700 shadow-sm"
          initial={{ opacity: 0, x: 0 }}
          animate={{ 
            opacity: [0, 1, 1, 0],
            x: [0, 0, 40, 60],
            y: [0, 0, 20, 30]
          }}
          transition={{ duration: 4, repeat: Infinity, times: [0, 0.5, 0.8, 1] }}
        >
          Cl⁻
        </motion.div>
      </div>
    </div>
  );
};

export const BronstedAnimation = () => {
  return (
    <div className="bg-indigo-50/50 rounded-2xl p-6 my-6 border border-indigo-100 flex flex-col items-center shadow-inner overflow-hidden">
      <p className="text-xs font-black text-indigo-600 uppercase tracking-widest mb-4">Brønsted-Lowry — Transfer Proton H⁺</p>
      <div className="relative w-full max-w-md h-32 flex items-center justify-around">
        
        {/* NH3 / NH4+ */}
        <div className="relative flex flex-col items-center">
          <motion.div 
            className="w-14 h-14 rounded-full bg-white border border-indigo-200 flex items-center justify-center font-mono font-bold text-indigo-800 shadow-sm z-10"
            animate={{ backgroundColor: ['#ffffff', '#e0e7ff', '#e0e7ff', '#ffffff'] }}
            transition={{ duration: 4, repeat: Infinity }}
          >
            <motion.span animate={{ opacity: [1, 0, 0, 1] }} transition={{ duration: 4, repeat: Infinity, times: [0, 0.45, 0.55, 1] }}>NH₃</motion.span>
            <motion.span className="absolute" initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 1, 0] }} transition={{ duration: 4, repeat: Infinity, times: [0, 0.5, 0.9, 1] }}>NH₄⁺</motion.span>
          </motion.div>
          <span className="text-[10px] font-bold text-slate-400 mt-2">Basa (Akseptor)</span>
        </div>

        {/* Transferring Proton */}
        <motion.div 
          className="absolute w-6 h-6 rounded-full bg-emerald-100 border border-emerald-400 flex items-center justify-center text-[8px] font-black text-emerald-800 z-20 shadow-md"
          animate={{ 
            x: [80, 80, -80, -80],
            opacity: [0, 1, 1, 0],
            scale: [0.5, 1, 1, 0.5]
          }}
          transition={{ duration: 4, repeat: Infinity, times: [0, 0.1, 0.4, 0.5] }}
        >
          H⁺
        </motion.div>

        {/* H2O / OH- */}
        <div className="relative flex flex-col items-center">
          <motion.div 
            className="w-14 h-14 rounded-full bg-white border border-red-200 flex items-center justify-center font-mono font-bold text-red-800 shadow-sm z-10"
            animate={{ backgroundColor: ['#ffffff', '#fee2e2', '#fee2e2', '#ffffff'] }}
            transition={{ duration: 4, repeat: Infinity }}
          >
            <motion.span animate={{ opacity: [1, 0, 0, 1] }} transition={{ duration: 4, repeat: Infinity, times: [0, 0.1, 0.9, 1] }}>H₂O</motion.span>
            <motion.span className="absolute" initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 1, 0] }} transition={{ duration: 4, repeat: Infinity, times: [0, 0.15, 0.85, 1] }}>OH⁻</motion.span>
          </motion.div>
          <span className="text-[10px] font-bold text-slate-400 mt-2">Asam (Donor)</span>
        </div>

      </div>
    </div>
  );
};

export const LewisAnimation = () => {
  return (
    <div className="bg-slate-50 rounded-2xl p-6 my-6 border border-slate-200 flex flex-col items-center shadow-inner overflow-hidden">
      <p className="text-xs font-black text-slate-600 uppercase tracking-widest mb-4">Lewis — Transfer Pasangan Elektron</p>
      <div className="relative w-full max-w-md h-32 flex items-center justify-center gap-16">
        
        {/* NH3 */}
        <motion.div 
          className="font-mono font-black text-xl text-slate-800"
          animate={{ x: [0, 20, 20, 0] }}
          transition={{ duration: 4, repeat: Infinity }}
        >
          H₃N
        </motion.div>

        {/* Electrons */}
        <motion.div 
          className="flex gap-1"
          animate={{ 
            x: [0, 40, 40, 0],
            opacity: [1, 1, 0, 0]
          }}
          transition={{ duration: 4, repeat: Infinity, times: [0, 0.4, 0.5, 1] }}
        >
          <div className="w-2 h-2 bg-indigo-600 rounded-full"></div>
          <div className="w-2 h-2 bg-indigo-600 rounded-full"></div>
        </motion.div>

        {/* BF3 */}
        <motion.div 
          className="font-mono font-black text-xl text-slate-800"
          animate={{ x: [0, -20, -20, 0] }}
          transition={{ duration: 4, repeat: Infinity }}
        >
          BF₃
        </motion.div>

        {/* Bond Line */}
        <motion.div 
          className="absolute w-12 h-1 bg-indigo-500 rounded-full"
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ 
            opacity: [0, 0, 1, 1, 0],
            scaleX: [0, 0, 1, 1, 0]
          }}
          transition={{ duration: 4, repeat: Infinity, times: [0, 0.4, 0.5, 0.9, 1] }}
        />

      </div>
      <div className="flex justify-between w-full max-w-xs mt-2">
        <span className="text-[10px] font-bold text-slate-400">Basa Lewis (Donor)</span>
        <span className="text-[10px] font-bold text-slate-400">Asam Lewis (Akseptor)</span>
      </div>
    </div>
  );
};

// --- End Animation Components ---

class ErrorBoundary extends Component<{children: ReactNode}, {hasError: boolean, error: Error | null}> {
  constructor(props: {children: ReactNode}) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("Markdown Error:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return <div className="p-4 bg-red-50 text-red-800 rounded-xl border border-red-200">
        <h3 className="font-bold">Error Rendering Content</h3>
        <pre className="text-xs mt-2 overflow-auto">{this.state.error?.toString()}</pre>
      </div>;
    }
    return this.props.children;
  }
}

export const TitrationAnimation = () => {
  return (
    <div className="bg-[#f8fafc] p-4 sm:p-8 rounded-2xl my-8 flex flex-col items-center justify-center border border-slate-100 overflow-hidden">
      <div className="relative w-full max-w-lg h-[380px] sm:h-[320px] flex flex-col sm:flex-row items-center justify-center mt-4">
        
        {/* Left Label (Top on mobile) */}
        <div className="absolute top-0 sm:top-16 left-1/2 sm:left-4 md:left-12 -translate-x-1/2 sm:translate-x-0 text-center sm:text-right z-20 bg-white/80 sm:bg-transparent px-2 py-1 rounded-lg">
          <h4 className="text-blue-600 font-bold text-base sm:text-lg leading-tight mb-1">Titran</h4>
          <p className="text-slate-500 text-xs sm:text-sm leading-tight">Larutan Standar</p>
          <p className="text-slate-500 text-xs sm:text-sm leading-tight">(Misal: NaOH)</p>
        </div>

        {/* Right Label (Bottom on mobile) */}
        <div className="absolute bottom-0 sm:bottom-12 right-1/2 sm:right-4 md:right-12 translate-x-1/2 sm:translate-x-0 text-center sm:text-left z-20 bg-white/80 sm:bg-transparent px-2 py-1 rounded-lg">
          <h4 className="text-pink-600 font-bold text-base sm:text-lg leading-tight mb-1">Titrat (Titer)</h4>
          <p className="text-slate-500 text-xs sm:text-sm leading-tight">Larutan Sampel</p>
          <p className="text-slate-500 text-xs sm:text-sm leading-tight">(Misal: HCl)</p>
        </div>

        {/* Center Graphic */}
        <div className="flex flex-col items-center relative z-10 mt-16 sm:mt-0 scale-75 sm:scale-100 transform origin-top">
          {/* Buret Tube */}
          <div className="w-10 h-40 border-2 border-slate-400 border-b-0 rounded-t-md relative overflow-hidden bg-white">
            <motion.div 
              animate={{ height: ['70%', '30%'] }}
              transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
              className="absolute bottom-0 w-full bg-[#cce0ff]"
            />
          </div>
          
          {/* Stopcock */}
          <div className="relative flex items-center justify-center z-20">
            <div className="w-16 h-5 bg-slate-400 rounded-full"></div>
            <div className="absolute right-0 w-7 h-7 bg-slate-600 rounded-full"></div>
          </div>
          
          {/* Buret Tip */}
          <div className="flex justify-center w-full relative z-10">
            <div className="w-3 h-12 border-x-2 border-slate-400 bg-white"></div>
            {/* Drop */}
            <motion.div 
              animate={{ y: [0, 60], opacity: [0, 1, 0] }}
              transition={{ duration: 1, repeat: Infinity, ease: "easeIn" }}
              className="absolute top-2 w-2.5 h-3.5 bg-[#7eb6ff] rounded-full"
            />
          </div>

          {/* Erlenmeyer Flask */}
          <div className="relative -mt-2 z-0">
            <svg width="140" height="100" viewBox="0 0 140 100" className="overflow-visible">
              {/* Pink Liquid */}
              <motion.path 
                animate={{ fill: ['#ffc2c2', '#ff9999'] }}
                transition={{ duration: 4, repeat: Infinity, repeatType: "reverse" }}
                d="M 39 50 L 101 50 L 125 85 A 10 10 0 0 1 115 95 L 25 95 A 10 10 0 0 1 15 85 Z" 
              />
              {/* Flask Outline */}
              <path 
                d="M 60 -10 L 60 20 L 15 85 A 10 10 0 0 0 25 95 L 115 95 A 10 10 0 0 0 125 85 L 80 20 L 80 -10" 
                fill="none" 
                stroke="#94a3b8" 
                strokeWidth="2.5"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>
      </div>

      <div className="text-center mt-2 sm:mt-6">
        <h3 className="text-lg sm:text-xl font-bold text-slate-700 mb-2 sm:mb-3">Ilustrasi Proses Titrasi Asam-Basa</h3>
        <p className="text-slate-500 text-xs sm:text-sm">Perubahan warna pada Erlenmeyer menandakan Titik Akhir Titrasi</p>
      </div>
    </div>
  );
};

const TOPICS = [
  {
    id: 'konsep',
    title: 'Konsep & Teori Asam Basa',
    icon: '🧪',
    content: `
# Konsep & Teori Asam Basa

Asam dan basa adalah dua golongan zat kimia yang sangat penting dalam kehidupan sehari-hari. Mulai dari cuka dapur (asam asetat) hingga sabun mandi (basa), sifat-sifat zat ini telah lama dipelajari oleh para ilmuwan.

<div class="my-6 aspect-video rounded-xl overflow-hidden shadow-lg border-4 border-white/50 bg-slate-100 flex items-center justify-center">
  <iframe width="100%" height="100%" src="https://www.youtube.com/embed/ANi709MYnWg" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>
</div>

## 1. Teori Arrhenius (1884)
Svante Arrhenius mendefinisikan asam dan basa berdasarkan ion yang dihasilkan saat dilarutkan dalam air.

<div data-component="arrhenius-animation"></div>

*   **Asam Arrhenius:** Zat yang jika dilarutkan dalam air akan melepaskan ion hidrogen ($H^+$).
    
$$HCl_{(aq)} \\rightarrow H^+_{(aq)} + Cl^-_{(aq)}$$

*   **Basa Arrhenius:** Zat yang jika dilarutkan dalam air akan melepaskan ion hidroksida ($OH^-$).
    
$$NaOH_{(aq)} \\rightarrow Na^+_{(aq)} + OH^-_{(aq)}$$

> **Keterbatasan:** Teori ini hanya berlaku untuk pelarut air dan tidak bisa menjelaskan sifat basa dari zat seperti amonia ($NH_3$) yang tidak memiliki gugus $OH^-$ dalam rumusnya.

## 2. Teori Brønsted-Lowry (1923)
J.N. Brønsted dan T.M. Lowry mendefinisikan asam dan basa berdasarkan transfer proton ($H^+$).

<div data-component="bronsted-animation"></div>

*   **Asam Brønsted-Lowry:** Donor (pemberi) proton.
*   **Basa Brønsted-Lowry:** Akseptor (penerima) proton.

Teori ini memperkenalkan konsep **pasangan asam-basa konjugasi**. Perhatikan contoh reaksi berikut:

$$NH_3 + H_2O \\rightleftharpoons NH_4^+ + OH^-$$

*   **$NH_3$** menerima proton menjadi **$NH_4^+$** 
    ($NH_3$ = basa, $NH_4^+$ = asam konjugasi).
*   **$H_2O$** mendonorkan proton menjadi **$OH^-$** 
    ($H_2O$ = asam, $OH^-$ = basa konjugasi).

## 3. Teori Lewis (1923)
G.N. Lewis mendefinisikan asam dan basa berdasarkan transfer pasangan elektron.

*   **Asam Lewis:** Akseptor (penerima) pasangan elektron bebas.
*   **Basa Lewis:** Donor (pemberi) pasangan elektron bebas.

Teori ini adalah yang paling luas karena dapat menjelaskan reaksi yang tidak melibatkan transfer proton sama sekali, seperti pembentukan senyawa kompleks.

<div data-component="lewis-animation"></div>
    `
  },
  {
    id: 'kekuatan',
    title: 'Kekuatan & Kesetimbangan Ion',
    icon: '⚖️',
    content: `
# Kekuatan Asam-Basa & Kesetimbangan Ion

Kekuatan suatu asam atau basa ditentukan oleh kemampuannya untuk terionisasi (terurai menjadi ion-ion) di dalam air.

<div class="flex flex-col md:flex-row gap-6 my-8">
<div class="flex-1 bg-red-50 p-6 rounded-2xl border-2 border-red-100 text-center shadow-sm relative overflow-hidden">
<div class="relative w-24 h-24 mx-auto mb-4">
  <div class="absolute inset-0 bg-red-200 rounded-b-3xl rounded-t-sm border-4 border-white shadow-md overflow-hidden">
    <div class="absolute bottom-0 w-full h-3/4 bg-red-400 opacity-50"></div>
    <div class="absolute inset-0 flex flex-wrap items-center justify-center gap-1 p-2">
      <span class="text-xs font-bold text-white bg-red-600 rounded-full w-5 h-5 flex items-center justify-center">H⁺</span>
      <span class="text-xs font-bold text-white bg-red-600 rounded-full w-5 h-5 flex items-center justify-center">A⁻</span>
      <span class="text-xs font-bold text-white bg-red-600 rounded-full w-5 h-5 flex items-center justify-center">H⁺</span>
      <span class="text-xs font-bold text-white bg-red-600 rounded-full w-5 h-5 flex items-center justify-center">A⁻</span>
      <span class="text-xs font-bold text-white bg-red-600 rounded-full w-5 h-5 flex items-center justify-center">H⁺</span>
      <span class="text-xs font-bold text-white bg-red-600 rounded-full w-5 h-5 flex items-center justify-center">A⁻</span>
    </div>
  </div>
</div>
<h4 class="font-black text-red-800 text-xl">Asam/Basa Kuat</h4>
<p class="text-sm text-red-700 mt-3 font-medium leading-relaxed">Terionisasi 100% (α ≈ 1)<br/>Menghasilkan sangat banyak ion bebas di dalam larutan.</p>
<div class="mt-4 text-sm bg-white p-3 rounded-xl text-red-900 font-mono font-bold shadow-inner">Reaksi satu arah (→)</div>
</div>

<div class="flex-1 bg-orange-50 p-6 rounded-2xl border-2 border-orange-100 text-center shadow-sm relative overflow-hidden">
<div class="relative w-24 h-24 mx-auto mb-4">
  <div class="absolute inset-0 bg-orange-200 rounded-b-3xl rounded-t-sm border-4 border-white shadow-md overflow-hidden">
    <div class="absolute bottom-0 w-full h-3/4 bg-orange-400 opacity-50"></div>
    <div class="absolute inset-0 flex flex-wrap items-center justify-center gap-1 p-2">
      <span class="text-xs font-bold text-orange-800 bg-white rounded-full px-1 flex items-center justify-center">HA</span>
      <span class="text-xs font-bold text-white bg-orange-600 rounded-full w-5 h-5 flex items-center justify-center">H⁺</span>
      <span class="text-xs font-bold text-orange-800 bg-white rounded-full px-1 flex items-center justify-center">HA</span>
      <span class="text-xs font-bold text-white bg-orange-600 rounded-full w-5 h-5 flex items-center justify-center">A⁻</span>
      <span class="text-xs font-bold text-orange-800 bg-white rounded-full px-1 flex items-center justify-center">HA</span>
    </div>
  </div>
</div>
<h4 class="font-black text-orange-800 text-xl">Asam/Basa Lemah</h4>
<p class="text-sm text-orange-700 mt-3 font-medium leading-relaxed">Terionisasi sebagian (0 &lt; α &lt; 1)<br/>Sebagian besar tetap dalam bentuk molekul utuh (HA).</p>
<div class="mt-4 text-sm bg-white p-3 rounded-xl text-orange-900 font-mono font-bold shadow-inner">Reaksi kesetimbangan (⇌)</div>
</div>
</div>

## Derajat Ionisasi ($\\alpha$)
Derajat ionisasi adalah perbandingan antara jumlah zat yang mengion dengan jumlah zat mula-mula.

$$ \\alpha = \\frac{\\text{mol zat yang terionisasi}}{\\text{mol zat mula-mula}} $$

## Tetapan Kesetimbangan Air ($K_w$)
Air murni dapat mengalami autoionisasi dalam jumlah yang sangat kecil:

$$ H_2O_{(l)} \\rightleftharpoons H^+_{(aq)} + OH^-_{(aq)} $$

Tetapan kesetimbangan air ($K_w$) pada suhu $25^\\circ C$ adalah konstan:

$$ K_w = [H^+][OH^-] = 10^{-14} $$

## Tetapan Ionisasi Asam ($K_a$) dan Basa ($K_b$)
Untuk asam lemah ($HA$) dan basa lemah ($BOH$), kekuatan ionisasinya dinyatakan dengan tetapan $K_a$ dan $K_b$.

**Asam Lemah:**
$$ HA \\rightleftharpoons H^+ + A^- $$
$$ K_a = \\frac{[H^+][A^-]}{[HA]} $$

**Basa Lemah:**
$$ BOH \\rightleftharpoons B^+ + OH^- $$
$$ K_b = \\frac{[B^+][OH^-]}{[BOH]} $$

> **Catatan Penting:** Semakin besar nilai $K_a$ atau $K_b$, semakin banyak ion yang dihasilkan, sehingga semakin kuat sifat asam atau basa tersebut.
    `
  },
  {
    id: 'perhitungan',
    title: 'Perhitungan pH',
    icon: '🧮',
    content: `
# Perhitungan Derajat Keasaman (pH)

pH adalah singkatan dari *power of Hydrogen*. Konsep ini digunakan untuk menyatakan tingkat keasaman atau kebasaan suatu larutan dengan angka yang lebih sederhana.

<div class="my-6 aspect-video rounded-xl overflow-hidden shadow-lg border-4 border-white/50 bg-slate-100 flex items-center justify-center">
  <iframe width="100%" height="100%" src="https://www.youtube.com/embed/LS67vS10O5Y" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>
</div>

<div data-component="dynamic-ph-scale"></div>

## Rumus Dasar
Hubungan antara pH, pOH, dan konsentrasi ion:

$$ pH = -\\log [H^+] $$

$$ pOH = -\\log [OH^-] $$

$$ pH + pOH = 14 \\quad (\\text{pada } 25^\\circ C) $$

## 1. Asam Kuat dan Basa Kuat
Karena terionisasi sempurna, konsentrasi ion dapat dihitung langsung dari Molaritas awal dan valensi (jumlah ion $H^+$/$OH^-$).

*   **Asam Kuat:** 
$$ [H^+] = a \\times M_a $$
*Keterangan:*
*   $a$ = valensi asam (jumlah ion $H^+$)
*   $M_a$ = molaritas asam

*   **Basa Kuat:** 
$$ [OH^-] = b \\times M_b $$
*Keterangan:*
*   $b$ = valensi basa (jumlah ion $OH^-$)
*   $M_b$ = molaritas basa

## 2. Asam Lemah dan Basa Lemah
Karena hanya terionisasi sebagian, kita menggunakan tetapan ionisasi ($K_a$ / $K_b$) atau derajat ionisasi ($\\alpha$).

*   **Asam Lemah:**
$$ [H^+] = \\sqrt{K_a \\times M_a} \\quad \\text{atau} \\quad [H^+] = \\alpha \\times M_a $$

*   **Basa Lemah:**
$$ [OH^-] = \\sqrt{K_b \\times M_b} \\quad \\text{atau} \\quad [OH^-] = \\alpha \\times M_b $$

---

### Contoh Soal:

Hitunglah pH larutan $CH_3COOH$ 0.1 M jika diketahui $K_a = 10^{-5}$!

**Jawab:**

Langkah 1: Hitung konsentrasi ion $H^+$ untuk asam lemah.

$$ [H^+] = \\sqrt{K_a \\times M_a} $$

$$ [H^+] = \\sqrt{10^{-5} \\times 10^{-1}} $$

$$ [H^+] = \\sqrt{10^{-6}} = 10^{-3} \\text{ M} $$

Langkah 2: Hitung pH dari konsentrasi ion $H^+$.

$$ pH = -\\log[H^+] $$

$$ pH = -\\log(10^{-3}) $$

$$ pH = 3 $$
    `
  },
  {
    id: 'netralisasi',
    title: 'Reaksi Netralisasi',
    icon: '💧',
    content: `
# Reaksi Netralisasi (Penggaraman)

Reaksi netralisasi adalah reaksi antara asam dan basa yang menghasilkan garam dan air. Reaksi ini disebut netralisasi karena sifat asam dan sifat basa saling menetralkan.

\`\`\`component
TitrationAnimation
\`\`\`

## Persamaan Reaksi Umum

$$ \\text{Asam} + \\text{Basa} \\rightarrow \\text{Garam} + \\text{Air} $$

**Contoh Reaksi:**
Reaksi antara asam klorida ($HCl$) dan natrium hidroksida ($NaOH$):

$$ HCl_{(aq)} + NaOH_{(aq)} \\rightarrow NaCl_{(aq)} + H_2O_{(l)} $$

*(Asam Kuat + Basa Kuat $\\rightarrow$ Garam Netral + Air)*

## Titrasi Asam-Basa
Titrasi adalah metode analisis kuantitatif di laboratorium untuk menentukan konsentrasi suatu larutan asam atau basa dengan menggunakan larutan standar yang sudah diketahui konsentrasinya.

\`\`\`component
TitrationAnimation
\`\`\`

*   **Titik Ekuivalen:** Titik di mana mol asam tepat habis bereaksi dengan mol basa secara stoikiometri.
*   **Titik Akhir Titrasi:** Titik di mana indikator berubah warna, menandakan proses titrasi harus segera dihentikan.

Rumus dasar titrasi pada titik ekuivalen:

$$ V_a \\times M_a \\times a = V_b \\times M_b \\times b $$

*Keterangan:*
*   $V_a$ = Volume asam
*   $M_a$ = Molaritas asam
*   $a$ = Valensi asam
*   $V_b$ = Volume basa
*   $M_b$ = Molaritas basa
*   $b$ = Valensi basa
    `
  },
  {
    id: 'hidrolisis',
    title: 'Hidrolisis Garam',
    icon: '🧂',
    content: `
# Hidrolisis Garam

Hidrolisis garam adalah reaksi penguraian garam oleh air. Ion-ion dari garam akan bereaksi dengan air membentuk asam lemah atau basa lemah asalnya.

> **Aturan Emas Hidrolisis:** Hanya ion yang berasal dari **asam lemah** atau **basa lemah** yang dapat terhidrolisis oleh air. Ion dari asam/basa kuat **TIDAK** terhidrolisis.

<div class="overflow-x-auto my-8 shadow-sm rounded-xl border border-slate-200">
<table class="min-w-full bg-white text-sm md:text-base">
<thead class="bg-slate-100 border-b border-slate-200">
<tr>
<th class="py-4 px-4 text-left font-black text-slate-700">Asam Pembentuk</th>
<th class="py-4 px-4 text-left font-black text-slate-700">Basa Pembentuk</th>
<th class="py-4 px-4 text-left font-black text-slate-700">Sifat Garam</th>
<th class="py-4 px-4 text-left font-black text-slate-700">pH</th>
</tr>
</thead>
<tbody class="divide-y divide-slate-100">
<tr class="hover:bg-slate-50 transition-colors">
<td class="py-3 px-4 font-medium">Kuat</td>
<td class="py-3 px-4 font-medium">Kuat</td>
<td class="py-3 px-4 text-green-600 font-bold">Netral</td>
<td class="py-3 px-4 font-mono bg-slate-50">pH = 7</td>
</tr>
<tr class="hover:bg-slate-50 transition-colors">
<td class="py-3 px-4 font-medium">Kuat</td>
<td class="py-3 px-4 font-medium italic text-slate-500">Lemah</td>
<td class="py-3 px-4 text-red-600 font-bold">Asam</td>
<td class="py-3 px-4 font-mono bg-slate-50">pH < 7</td>
</tr>
<tr class="hover:bg-slate-50 transition-colors">
<td class="py-3 px-4 font-medium italic text-slate-500">Lemah</td>
<td class="py-3 px-4 font-medium">Kuat</td>
<td class="py-3 px-4 text-blue-600 font-bold">Basa</td>
<td class="py-3 px-4 font-mono bg-slate-50">pH > 7</td>
</tr>
<tr class="hover:bg-slate-50 transition-colors">
<td class="py-3 px-4 font-medium italic text-slate-500">Lemah</td>
<td class="py-3 px-4 font-medium italic text-slate-500">Lemah</td>
<td class="py-3 px-4 text-purple-600 font-bold">Tergantung Ka & Kb</td>
<td class="py-3 px-4 font-mono bg-slate-50">-</td>
</tr>
</tbody>
</table>
</div>

## 1. Garam dari Asam Kuat & Basa Kuat
*   **Contoh:** $NaCl$ (dari $HCl$ dan $NaOH$).
*   **Sifat:** Netral ($pH = 7$).
*   **Hidrolisis:** Tidak terhidrolisis.

## 2. Garam dari Asam Kuat & Basa Lemah
*   **Contoh:** $NH_4Cl$ (dari $HCl$ dan $NH_3$).
*   **Sifat:** Asam ($pH < 7$).
*   **Hidrolisis:** Hidrolisis parsial (kation $NH_4^+$ terhidrolisis menghasilkan $H^+$).

$$ [H^+] = \\sqrt{\\frac{K_w}{K_b} \\times [G] \\times x} $$

*Keterangan:*
*   $K_w$ = Tetapan kesetimbangan air
*   $K_b$ = Tetapan ionisasi basa lemah
*   $[G]$ = Konsentrasi garam
*   $x$ = Jumlah kation yang terhidrolisis

## 3. Garam dari Asam Lemah & Basa Kuat
*   **Contoh:** $CH_3COONa$ (dari $CH_3COOH$ dan $NaOH$).
*   **Sifat:** Basa ($pH > 7$).
*   **Hidrolisis:** Hidrolisis parsial (anion $CH_3COO^-$ terhidrolisis menghasilkan $OH^-$).

$$ [OH^-] = \\sqrt{\\frac{K_w}{K_a} \\times [G] \\times x} $$

*Keterangan:*
*   $K_w$ = Tetapan kesetimbangan air
*   $K_a$ = Tetapan ionisasi asam lemah
*   $[G]$ = Konsentrasi garam
*   $x$ = Jumlah anion yang terhidrolisis

## 4. Garam dari Asam Lemah & Basa Lemah
*   **Contoh:** $NH_4CN$ (dari $HCN$ dan $NH_3$).
*   **Sifat:** Bergantung pada nilai $K_a$ dan $K_b$.
    *   Jika $K_a > K_b$, sifat asam.
    *   Jika $K_a < K_b$, sifat basa.
    *   Jika $K_a = K_b$, sifat netral.
*   **Hidrolisis:** Hidrolisis total.

$$ [H^+] = \\sqrt{\\frac{K_w \\times K_a}{K_b}} $$
    `
  },
  {
    id: 'penyangga',
    title: 'Larutan Penyangga (Buffer)',
    icon: '🛡️',
    content: `
# Larutan Penyangga (Buffer)

Larutan penyangga adalah larutan yang dapat mempertahankan nilai pH-nya meskipun ditambahkan sedikit asam, sedikit basa, atau diencerkan.

<div class="flex flex-col md:flex-row gap-6 my-8">
  <div class="flex-1 bg-emerald-50 p-6 rounded-2xl border-2 border-emerald-200 text-center shadow-sm relative overflow-hidden">
    <div class="absolute -right-4 -top-4 w-24 h-24 bg-emerald-100 rounded-full opacity-50"></div>
    <div class="relative z-10">
      <div class="w-16 h-16 bg-emerald-200 text-emerald-800 rounded-full flex items-center justify-center mx-auto mb-4 font-black text-2xl shadow-sm">+ H⁺</div>
      <h4 class="font-black text-emerald-800 text-xl mb-3">Jika Ditambah Asam</h4>
      <p class="text-sm text-emerald-700 mb-6 leading-relaxed">Ion H⁺ tambahan akan langsung dinetralkan oleh komponen <strong>basa konjugasi</strong> (A⁻) dari larutan penyangga.</p>
      <div class="bg-white p-4 rounded-xl border border-emerald-100 shadow-inner">
        <p class="text-xs text-emerald-600 font-bold mb-1 uppercase tracking-wider">Reaksi Penetralan:</p>
        <p class="font-mono text-lg font-bold text-emerald-900 text-center my-2">H⁺ + A⁻ → HA</p>
        <p class="text-xs text-emerald-700 mt-2 text-left">
          <strong>Keterangan:</strong><br/>
          • <strong>H⁺</strong> : Ion asam tambahan<br/>
          • <strong>A⁻</strong> : Basa konjugasi dari penyangga<br/>
          • <strong>HA</strong> : Asam lemah yang terbentuk (tidak mengubah pH secara drastis)
        </p>
      </div>
    </div>
  </div>
  <div class="flex-1 bg-blue-50 p-6 rounded-2xl border-2 border-blue-200 text-center shadow-sm relative overflow-hidden">
    <div class="absolute -right-4 -top-4 w-24 h-24 bg-blue-100 rounded-full opacity-50"></div>
    <div class="relative z-10">
      <div class="w-16 h-16 bg-blue-200 text-blue-800 rounded-full flex items-center justify-center mx-auto mb-4 font-black text-2xl shadow-sm">+ OH⁻</div>
      <h4 class="font-black text-blue-800 text-xl mb-3">Jika Ditambah Basa</h4>
      <p class="text-sm text-blue-700 mb-6 leading-relaxed">Ion OH⁻ tambahan akan langsung dinetralkan oleh komponen <strong>asam lemah</strong> (HA) dari larutan penyangga.</p>
      <div class="bg-white p-4 rounded-xl border border-blue-100 shadow-inner">
        <p class="text-xs text-blue-600 font-bold mb-1 uppercase tracking-wider">Reaksi Penetralan:</p>
        <p class="font-mono text-lg font-bold text-blue-900 text-center my-2">OH⁻ + HA → H₂O + A⁻</p>
        <p class="text-xs text-blue-700 mt-2 text-left">
          <strong>Keterangan:</strong><br/>
          • <strong>OH⁻</strong> : Ion basa tambahan<br/>
          • <strong>HA</strong> : Asam lemah dari penyangga<br/>
          • <strong>H₂O + A⁻</strong> : Air dan basa konjugasi yang terbentuk
        </p>
      </div>
    </div>
  </div>
</div>

## 1. Penyangga Asam
Mempertahankan pH pada daerah asam ($pH < 7$).
*   **Komposisi:** Campuran Asam Lemah dan Basa Konjugasinya (atau garamnya).
*   **Contoh:** $CH_3COOH$ dan $CH_3COONa$.
*   **Rumus:**

$$ [H^+] = K_a \\times \\frac{\\text{mol Asam Lemah}}{\\text{mol Basa Konjugasi}} $$

## 2. Penyangga Basa
Mempertahankan pH pada daerah basa ($pH > 7$).
*   **Komposisi:** Campuran Basa Lemah dan Asam Konjugasinya (atau garamnya).
*   **Contoh:** $NH_3$ dan $NH_4Cl$.
*   **Rumus:**

$$ [OH^-] = K_b \\times \\frac{\\text{mol Basa Lemah}}{\\text{mol Asam Konjugasi}} $$

## Aplikasi dalam Kehidupan
Sistem penyangga sangat krusial dalam sistem biologis dan industri:
1.  **Darah Manusia:** Darah memiliki pH yang sangat stabil di kisaran 7.35 - 7.45. Hal ini dipertahankan oleh sistem penyangga Karbonat ($H_2CO_3 / HCO_3^-$) dan Fosfat ($H_2PO_4^- / HPO_4^{2-}$).
2.  **Obat-obatan:** Banyak obat tetes mata atau obat suntik yang menggunakan larutan penyangga agar sesuai dengan pH cairan tubuh dan tidak menimbulkan iritasi.
3.  **Industri:** Digunakan dalam proses fermentasi, pewarnaan kain, dan pengolahan limbah.
    `
  }
];

export const TheoryModule = ({ onComplete, onBack }: { onComplete: () => void, onBack: () => void }) => {
  const [isBookOpen, setIsBookOpen] = useState(false);
  const [activeTopicId, setActiveTopicId] = useState(TOPICS[0].id);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (contentRef.current) {
      contentRef.current.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [activeTopicId]);

  const activeTopic = TOPICS.find(t => t.id === activeTopicId) || TOPICS[0];
  const activeIndex = TOPICS.findIndex(t => t.id === activeTopicId);

  if (!isBookOpen) {
    return (
      <div className="min-h-screen pt-20 pb-10 px-4 md:px-8 bg-slate-50 flex flex-col items-center justify-center overflow-hidden relative">
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
          <motion.div 
            animate={{ scale: [1, 1.2, 1], rotate: [0, 90, 0], opacity: [0.1, 0.2, 0.1] }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute -top-1/4 -left-1/4 w-1/2 h-1/2 bg-indigo-400 rounded-full blur-[120px]"
          />
          <motion.div 
            animate={{ scale: [1, 1.3, 1], rotate: [0, -90, 0], opacity: [0.1, 0.15, 0.1] }}
            transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
            className="absolute -bottom-1/4 -right-1/4 w-1/2 h-1/2 bg-emerald-400 rounded-full blur-[120px]"
          />
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-5xl w-full bg-white rounded-[2.5rem] shadow-2xl shadow-indigo-100/50 overflow-hidden flex flex-col md:flex-row border border-slate-100 relative z-10"
        >
          <div className="md:w-1/2 p-10 md:p-16 flex flex-col justify-center bg-indigo-600 text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -mr-20 -mt-20"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-black/10 rounded-full blur-3xl -ml-20 -mb-20"></div>
            
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-xs font-black uppercase tracking-widest mb-6">
                <span>Modul Teori Interaktif</span>
              </div>
              <h1 className="text-4xl md:text-6xl font-black mb-6 relative z-10 leading-[1.1] tracking-tight">
                Buku Digital<br/>Asam Basa
              </h1>
              <p className="text-indigo-100 text-lg mb-10 relative z-10 font-medium leading-relaxed max-w-md">
                Jelajahi keajaiban kimia melalui visualisasi interaktif, simulasi molekul, dan bimbingan materi yang mendalam.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 relative z-10">
                <button 
                  onClick={() => setIsBookOpen(true)}
                  className="bg-white text-indigo-600 px-10 py-4 rounded-2xl font-black hover:bg-indigo-50 transition-all shadow-xl shadow-indigo-900/20 flex items-center justify-center gap-3 group active:scale-95"
                >
                  Buka Buku <BookOpen size={20} />
                </button>
                <button 
                  onClick={onBack}
                  className="bg-indigo-500/30 backdrop-blur-md text-white border border-white/20 px-8 py-4 rounded-2xl font-black hover:bg-indigo-500/50 transition-all flex items-center justify-center gap-2 active:scale-95"
                >
                  Kembali
                </button>
              </div>
            </motion.div>
          </div>

          <div className="md:w-1/2 bg-slate-50 p-10 md:p-16 flex items-center justify-center relative">
            <motion.div
              initial={{ rotateY: -30, rotateX: 10, opacity: 0, scale: 0.8 }}
              animate={{ rotateY: -15, rotateX: 5, opacity: 1, scale: 1 }}
              transition={{ duration: 1, type: 'spring' }}
              className="relative w-full max-w-[300px] aspect-[3/4] bg-white rounded-r-2xl rounded-l-sm shadow-2xl border-y border-r border-slate-200 flex flex-col overflow-hidden group"
            >
              <div className="absolute left-0 top-0 w-4 h-full bg-gradient-to-r from-slate-300/50 to-transparent z-10"></div>
              <div className="flex-1 bg-indigo-600 p-8 flex flex-col items-center justify-center text-center relative">
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20"></div>
                <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mb-6 backdrop-blur-md border border-white/30">
                  <span className="text-4xl">🧪</span>
                </div>
                <h3 className="text-white font-black text-2xl leading-tight mb-2 uppercase">Chemistry</h3>
                <div className="h-1 w-12 bg-white/50 rounded-full mb-4"></div>
                <p className="text-indigo-200 text-[10px] font-black uppercase tracking-[0.2em]">Volume 01: Acids & Bases</p>
              </div>
              <div className="h-16 bg-white border-t border-slate-100 flex items-center justify-center px-6">
                <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                  <motion.div initial={{ width: 0 }} animate={{ width: '40%' }} transition={{ delay: 1, duration: 1.5 }} className="h-full bg-indigo-500" />
                </div>
              </div>
              <div className="absolute right-0 top-2 bottom-2 w-1.5 flex flex-col gap-0.5">
                {[...Array(15)].map((_, i) => <div key={i} className="flex-1 bg-slate-200/50 rounded-full" />)}
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-0 md:p-6 overflow-hidden">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full h-full md:h-[90vh] max-w-7xl bg-white md:rounded-[2rem] shadow-2xl flex flex-col md:flex-row overflow-hidden border border-slate-200 relative"
      >
        {/* Sidebar / Table of Contents */}
        <div className="hidden md:flex w-80 bg-slate-50 border-r border-slate-200 flex-col">
          <div className="p-8 border-b border-slate-200 bg-white">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white">
                <BookOpen size={18} />
              </div>
              <h2 className="font-black text-slate-800 tracking-tight">DAFTAR ISI</h2>
            </div>
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Materi Asam Basa</p>
          </div>
          
          <div className="flex-1 overflow-y-auto p-4 space-y-2 custom-scrollbar">
            {TOPICS.map((topic, idx) => (
              <button
                key={topic.id}
                onClick={() => setActiveTopicId(topic.id)}
                className={cn(
                  "w-full flex items-center gap-4 p-4 rounded-2xl transition-all group relative overflow-hidden",
                  activeTopicId === topic.id 
                    ? "bg-indigo-600 text-white shadow-lg shadow-indigo-200" 
                    : "hover:bg-white text-slate-600 hover:shadow-md"
                )}
              >
                <span className={cn(
                  "text-xl transition-transform group-hover:scale-110",
                  activeTopicId === topic.id ? "opacity-100" : "opacity-50"
                )}>
                  {topic.icon}
                </span>
                <div className="text-left">
                  <div className={cn(
                    "text-[10px] font-black uppercase tracking-widest mb-0.5",
                    activeTopicId === topic.id ? "text-indigo-200" : "text-slate-400"
                  )}>
                    Topik {idx + 1}
                  </div>
                  <div className="font-bold text-sm leading-tight">{topic.title}</div>
                </div>
                {activeTopicId === topic.id && (
                  <motion.div layoutId="active-pill" className="absolute left-0 w-1 h-8 bg-white rounded-full" />
                )}
              </button>
            ))}
          </div>

          <div className="p-6 border-t border-slate-200 bg-white">
            <button 
              onClick={() => setIsBookOpen(false)}
              className="w-full flex items-center justify-center gap-2 p-3 rounded-xl bg-slate-100 text-slate-600 font-bold hover:bg-slate-200 transition-all text-sm"
            >
              <ChevronLeft size={16} /> Tutup Buku
            </button>
          </div>
        </div>

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col bg-white relative">
          {/* Mobile Header */}
          <div className="md:hidden flex items-center justify-between p-4 border-b border-slate-100 bg-white sticky top-0 z-20">
            <button onClick={() => setIsBookOpen(false)} className="p-2 text-slate-400"><ChevronLeft /></button>
            <h2 className="font-black text-slate-800 text-sm truncate px-4">{activeTopic.title}</h2>
            <div className="w-10"></div>
          </div>

          {/* Content Scroll Area */}
          <div 
            ref={contentRef}
            className="flex-1 overflow-y-auto p-6 md:p-16 custom-scrollbar scroll-smooth"
          >
            <div className="max-w-3xl mx-auto">
              <motion.div
                key={activeTopicId}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <div className="mb-12">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 text-indigo-600 text-[10px] font-black uppercase tracking-widest mb-4">
                    <span>Topik {activeIndex + 1}</span>
                  </div>
                  <h1 className="text-4xl md:text-5xl font-black text-slate-900 leading-tight tracking-tight mb-6">
                    {activeTopic.title}
                  </h1>
                  <div className="h-1.5 w-20 bg-indigo-600 rounded-full"></div>
                </div>

                <div className="prose prose-slate prose-lg max-w-none prose-headings:font-black prose-headings:tracking-tight prose-p:text-slate-600 prose-p:leading-relaxed prose-strong:text-indigo-600 prose-blockquote:border-l-4 prose-blockquote:border-indigo-200 prose-blockquote:bg-indigo-50/50 prose-blockquote:p-6 prose-blockquote:rounded-r-2xl prose-blockquote:not-italic">
                  <ErrorBoundary>
                    <Markdown
                      remarkPlugins={[remarkMath]}
                      rehypePlugins={[rehypeKatex, rehypeRaw]}
                      components={{
                        code({ node, className, children, ...props }: any) {
                          const match = /language-(\w+)/.exec(className || '');
                          const content = String(children).replace(/\n$/, '');
                          
                          if (match && match[1] === 'animation') {
                            if (content === 'ArrheniusAnimation') return <ArrheniusAnimation />;
                            if (content === 'BronstedAnimation') return <BronstedAnimation />;
                            if (content === 'LewisAnimation') return <LewisAnimation />;
                          }
                          if (match && match[1] === 'component') {
                            if (content === 'DynamicPHScale') return <DynamicPHScale />;
                            if (content === 'TitrationAnimation') return <TitrationAnimation />;
                          }
                          return <code className={className} {...props}>{children}</code>;
                        }
                      }}
                    >
                      {activeTopic.content}
                    </Markdown>
                  </ErrorBoundary>
                </div>

                {/* Navigation Buttons */}
                <div className="mt-20 pt-10 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-6">
                  <div className="flex gap-4">
                    <button
                      disabled={activeIndex === 0}
                      onClick={() => setActiveTopicId(TOPICS[activeIndex - 1].id)}
                      className="flex items-center gap-2 px-6 py-3 rounded-xl bg-slate-100 text-slate-600 font-bold hover:bg-slate-200 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
                    >
                      <ChevronLeft size={18} /> Sebelumnya
                    </button>
                    <button
                      disabled={activeIndex === TOPICS.length - 1}
                      onClick={() => setActiveTopicId(TOPICS[activeIndex + 1].id)}
                      className="flex items-center gap-2 px-6 py-3 rounded-xl bg-slate-100 text-slate-600 font-bold hover:bg-slate-200 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
                    >
                      Berikutnya <ChevronRight size={18} />
                    </button>
                  </div>

                  {activeIndex === TOPICS.length - 1 && (
                    <button
                      onClick={onComplete}
                      className="w-full sm:w-auto px-8 py-4 bg-emerald-600 text-white rounded-2xl font-black shadow-xl shadow-emerald-100 hover:bg-emerald-700 transition-all flex items-center justify-center gap-2"
                    >
                      Selesaikan Modul <CheckCircle size={20} />
                    </button>
                  )}
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
