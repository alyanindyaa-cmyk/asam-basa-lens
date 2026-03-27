import React, { useState, useEffect, useRef } from 'react';
import { REFLEKSI_QS } from '../data';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle, XCircle, Info, Award } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

interface QuizProps {
  onNavigate: (module: string) => void;
  onShowToast: (msg: string) => void;
}

export default function Quiz({ onNavigate, onShowToast }: QuizProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<number[]>(new Array(REFLEKSI_QS.length).fill(-1));
  const [isAnswerChecked, setIsAnswerChecked] = useState<boolean[]>(new Array(REFLEKSI_QS.length).fill(false));
  const [showResults, setShowResults] = useState(false);

  const correctSound = useRef<HTMLAudioElement | null>(null);
  const wrongSound = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    correctSound.current = new Audio('https://assets.mixkit.co/active_storage/sfx/2000/2000-preview.mp3');
    wrongSound.current = new Audio('https://assets.mixkit.co/active_storage/sfx/2003/2003-preview.mp3');
  }, []);

  const playSound = (type: 'correct' | 'wrong') => {
    try {
      if (type === 'correct' && correctSound.current) {
        correctSound.current.currentTime = 0;
        correctSound.current.play().catch(e => console.log('Audio play failed:', e));
      } else if (type === 'wrong' && wrongSound.current) {
        wrongSound.current.currentTime = 0;
        wrongSound.current.play().catch(e => console.log('Audio play failed:', e));
      }
    } catch (e) {
      console.log('Audio play failed:', e);
    }
  };

  useEffect(() => {
    // Load saved progress
    const savedAnswers = localStorage.getItem('quiz_answers');
    const savedChecked = localStorage.getItem('quiz_checked');
    const savedCurrent = localStorage.getItem('quiz_current');
    
    if (savedAnswers && savedChecked) {
      setAnswers(JSON.parse(savedAnswers));
      setIsAnswerChecked(JSON.parse(savedChecked));
      if (savedCurrent) setCurrentQuestion(parseInt(savedCurrent));
    }
  }, []);

  // Save progress whenever it changes
  useEffect(() => {
    localStorage.setItem('quiz_answers', JSON.stringify(answers));
    localStorage.setItem('quiz_checked', JSON.stringify(isAnswerChecked));
    localStorage.setItem('quiz_current', currentQuestion.toString());
  }, [answers, isAnswerChecked, currentQuestion]);

  const handleAnswer = (optIndex: number) => {
    if (isAnswerChecked[currentQuestion]) return;
    const newAnswers = [...answers];
    newAnswers[currentQuestion] = optIndex;
    setAnswers(newAnswers);
  };

  const handleCheckAnswer = () => {
    const newChecked = [...isAnswerChecked];
    newChecked[currentQuestion] = true;
    setIsAnswerChecked(newChecked);
    
    // Play sound
    if (answers[currentQuestion] === REFLEKSI_QS[currentQuestion].correct) {
      playSound('correct');
    } else {
      playSound('wrong');
    }
  };

  const handleNext = () => {
    if (currentQuestion < REFLEKSI_QS.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setShowResults(true);
    }
  };

  const handlePrev = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const calculateScore = () => {
    let score = 0;
    answers.forEach((ans, idx) => {
      if (ans === REFLEKSI_QS[idx].correct) {
        score++;
      }
    });
    return Math.round((score / REFLEKSI_QS.length) * 100);
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setAnswers(new Array(REFLEKSI_QS.length).fill(-1));
    setIsAnswerChecked(new Array(REFLEKSI_QS.length).fill(false));
    setShowResults(false);
    localStorage.removeItem('quiz_answers');
    localStorage.removeItem('quiz_checked');
    localStorage.removeItem('quiz_current');
  };

  if (showResults) {
    const score = calculateScore();
    return (
      <div className="pt-20 pb-20 px-4 md:px-5 max-w-3xl mx-auto animate-fade-in">
        <div className="bg-white rounded-3xl p-8 shadow-xl border border-slate-100 text-center relative overflow-hidden">
          {score === 100 && (
            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-yellow-400 via-amber-500 to-yellow-400"></div>
          )}
          <h2 className="text-3xl font-black text-slate-800 mb-2">Hasil Quiz</h2>
          <p className="text-slate-500 font-bold mb-8">Evaluasi Pemahaman Asam-Basa</p>
          
          <div className="text-6xl mb-4 flex justify-center">
            {score === 100 ? (
              <motion.div 
                initial={{ scale: 0, rotate: -180 }} 
                animate={{ scale: 1, rotate: 0 }} 
                transition={{ type: 'spring', bounce: 0.5 }}
                className="relative"
              >
                <Award size={80} className="text-amber-500 drop-shadow-lg" />
                <div className="absolute -top-2 -right-2 text-2xl">✨</div>
              </motion.div>
            ) : score >= 80 ? '🏆' : score >= 60 ? '👍' : '📚'}
          </div>
          <div className={`text-5xl font-black mb-2 ${score === 100 ? 'text-amber-500' : score >= 80 ? 'text-emerald-500' : score >= 60 ? 'text-blue-500' : 'text-red-500'}`}>
            {score}%
          </div>
          
          {score === 100 && (
            <div className="inline-block bg-amber-100 text-amber-700 px-4 py-1 rounded-full text-sm font-black tracking-widest uppercase mb-6 border border-amber-200 shadow-sm">
              Lencana Master Kimia Diperoleh!
            </div>
          )}
          
          <p className="text-lg font-bold text-slate-700 mb-8 mt-4">
            {score === 100 ? 'Sempurna! Kamu adalah Master Asam-Basa!' : score >= 80 ? 'Luar biasa! Pemahamanmu sangat kuat.' : score >= 60 ? 'Bagus! Tapi masih ada ruang untuk perbaikan.' : 'Terus berlatih! Coba pelajari lagi materi teori.'}
          </p>
          
          <div className="flex gap-4 justify-center">
            <button onClick={resetQuiz} className="px-6 py-3 rounded-xl border-2 border-slate-200 font-black text-slate-600 hover:bg-slate-50 transition-colors">
              🔄 Ulangi Quiz
            </button>
            <button onClick={() => onNavigate('dashboard')} className="px-6 py-3 rounded-xl bg-indigo-600 text-white font-black shadow-md hover:bg-indigo-700 transition-colors">
              🏠 Kembali ke Dashboard
            </button>
          </div>
        </div>
      </div>
    );
  }

  const q = REFLEKSI_QS[currentQuestion];
  const isChecked = isAnswerChecked[currentQuestion];
  const selectedAnswer = answers[currentQuestion];
  const isCorrect = selectedAnswer === q.correct;

  return (
    <div className="pt-20 pb-20 px-4 md:px-5 max-w-3xl mx-auto animate-fade-in">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="w-8 h-8 rounded-lg bg-amber-500 text-white flex items-center justify-center font-black text-sm">04</span>
            <h1 className="text-2xl font-black tracking-tighter text-slate-800">Quiz Evaluasi</h1>
          </div>
          <p className="text-slate-500 font-bold text-sm">Uji pemahamanmu tentang asam-basa</p>
        </div>
        <div className="text-right">
          <p className="text-xs font-black text-slate-400 uppercase tracking-widest">Soal</p>
          <p className="text-xl font-black text-indigo-600">{currentQuestion + 1} <span className="text-slate-400 text-sm">/ {REFLEKSI_QS.length}</span></p>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 md:p-8 shadow-xl border border-slate-100 dark:border-slate-700 mb-6 transition-colors duration-300">
        <div className="text-lg font-black text-slate-800 dark:text-slate-100 mb-6 leading-relaxed prose prose-slate dark:prose-invert max-w-none">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>{q.q}</ReactMarkdown>
        </div>
        
        {q.image && (
          <div className="mb-6 flex justify-center">
            <img src={q.image} alt="Ilustrasi Soal" className="max-w-full h-auto rounded-xl border border-slate-200 shadow-sm" style={{ maxHeight: '300px' }} />
          </div>
        )}
        
        <div className="flex flex-col gap-3">
          {q.opts.map((opt, idx) => {
            let btnClass = 'border-slate-200 hover:border-indigo-300 text-slate-700 hover:bg-slate-50';
            let iconClass = 'border-slate-300';
            
            if (selectedAnswer === idx) {
              btnClass = 'border-indigo-500 bg-indigo-50 text-indigo-800 shadow-sm';
              iconClass = 'border-indigo-500 bg-indigo-500';
            }
            
            if (isChecked) {
              if (idx === q.correct) {
                btnClass = 'border-emerald-500 bg-emerald-50 text-emerald-800 shadow-sm';
                iconClass = 'border-emerald-500 bg-emerald-500';
              } else if (selectedAnswer === idx && idx !== q.correct) {
                btnClass = 'border-red-500 bg-red-50 text-red-800 shadow-sm';
                iconClass = 'border-red-500 bg-red-500';
              } else {
                btnClass = 'border-slate-200 text-slate-400 opacity-60 cursor-not-allowed';
              }
            }

            return (
              <button
                key={idx}
                onClick={() => handleAnswer(idx)}
                disabled={isChecked}
                className={`text-left p-4 rounded-xl border-2 transition-all ${btnClass}`}
              >
                <div className="flex items-start gap-3">
                  <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center shrink-0 mt-0.5 ${iconClass}`}>
                    {selectedAnswer === idx && !isChecked && <div className="w-2 h-2 rounded-full" style={{ backgroundColor: '#ffffff' }}></div>}
                    {isChecked && idx === q.correct && <CheckCircle size={14} className="text-white" />}
                    {isChecked && selectedAnswer === idx && idx !== q.correct && <XCircle size={14} className="text-white" />}
                  </div>
                  <span className="font-bold text-sm leading-relaxed">{opt}</span>
                </div>
              </button>
            );
          })}
        </div>

        <AnimatePresence>
          {isChecked && (
            <motion.div
              initial={{ opacity: 0, height: 0, marginTop: 0 }}
              animate={{ opacity: 1, height: 'auto', marginTop: 24 }}
              exit={{ opacity: 0, height: 0, marginTop: 0 }}
              className="overflow-hidden"
            >
              <div className={`p-5 rounded-xl border-2 ${isCorrect ? 'bg-emerald-50 border-emerald-200' : 'bg-red-50 border-red-200'}`}>
                <div className="flex items-start gap-3">
                  <div className={`shrink-0 mt-0.5 ${isCorrect ? 'text-emerald-600' : 'text-red-600'}`}>
                    {isCorrect ? <CheckCircle size={24} /> : <XCircle size={24} />}
                  </div>
                  <div>
                    <h4 className={`font-black mb-1 ${isCorrect ? 'text-emerald-800' : 'text-red-800'}`}>
                      {isCorrect ? 'Jawaban Benar!' : 'Jawaban Kurang Tepat'}
                    </h4>
                    <p className="text-sm font-medium text-slate-700 leading-relaxed">
                      {q.explain}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="flex justify-between">
        <button
          onClick={handlePrev}
          disabled={currentQuestion === 0}
          className="px-6 py-3 rounded-xl border-2 border-slate-200 font-black text-slate-500 hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          ← Sebelumnya
        </button>
        
        {!isChecked ? (
          <button
            onClick={handleCheckAnswer}
            disabled={selectedAnswer === -1}
            className="px-6 py-3 rounded-xl bg-indigo-600 text-white font-black shadow-md hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            Cek Jawaban
          </button>
        ) : (
          <button
            onClick={handleNext}
            className="px-6 py-3 rounded-xl bg-emerald-600 text-white font-black shadow-md hover:bg-emerald-700 transition-colors"
          >
            {currentQuestion === REFLEKSI_QS.length - 1 ? 'Selesai & Lihat Hasil 🏆' : 'Selanjutnya →'}
          </button>
        )}
      </div>
    </div>
  );
}
