import React from 'react';

interface SidebarProps {
  activeModule: string;
  onNavigate: (module: string) => void;
  onShowToast: (msg: string) => void;
}

export default function Sidebar({ activeModule, onNavigate, onShowToast }: SidebarProps) {
  const items = [
    { id: 'intro', icon: '🏠', label: 'Halaman Awal' },
    { id: 'dashboard', icon: '🔎', label: 'Pengantar' },
    { id: 'teori', icon: '📚', label: 'Teori' },
    { id: 'lab', icon: '🧪', label: 'Lab Interaktif' },
    { id: 'quiz', icon: '🏆', label: 'Quiz' },
    { id: 'refleksi', icon: '🧠', label: 'Refleksi' },
  ];

  return (
    <nav className="fixed right-3 top-1/2 -translate-y-1/2 flex flex-col gap-2 z-60">
      {items.map((item) => {
        const isActive = activeModule === item.id || (activeModule === 'intro' && item.id === 'dashboard');
        return (
          <div
            key={item.id}
            className={`w-10 h-10 rounded-xl flex items-center justify-center text-[1.1rem] cursor-pointer transition-transform relative group shadow-md ${
              isActive ? 'bg-white dark:bg-slate-800 border-2 border-indigo-400 scale-110' : 'bg-white/85 dark:bg-slate-800/85 border border-white dark:border-slate-700 hover:scale-110 hover:shadow-lg'
            }`}
            onClick={() => {
              if (['intro', 'dashboard', 'teori', 'lab', 'quiz', 'refleksi'].includes(item.id)) {
                onNavigate(item.id);
              } else {
                onShowToast(`Navigasi ke ${item.label}`);
              }
            }}
          >
            <span>{item.icon}</span>
            <span className="absolute right-[calc(100%+10px)] top-1/2 -translate-y-1/2 translate-x-1.5 bg-white/95 dark:bg-slate-800/95 text-slate-800 dark:text-slate-100 text-[10px] font-extrabold px-3 py-1.5 rounded-lg border border-indigo-100 dark:border-slate-700 shadow-md whitespace-nowrap opacity-0 pointer-events-none transition-all group-hover:opacity-100 group-hover:translate-x-0">
              {item.label}
            </span>
          </div>
        );
      })}
    </nav>
  );
}
