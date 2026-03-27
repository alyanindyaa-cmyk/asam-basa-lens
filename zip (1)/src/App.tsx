import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import Intro from './components/Intro';
import Dashboard from './components/Dashboard';
import Teori from './components/Teori';
import Lab from './components/Lab';
import Quiz from './components/Quiz';
import Refleksi from './components/Refleksi';
import Toast from './components/Toast';

const MODULE_INFO: Record<string, { title: string; icon: string; desc: string; color: string }> = {
  dashboard: { title: 'Pengantar', icon: '👋', desc: 'Mari mulai eksplorasi dunia asam dan basa.', color: 'from-blue-500 to-indigo-600' },
  teori: { title: 'Buku Digital', icon: '📖', desc: 'Pelajari konsep dan teori dasar asam basa.', color: 'from-emerald-500 to-teal-600' },
  lab: { title: 'Lab Interaktif', icon: '🧪', desc: 'Lakukan simulasi dan eksperimen virtual.', color: 'from-purple-500 to-pink-600' },
  quiz: { title: 'Kuis Evaluasi', icon: '📝', desc: 'Uji pemahamanmu dengan soal literasi sains.', color: 'from-orange-500 to-red-600' },
  refleksi: { title: 'Refleksi Belajar', icon: '✨', desc: 'Tuliskan pengalaman dan pemahaman barumu.', color: 'from-amber-500 to-yellow-600' }
};

export default function App() {
  const [activeModule, setActiveModule] = useState('intro'); // intro, dashboard, teori, lab, quiz, refleksi
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [targetModule, setTargetModule] = useState<string | null>(null);

  const handleNavigate = (module: string) => {
    if (module === activeModule) return;
    
    if (module === 'intro') {
      setActiveModule('intro');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    setTargetModule(module);
    setIsTransitioning(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleShowToast = (msg: string) => {
    setToastMsg(msg);
  };

  const handleTransitionComplete = () => {
    // This is called when the enter animation completes.
    // We update the active module so it renders underneath.
    if (targetModule) {
      setActiveModule(targetModule);
      
      // Small delay before hiding transition screen
      setTimeout(() => {
        setIsTransitioning(false);
        setTargetModule(null);
      }, 1000);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 font-sans text-slate-900 dark:text-slate-100 transition-colors duration-300">
      <AnimatePresence mode="wait">
        {isTransitioning && targetModule && MODULE_INFO[targetModule] && (
          <motion.div
            key="transition"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-[200] flex items-center justify-center bg-white dark:bg-slate-900"
            onAnimationComplete={() => {
              if (isTransitioning && targetModule && activeModule !== targetModule) {
                handleTransitionComplete();
              }
            }}
          >
            <div className="text-center max-w-md px-6">
              <motion.div 
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.2, type: 'spring' }}
                className={`w-24 h-24 mx-auto mb-8 rounded-3xl flex items-center justify-center text-5xl shadow-2xl bg-gradient-to-br ${MODULE_INFO[targetModule].color} text-white`}
              >
                {MODULE_INFO[targetModule].icon}
              </motion.div>
              <motion.h2 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-3xl font-black mb-4 text-slate-800 dark:text-white tracking-tight"
              >
                {MODULE_INFO[targetModule].title}
              </motion.h2>
              <motion.p 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="text-slate-500 dark:text-slate-400 font-medium"
              >
                {MODULE_INFO[targetModule].desc}
              </motion.p>
              
              <motion.div 
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 0.5, duration: 0.8, ease: "easeInOut" }}
                className={`h-1.5 w-full mt-10 rounded-full bg-gradient-to-r ${MODULE_INFO[targetModule].color} origin-left`}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {activeModule !== 'intro' && (
        <>
          <Header onHomeClick={() => handleNavigate('intro')} />
          <Sidebar
            activeModule={activeModule}
            onNavigate={handleNavigate}
            onShowToast={handleShowToast}
          />
        </>
      )}

      {activeModule === 'intro' && <Intro onStart={() => handleNavigate('dashboard')} />}
      {activeModule === 'dashboard' && <Dashboard onNavigate={handleNavigate} />}
      {activeModule === 'teori' && <Teori onNavigate={handleNavigate} onShowToast={handleShowToast} />}
      {activeModule === 'lab' && <Lab onNavigate={handleNavigate} onShowToast={handleShowToast} />}
      {activeModule === 'quiz' && <Quiz onNavigate={handleNavigate} onShowToast={handleShowToast} />}
      {activeModule === 'refleksi' && <Refleksi onNavigate={handleNavigate} onShowToast={handleShowToast} />}

      <Toast message={toastMsg} onClose={() => setToastMsg(null)} />
    </div>
  );
}
