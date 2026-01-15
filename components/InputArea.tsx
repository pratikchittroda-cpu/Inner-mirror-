import React, { useState, useEffect, useRef } from 'react';
import { Sparkles } from 'lucide-react';

interface InputAreaProps {
  onAnalyze: (text: string) => void;
  isLoading: boolean;
}

export const InputArea: React.FC<InputAreaProps> = ({ onAnalyze, isLoading }) => {
  const [text, setText] = useState('');
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = textareaRef.current.scrollHeight + 'px';
    }
  }, [text]);

  const handleSubmit = () => {
    if (text.trim().length > 10) {
      onAnalyze(text);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto space-y-6 animate-fade-in">
      <div className="text-center space-y-2 mb-8">
        <h2 className="text-3xl font-serif text-stone-800 tracking-tight">How are you feeling right now?</h2>
        <p className="text-stone-500 font-light">Pour your thoughts out. No judgment, just reflection.</p>
      </div>

      <div className="relative glass-panel rounded-2xl shadow-xl p-1 transition-all">
        <textarea
          ref={textareaRef}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="I've been feeling a bit overwhelmed lately because..."
          className="w-full min-h-[200px] bg-transparent border-none resize-none p-6 text-lg text-stone-700 placeholder:text-stone-400 focus:outline-none focus:ring-0 leading-relaxed font-sans"
          disabled={isLoading}
        />
        
        <div className="absolute bottom-4 right-4">
          <button
            onClick={handleSubmit}
            disabled={text.trim().length < 10 || isLoading}
            className={`
              flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all duration-300
              ${text.trim().length >= 10 && !isLoading
                ? 'bg-stone-800 text-white shadow-lg hover:shadow-xl hover:-translate-y-0.5' 
                : 'bg-stone-200 text-stone-400 cursor-not-allowed'}
            `}
          >
            {isLoading ? (
               <div className="flex items-center gap-2">
                 <div className="w-2 h-2 bg-stone-400 rounded-full animate-bounce" style={{ animationDelay: '0s' }} />
                 <div className="w-2 h-2 bg-stone-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                 <div className="w-2 h-2 bg-stone-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }} />
               </div>
            ) : (
              <>
                <Sparkles size={18} />
                <span>Reflect</span>
              </>
            )}
          </button>
        </div>
      </div>
      
      <div className="flex items-center justify-center gap-2 text-stone-400 text-xs">
        <span className="w-2 h-2 bg-green-500 rounded-full"></span>
        <span>Private & Local. No data is stored on servers.</span>
      </div>
    </div>
  );
};