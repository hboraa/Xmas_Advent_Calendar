import React, { useState } from 'react';
import { MBTI_QUESTIONS, MBTI_RESULTS } from '../constants';
import { Button } from './Button';
import { UserProfile } from '../types';

interface MBTITestProps {
  onComplete: (profile: UserProfile) => void;
}

export const MBTITest: React.FC<MBTITestProps> = ({ onComplete }) => {
  const [step, setStep] = useState(0);
  const [scores, setScores] = useState<Record<string, number>>({ E:0, I:0, S:0, N:0, T:0, F:0, J:0, P:0 });
  const [name, setName] = useState('');
  const [showNameInput, setShowNameInput] = useState(true);

  const handleAnswer = (type: string) => {
    setScores(prev => ({ ...prev, [type]: prev[type] + 1 }));
    if (step < MBTI_QUESTIONS.length - 1) {
      setStep(prev => prev + 1);
    } else {
      finishTest();
    }
  };

  const finishTest = () => {
    // Simple logic to determine type
    const mbti = [
      scores.E >= scores.I ? 'E' : 'I',
      scores.S >= scores.N ? 'S' : 'N',
      scores.T >= scores.F ? 'T' : 'F',
      scores.J >= scores.P ? 'J' : 'P'
    ].join('');

    const userId = Math.random().toString(36).substring(2, 9);
    
    // Slight delay to simulate calculation
    setTimeout(() => {
        onComplete({ id: userId, name, mbti });
    }, 500);
  };

  if (showNameInput) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen p-6 text-center animate-fade-in max-w-md mx-auto">
        <div className="text-6xl mb-4">🎅</div>
        <div className="font-handwriting text-lg text-christmas-gold mb-1">Santa Type Test</div>
        <h1 className="text-4xl font-display text-christmas-cream mb-2 drop-shadow-md">산타 성향 테스트</h1>
        <p className="text-christmas-cream/80 mb-8">나의 크리스마스 유형은 무엇일까요?</p>
        <div className="bg-[#0F172A]/20 backdrop-blur-sm p-8 rounded-3xl border border-white/10 shadow-xl w-full">
            <label className="block text-left text-sm font-bold text-christmas-gold mb-2">이름 (닉네임)</label>
            <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                onKeyDown={(e) => {
                    if (e.key === 'Enter' && name.trim()) setShowNameInput(false);
                }}
                placeholder="산타할아버지"
                className="w-full bg-black/30 border border-white/20 rounded-xl p-3 text-white placeholder:text-white/40 mb-6 focus:outline-none focus:border-christmas-gold transition-colors"
            />
            <Button
                fullWidth
                variant="cream"
                onClick={() => {
                    if(name.trim()) setShowNameInput(false);
                }}
                disabled={!name.trim()}
            >
                테스트 시작하기
            </Button>
        </div>
      </div>
    );
  }

  const question = MBTI_QUESTIONS[step];

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-6 max-w-md mx-auto animate-fade-in">
      <div className="w-full mb-8">
        <div className="flex justify-between text-xs font-bold text-christmas-gold mb-2">
           <span>Question {step + 1}</span>
           <span>{step + 1} / {MBTI_QUESTIONS.length}</span>
        </div>
        <div className="w-full bg-black/25 h-2 rounded-full overflow-hidden">
          <div 
            className="bg-christmas-gold h-full transition-all duration-300"
            style={{ width: `${((step + 1) / MBTI_QUESTIONS.length) * 100}%` }}
          />
        </div>
      </div>

      <h2 className="text-2xl font-bold mb-10 text-center leading-relaxed text-christmas-cream break-keep">
        {question.text}
      </h2>

      <div className="flex flex-col gap-4 w-full">
        {question.options.map((opt, idx) => (
          <button
            key={idx}
            onClick={() => handleAnswer(opt.type)}
            className="w-full p-4 bg-black/20 hover:bg-christmas-cream hover:text-christmas-darkRed border border-white/15 rounded-xl text-left text-christmas-cream font-medium break-keep transition-all active:scale-95"
          >
            {opt.text}
          </button>
        ))}
      </div>
    </div>
  );
};