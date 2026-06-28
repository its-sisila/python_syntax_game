'use client';

import React, { useEffect, useState } from 'react';

export interface DashboardStats {
  streak: number;
  lastActive: string | null;
  xp: number;
  level: number;
  masteredCards: number;
}

export default function Dashboard() {
  const [stats, setStats] = useState<DashboardStats>({
    streak: 0,
    lastActive: null,
    xp: 0,
    level: 1,
    masteredCards: 0
  });

  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // Client-side state loading from localStorage
    setMounted(true);
    const saved = localStorage.getItem('python_memo_stats');
    if (saved) {
      try {
        const parsed: DashboardStats = JSON.parse(saved);
        
        // Simple streak logic
        const today = new Date().toDateString();
        if (parsed.lastActive !== today) {
          const yesterday = new Date();
          yesterday.setDate(yesterday.getDate() - 1);
          
          if (parsed.lastActive === yesterday.toDateString()) {
            parsed.streak += 1;
          } else if (parsed.lastActive !== null) {
            parsed.streak = 1; // Streak broken, start fresh today
          }
          parsed.lastActive = today;
          
          localStorage.setItem('python_memo_stats', JSON.stringify(parsed));
        }
        
        setStats(parsed);
      } catch (e) {
        console.error("Failed to parse stats", e);
      }
    } else {
      // First visit
      const initial: DashboardStats = {
        streak: 1,
        lastActive: new Date().toDateString(),
        xp: 0,
        level: 1,
        masteredCards: 0
      };
      localStorage.setItem('python_memo_stats', JSON.stringify(initial));
      setStats(initial);
    }
  }, []);

  // Listen for custom events to update stats dynamically
  useEffect(() => {
    const handleStatsUpdate = () => {
      const saved = localStorage.getItem('python_memo_stats');
      if (saved) {
        setStats(JSON.parse(saved));
      }
    };

    window.addEventListener('statsUpdated', handleStatsUpdate);
    return () => window.removeEventListener('statsUpdated', handleStatsUpdate);
  }, []);

  // Avoid hydration mismatch by not rendering until mounted
  if (!mounted) return <div className="hacker-box max-w-4xl mx-auto p-6 rounded-lg mb-8 h-32 flex items-center justify-center animate-pulse text-[var(--foreground)] tracking-widest text-sm">INITIALIZING SYSTEM DASHBOARD...</div>;

  const xpNextLevel = stats.level * 100;
  const xpProgress = Math.min((stats.xp / xpNextLevel) * 100, 100);

  return (
    <div className="w-full max-w-4xl mx-auto hacker-box p-6 rounded-lg mb-8 grid grid-cols-1 md:grid-cols-3 gap-6 relative overflow-hidden">
      {/* Decorative scanning line */}
      <div className="absolute top-0 left-0 w-full h-0.5 bg-[var(--foreground)] opacity-50 shadow-[0_0_15px_var(--foreground)] animate-[pulse_2s_infinite]" />
      
      {/* Streak */}
      <div className="flex flex-col items-center justify-center p-6 border border-[var(--card-border)] bg-[#050505] rounded shadow-inner">
        <div className="text-xs text-[var(--foreground)] uppercase tracking-widest mb-3 opacity-80 font-bold">Daily Streak</div>
        <div className="text-5xl font-bold hacker-text flex items-center gap-3">
          <span className="text-[var(--accent)] filter drop-shadow-[0_0_10px_rgba(0,255,65,0.5)]">🔥</span> {stats.streak}
        </div>
      </div>

      {/* Level & XP */}
      <div className="flex flex-col justify-center p-6 border border-[var(--card-border)] bg-[#050505] rounded md:col-span-2 shadow-inner">
        <div className="flex justify-between items-end mb-3">
          <div className="text-base font-bold text-white tracking-widest">
            LEVEL <span className="text-[var(--foreground)]">{stats.level}</span>
            <span className="opacity-40 font-normal ml-3 text-xs border-l border-gray-700 pl-3">PROTOCOL {stats.level >= 5 ? 'EXPERT' : 'NOVICE'}</span>
          </div>
          <div className="text-xs font-mono opacity-80 hacker-text">{stats.xp} / {xpNextLevel} XP</div>
        </div>
        
        {/* XP Progress Bar */}
        <div className="w-full h-6 bg-black border border-[var(--card-border)] rounded-sm overflow-hidden relative shadow-inner">
          {/* Background grid pattern */}
          <div className="absolute inset-0 opacity-10 bg-[linear-gradient(90deg,transparent_95%,var(--foreground)_100%)] bg-[length:10px_100%]" />
          
          {/* Progress fill */}
          <div 
            className="h-full bg-[var(--foreground)] transition-all duration-1000 ease-out shadow-[0_0_15px_var(--foreground)] relative"
            style={{ width: `${xpProgress}%` }}
          >
            {/* Leading edge highlight */}
            <div className="absolute top-0 right-0 bottom-0 w-1 bg-white opacity-80 animate-pulse" />
          </div>
        </div>
        
        <div className="mt-4 flex gap-4 text-xs font-mono opacity-50 justify-between uppercase">
          <span>Mastered Nodes: <span className="text-[var(--foreground)]">{stats.masteredCards}</span></span>
          <span>Next Unlock: Lvl {stats.level + 1}</span>
        </div>
      </div>
    </div>
  );
}
