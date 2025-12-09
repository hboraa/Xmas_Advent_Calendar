import React, { useState } from 'react';
import { Button } from './Button';
import { generateChristmasMessage } from '../services/geminiService';
import { MessageTone } from '../types';

interface WriteMessageModalProps {
  recipientName: string;
  day: number;
  onClose: () => void;
  onSubmit: (sender: string, content: string, isAi: boolean) => void;
}

export const WriteMessageModal: React.FC<WriteMessageModalProps> = ({ recipientName, day, onClose, onSubmit }) => {
  const [senderName, setSenderName] = useState('');
  const [content, setContent] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isAiUsed, setIsAiUsed] = useState(false);

  const handleAiGenerate = async (tone: MessageTone) => {
    if (!senderName) {
      alert("보내는 사람 이름을 먼저 입력해주세요!");
      return;
    }
    setIsLoading(true);
    const generated = await generateChristmasMessage(tone, senderName, recipientName);
    setContent(generated);
    setIsAiUsed(true);
    setIsLoading(false);
  };

  const handleSubmit = () => {
    if (!senderName || !content) return;
    onSubmit(senderName, content, isAiUsed);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={onClose} />
      
      <div className="relative w-full max-w-md bg-slate-900 border border-white/20 rounded-3xl shadow-2xl p-6 text-white animate-pop-in">
        <h2 className="text-2xl font-display text-center mb-1 text-christmas-red">마음 배달하기 📮</h2>
        <p className="text-center text-gray-400 text-sm mb-6">12월 {day}일에 공개됩니다.</p>

        <div className="space-y-4">
          <div>
            <label className="block text-xs text-christmas-gold mb-1">누가 보내나요?</label>
            <input 
              type="text" 
              value={senderName}
              onChange={(e) => setSenderName(e.target.value)}
              placeholder="이름 또는 별명"
              className="w-full bg-black/30 border border-white/20 rounded-lg p-3 text-white focus:border-christmas-red focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs text-christmas-gold mb-1">메시지 내용</label>
            <textarea 
              value={content}
              onChange={(e) => {
                setContent(e.target.value);
                setIsAiUsed(false); // Manually edited
              }}
              rows={4}
              placeholder="친구에게 따뜻한 말을 남겨주세요."
              className="w-full bg-black/30 border border-white/20 rounded-lg p-3 text-white focus:border-christmas-red focus:outline-none resize-none"
            />
          </div>

          {/* AI Tools */}
          <div className="bg-white/5 p-3 rounded-xl border border-white/10">
            <div className="flex items-center gap-2 mb-2">
                <span className="text-xs font-bold text-christmas-green">AI 요정에게 부탁하기 🧚</span>
                {isLoading && <span className="text-xs animate-pulse text-gray-400">작성중...</span>}
            </div>
            <div className="grid grid-cols-2 gap-2">
                <button 
                    onClick={() => handleAiGenerate('funny')}
                    disabled={isLoading}
                    className="text-xs bg-white/10 hover:bg-white/20 py-2 rounded-lg transition-colors"
                >🤣 웃기게</button>
                <button 
                    onClick={() => handleAiGenerate('touching')}
                    disabled={isLoading}
                    className="text-xs bg-white/10 hover:bg-white/20 py-2 rounded-lg transition-colors"
                >🥺 감동적으로</button>
                <button 
                    onClick={() => handleAiGenerate('overTheTop')}
                    disabled={isLoading}
                    className="text-xs bg-white/10 hover:bg-white/20 py-2 rounded-lg transition-colors"
                >🔥 주접 떨기</button>
                <button 
                    onClick={() => handleAiGenerate('tsundere')}
                    disabled={isLoading}
                    className="text-xs bg-white/10 hover:bg-white/20 py-2 rounded-lg transition-colors"
                >🎁 츤데레</button>
            </div>
          </div>

          <Button 
            fullWidth 
            onClick={handleSubmit} 
            disabled={!senderName || !content || isLoading}
          >
            {isLoading ? '생성 중...' : '메시지 남기기'}
          </Button>
        </div>
        
        <button 
            onClick={onClose}
            className="absolute top-4 right-4 text-gray-500 hover:text-white"
        >
            ✕
        </button>
      </div>
    </div>
  );
};