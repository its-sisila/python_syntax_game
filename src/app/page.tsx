'use client';

import React, { useState } from 'react';
import Dashboard, { DashboardStats } from '../components/Dashboard';
import Flashcard from '../components/Flashcard';
import Quiz from '../components/Quiz';
import Sandbox from '../components/Sandbox';
import { flashcards, quizQuestions, sandboxExercises } from '../data/exercises';

export default function Home() {
  const [activeTab, setActiveTab] = useState<'flashcards' | 'quiz' | 'sandbox'>('flashcards');
  
  // States for cycling through content
  const [flashcardIndex, setFlashcardIndex] = useState(0);
  const [sandboxIndex, setSandboxIndex] = useState(0);
  const [quizCompleted, setQuizCompleted] = useState(false);
  const [quizScore, setQuizScore] = useState(0);

  // Helper to trigger dashboard updates
  const updateDashboard = (xpGain: number, mastered: boolean = false) => {
    const saved = localStorage.getItem('python_memo_stats');
    if (saved) {
      const stats: DashboardStats = JSON.parse(saved);
      stats.xp += xpGain;
      
      if (mastered) {
        stats.masteredCards += 1;
      }

      // Check level up (every 100 XP * current level)
      let xpNextLevel = stats.level * 100;
      while (stats.xp >= xpNextLevel) {
        stats.xp -= xpNextLevel;
        stats.level += 1;
        xpNextLevel = stats.level * 100;
      }

      localStorage.setItem('python_memo_stats', JSON.stringify(stats));
      window.dispatchEvent(new Event('statsUpdated'));
    }
  };

  const handleFlashcardMastered = (id: string) => {
    updateDashboard(10, true);
    nextFlashcard();
  };

  const handleFlashcardReview = (id: string) => {
    updateDashboard(2, false);
    nextFlashcard();
  };

  const nextFlashcard = () => {
    setFlashcardIndex((prev) => (prev + 1) % flashcards.length);
  };

  const handleQuizComplete = (score: number, total: number) => {
    updateDashboard(score * 15, false);
    setQuizScore(score);
    setQuizCompleted(true);
  };

  const handleSandboxSuccess = (id: string) => {
    updateDashboard(30, true);
    setSandboxIndex((prev) => (prev + 1) % sandboxExercises.length);
  };

  return (
    <main className="min-h-screen p-4 md:p-8 flex flex-col items-center">
      <header className="w-full max-w-4xl text-center mb-8">
        <h1 className="text-4xl md:text-6xl font-bold hacker-text mb-4 tracking-tighter">
          PY_MEMO<span className="text-[var(--accent)]">_NET</span>
        </h1>
        <p className="opacity-60 font-mono tracking-widest text-sm uppercase">Neural Syntax Training Interface v1.0</p>
      </header>

      <Dashboard />

      {/* Navigation Tabs */}
      <div className="w-full max-w-4xl flex gap-4 mb-8 overflow-x-auto pb-2">
        <button
          onClick={() => setActiveTab('flashcards')}
          className={`flex-1 min-w-[120px] py-3 px-4 rounded border uppercase tracking-widest text-sm font-bold transition-all ${
            activeTab === 'flashcards' 
              ? 'border-[var(--foreground)] bg-[var(--foreground)]/10 text-[var(--foreground)] shadow-[0_0_10px_rgba(0,255,65,0.2)]' 
              : 'border-[var(--card-border)] bg-[#050505] text-gray-400 hover:border-[var(--accent)] hover:text-white'
          }`}
        >
          Training Deck
        </button>
        <button
          onClick={() => setActiveTab('quiz')}
          className={`flex-1 min-w-[120px] py-3 px-4 rounded border uppercase tracking-widest text-sm font-bold transition-all ${
            activeTab === 'quiz' 
              ? 'border-[var(--foreground)] bg-[var(--foreground)]/10 text-[var(--foreground)] shadow-[0_0_10px_rgba(0,255,65,0.2)]' 
              : 'border-[var(--card-border)] bg-[#050505] text-gray-400 hover:border-[var(--accent)] hover:text-white'
          }`}
        >
          Combat Sim
        </button>
        <button
          onClick={() => setActiveTab('sandbox')}
          className={`flex-1 min-w-[120px] py-3 px-4 rounded border uppercase tracking-widest text-sm font-bold transition-all ${
            activeTab === 'sandbox' 
              ? 'border-[var(--foreground)] bg-[var(--foreground)]/10 text-[var(--foreground)] shadow-[0_0_10px_rgba(0,255,65,0.2)]' 
              : 'border-[var(--card-border)] bg-[#050505] text-gray-400 hover:border-[var(--accent)] hover:text-white'
          }`}
        >
          Live Sandbox
        </button>
      </div>

      {/* Main Content Area */}
      <div className="w-full max-w-4xl relative min-h-[400px]">
        {activeTab === 'flashcards' && (
          <div className="transition-opacity duration-500 ease-in-out opacity-100">
            <div className="text-center mb-6 text-xs opacity-50 uppercase tracking-widest font-mono">
              Module: Syntax Memorization
            </div>
            <Flashcard 
              flashcard={flashcards[flashcardIndex]}
              onMastered={handleFlashcardMastered}
              onReviewNeeded={handleFlashcardReview}
            />
          </div>
        )}

        {activeTab === 'quiz' && (
          <div className="transition-opacity duration-500 ease-in-out opacity-100">
            <div className="text-center mb-6 text-xs opacity-50 uppercase tracking-widest font-mono">
              Module: Rapid Threat Assessment
            </div>
            
            {!quizCompleted ? (
              <Quiz 
                questions={quizQuestions}
                onComplete={handleQuizComplete}
              />
            ) : (
              <div className="w-full max-w-lg mx-auto hacker-box p-8 rounded-lg text-center border-[var(--foreground)] shadow-[0_0_20px_rgba(0,255,65,0.2)]">
                <h3 className="text-2xl font-bold mb-4 hacker-text">SIMULATION COMPLETE</h3>
                <p className="text-lg mb-6">You scored <span className="text-[var(--foreground)] font-bold">{quizScore}</span> out of {quizQuestions.length}</p>
                <button 
                  onClick={() => setQuizCompleted(false)}
                  className="px-6 py-3 bg-[var(--foreground)] text-black font-bold uppercase rounded hover:bg-[var(--accent-light)] transition-colors tracking-widest w-full"
                >
                  Restart Simulation
                </button>
              </div>
            )}
          </div>
        )}

        {activeTab === 'sandbox' && (
          <div className="transition-opacity duration-500 ease-in-out opacity-100">
            <div className="text-center mb-6 text-xs opacity-50 uppercase tracking-widest font-mono">
              Module: Structural Validation
            </div>
            <Sandbox 
              exercise={sandboxExercises[sandboxIndex]}
              onSuccess={handleSandboxSuccess}
            />
          </div>
        )}
      </div>
    </main>
  );
}
