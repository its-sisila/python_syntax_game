'use client';

import React, { useState } from 'react';
import { Flashcard as FlashcardType } from '../data/exercises';

interface FlashcardProps {
  flashcard: FlashcardType;
  onMastered: (id: string) => void;
  onReviewNeeded: (id: string) => void;
}

export default function Flashcard({ flashcard, onMastered, onReviewNeeded }: FlashcardProps) {
  const [isFlipped, setIsFlipped] = useState(false);

  const handleFlip = () => {
    setIsFlipped(!isFlipped);
  };

  const handleAction = (e: React.MouseEvent, action: 'mastered' | 'review') => {
    e.stopPropagation(); // prevent flipping when clicking buttons
    if (action === 'mastered') {
      onMastered(flashcard.id);
    } else {
      onReviewNeeded(flashcard.id);
    }
    // Reset flip state for the next card immediately
    setIsFlipped(false);
  };

  return (
    <div className="w-full max-w-lg mx-auto perspective-1000 h-80 mb-8">
      <div 
        className={`relative w-full h-full transition-transform duration-500 transform-style-3d cursor-pointer ${isFlipped ? 'rotate-y-180' : ''}`}
        onClick={handleFlip}
      >
        {/* Front of card */}
        <div className="absolute w-full h-full backface-hidden hacker-box flex flex-col items-center justify-center p-8 text-center rounded-lg">
          <span className="absolute top-4 right-6 text-xs opacity-50 uppercase tracking-widest">{flashcard.difficulty}</span>
          <h3 className="text-2xl font-bold hacker-text mb-6 glitch" data-text="Question">Question</h3>
          <p className="text-xl">{flashcard.front}</p>
          <div className="absolute bottom-4 opacity-50 text-sm animate-pulse">Click to reveal answer...</div>
        </div>

        {/* Back of card */}
        <div className="absolute w-full h-full backface-hidden hacker-box rotate-y-180 flex flex-col items-center justify-center p-6 text-center rounded-lg border-[var(--accent)]">
          <h3 className="text-xl font-bold hacker-text mb-4">Answer</h3>
          <pre className="text-sm bg-black/80 border border-gray-800 p-4 rounded text-left overflow-x-auto w-full">
            <code>{flashcard.back}</code>
          </pre>
          
          <div className="flex gap-4 mt-6">
            <button 
              onClick={(e) => handleAction(e, 'review')}
              className="px-4 py-2 border border-[var(--error)] text-[var(--error)] hover:bg-[var(--error)] hover:text-black transition-colors rounded uppercase text-sm font-bold"
            >
              Needs Review
            </button>
            <button 
              onClick={(e) => handleAction(e, 'mastered')}
              className="px-4 py-2 border border-[var(--foreground)] text-[var(--foreground)] hover:bg-[var(--foreground)] hover:text-black transition-colors rounded uppercase text-sm font-bold"
            >
              Mastered
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
