'use client';

import React, { useState } from 'react';
import { QuizQuestion } from '../data/exercises';

interface QuizProps {
  questions: QuizQuestion[];
  onComplete: (score: number, total: number) => void;
}

export default function Quiz({ questions, onComplete }: QuizProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);

  // Fallback in case of empty array
  if (!questions || questions.length === 0) {
    return <div className="hacker-box p-4 text-center text-red-500">NO DATA FOUND</div>;
  }

  const currentQuestion = questions[currentIndex];

  const handleSelect = (index: number) => {
    if (isAnswered) return;
    
    setSelectedAnswer(index);
    setIsAnswered(true);
    
    if (index === currentQuestion.correctAnswer) {
      setScore(prev => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(prev => prev + 1);
      setSelectedAnswer(null);
      setIsAnswered(false);
    } else {
      // We need to use the latest score here. If they just got it right, score in state might be slightly delayed in this closure if we aren't careful, 
      // but since they have to click "Next Sequence", the state is already updated.
      onComplete(score, questions.length);
    }
  };

  return (
    <div className="w-full max-w-lg mx-auto hacker-box p-8 rounded-lg mb-8 relative overflow-hidden">
      {/* Progress Bar */}
      <div className="absolute top-0 left-0 h-1 bg-[var(--card-border)] w-full">
        <div 
          className="h-full bg-[var(--foreground)] transition-all duration-300 shadow-[0_0_10px_var(--foreground)]" 
          style={{ width: `${((currentIndex) / questions.length) * 100}%` }}
        />
      </div>

      <div className="flex justify-between items-center mb-6 text-sm opacity-60">
        <span className="uppercase tracking-widest text-[var(--foreground)]">{currentQuestion.difficulty}</span>
        <span>SEQUENCE {currentIndex + 1}/{questions.length}</span>
      </div>

      <h3 className="text-xl font-bold mb-6 text-white hacker-text">{currentQuestion.question}</h3>

      <div className="space-y-3">
        {currentQuestion.options.map((option, index) => {
          let buttonClasses = "w-full text-left p-4 rounded border transition-all duration-200 ";
          
          if (!isAnswered) {
            buttonClasses += selectedAnswer === index 
              ? "border-[var(--foreground)] bg-[var(--foreground)] text-black" 
              : "border-[var(--card-border)] hover:border-[var(--accent)] hover:bg-[var(--card-bg)]";
          } else {
            if (index === currentQuestion.correctAnswer) {
              buttonClasses += "border-[var(--foreground)] bg-[var(--foreground)]/20 text-[var(--foreground)] shadow-[0_0_10px_rgba(0,255,65,0.2)]";
            } else if (selectedAnswer === index) {
              buttonClasses += "border-[var(--error)] bg-[var(--error)]/20 text-[var(--error)] shadow-[0_0_10px_rgba(255,51,51,0.2)]";
            } else {
              buttonClasses += "border-[var(--card-border)] opacity-30 cursor-not-allowed";
            }
          }

          return (
            <button
              key={index}
              onClick={() => handleSelect(index)}
              disabled={isAnswered}
              className={buttonClasses}
            >
              <code className="font-mono">{option}</code>
            </button>
          );
        })}
      </div>

      {isAnswered && (
        <div className="mt-6 p-4 border border-[var(--accent)] rounded bg-black/40 animate-[fade-in_0.3s_ease-out]">
          <p className="text-sm">
            <span className={selectedAnswer === currentQuestion.correctAnswer ? "text-[var(--foreground)] font-bold mr-2" : "text-[var(--error)] font-bold mr-2"}>
              {selectedAnswer === currentQuestion.correctAnswer ? "ACCESS GRANTED:" : "ACCESS DENIED:"}
            </span>
            {currentQuestion.explanation}
          </p>
          <button 
            onClick={handleNext}
            className="mt-4 px-6 py-2 bg-[var(--foreground)] text-black font-bold uppercase rounded hover:bg-[var(--accent-light)] transition-colors w-full tracking-wider"
          >
            {currentIndex < questions.length - 1 ? 'Next Sequence >>' : 'Complete Override'}
          </button>
        </div>
      )}
    </div>
  );
}
