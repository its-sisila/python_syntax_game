'use client';

import React, { useState } from 'react';
import { SandboxExercise } from '../data/exercises';

interface SandboxProps {
  exercise: SandboxExercise;
  onSuccess: (id: string) => void;
}

export default function Sandbox({ exercise, onSuccess }: SandboxProps) {
  const [code, setCode] = useState(exercise.initialCode);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  const handleRun = () => {
    try {
      // Basic structural validation using Regex as defined in the exercise
      const regex = new RegExp(exercise.expectedPattern, 's');
      if (regex.test(code)) {
        setFeedback({ type: 'success', message: 'EXECUTION SUCCESS: Pattern match verified. Access Granted.' });
        // Give a slight delay before triggering success to let user see feedback
        setTimeout(() => onSuccess(exercise.id), 2000);
      } else {
        setFeedback({ type: 'error', message: 'EXECUTION FAILED: Code does not match expected structural pattern.' });
      }
    } catch (e) {
      setFeedback({ type: 'error', message: 'SYSTEM ERROR: Validation failed.' });
    }
  };

  const handleReset = () => {
    setCode(exercise.initialCode);
    setFeedback(null);
  };

  return (
    <div className="w-full max-w-2xl mx-auto hacker-box rounded-lg overflow-hidden mb-8 shadow-[0_0_15px_rgba(0,255,65,0.15)]">
      {/* Header */}
      <div className="bg-[var(--card-border)] p-4 flex justify-between items-center border-b border-[var(--accent)]">
        <div>
          <span className="text-[var(--foreground)] text-xs uppercase tracking-widest mr-4">{exercise.difficulty}</span>
          <h3 className="text-lg font-bold inline hacker-text">{exercise.title}</h3>
        </div>
        <div className="flex gap-2">
          <div className="w-3 h-3 rounded-full bg-red-500 shadow-[0_0_5px_red]"></div>
          <div className="w-3 h-3 rounded-full bg-yellow-500 shadow-[0_0_5px_yellow]"></div>
          <div className="w-3 h-3 rounded-full bg-green-500 shadow-[0_0_5px_green]"></div>
        </div>
      </div>
      
      {/* Description */}
      <div className="p-4 border-b border-[var(--card-border)] bg-black/40">
        <p className="text-sm opacity-90">{exercise.description}</p>
      </div>

      {/* Code Editor Area */}
      <div className="p-4 relative bg-[#050505]">
        <textarea
          value={code}
          onChange={(e) => setCode(e.target.value)}
          className="w-full h-56 bg-transparent text-[var(--foreground)] font-mono p-2 rounded focus:outline-none resize-none text-sm"
          spellCheck="false"
        />
        <div className="absolute bottom-6 right-6 opacity-20 text-xs pointer-events-none tracking-widest font-bold">
          TERMINAL v2.4
        </div>
      </div>

      {/* Feedback Panel */}
      {feedback && (
        <div className={`mx-4 mb-4 p-3 rounded-sm text-sm font-mono border animate-[fade-in_0.3s_ease-out] ${
          feedback.type === 'success' 
            ? 'border-[var(--foreground)] bg-[var(--foreground)]/10 text-[var(--foreground)] shadow-[0_0_10px_rgba(0,255,65,0.2)]' 
            : 'border-[var(--error)] bg-[var(--error)]/10 text-[var(--error)] shadow-[0_0_10px_rgba(255,51,51,0.2)]'
        }`}>
          {feedback.message}
        </div>
      )}

      {/* Actions */}
      <div className="p-4 bg-[var(--card-border)] flex justify-end gap-4 border-t border-gray-800">
        <button 
          onClick={handleReset}
          className="px-4 py-2 text-sm text-gray-400 hover:text-white transition-colors uppercase tracking-wider"
        >
          Reset
        </button>
        <button 
          onClick={handleRun}
          className="px-6 py-2 bg-[var(--foreground)] text-black font-bold uppercase rounded hover:bg-[var(--accent-light)] transition-colors tracking-widest"
        >
          Execute
        </button>
      </div>
    </div>
  );
}
