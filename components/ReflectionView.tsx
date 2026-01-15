import React from 'react';
import { ReflectionData } from '../types';
import { Brain, Heart, Zap, Lightbulb, HelpCircle, ArrowLeft } from 'lucide-react';
import { Button } from './Button';

interface ReflectionViewProps {
  data: ReflectionData;
  onReset: () => void;
}

export const ReflectionView: React.FC<ReflectionViewProps> = ({ data, onReset }) => {
  return (
    <div className="w-full max-w-3xl mx-auto space-y-8 animate-fade-in pb-12">
      <div className="flex items-center justify-between">
        <button 
          onClick={onReset}
          className="flex items-center gap-2 text-stone-500 hover:text-stone-800 transition-colors"
        >
          <ArrowLeft size={20} />
          <span>New Reflection</span>
        </button>
        <span className="text-xs font-medium uppercase tracking-widest text-stone-400">Analysis Complete</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Emotional Tone */}
        <div className="col-span-1 md:col-span-2 glass-panel p-8 rounded-2xl shadow-sm border-l-4 border-indigo-300">
          <div className="flex items-start gap-4">
            <div className="p-3 bg-indigo-50 text-indigo-600 rounded-xl">
              <Heart size={24} />
            </div>
            <div>
              <h3 className="text-sm font-bold text-stone-400 uppercase tracking-wide mb-1">Observed Emotional Tone</h3>
              <p className="text-2xl font-serif text-stone-800 leading-tight">{data.emotionalTone}</p>
            </div>
          </div>
        </div>

        {/* Thought Patterns */}
        <div className="glass-panel p-6 rounded-2xl shadow-sm border-l-4 border-emerald-300">
           <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-emerald-50 text-emerald-600 rounded-lg">
              <Brain size={20} />
            </div>
            <h3 className="font-semibold text-stone-700">Recurring Patterns</h3>
          </div>
          <ul className="space-y-3">
            {data.thoughtPatterns.map((pattern, i) => (
              <li key={i} className="flex items-start gap-2 text-stone-600 text-sm leading-relaxed">
                <span className="mt-1.5 w-1.5 h-1.5 bg-emerald-400 rounded-full shrink-0" />
                {pattern}
              </li>
            ))}
          </ul>
        </div>

        {/* Internal Conflicts */}
        <div className="glass-panel p-6 rounded-2xl shadow-sm border-l-4 border-rose-300">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-rose-50 text-rose-600 rounded-lg">
              <Zap size={20} />
            </div>
            <h3 className="font-semibold text-stone-700">Internal Conflicts</h3>
          </div>
           <ul className="space-y-3">
            {data.internalConflicts.map((conflict, i) => (
              <li key={i} className="flex items-start gap-2 text-stone-600 text-sm leading-relaxed">
                <span className="mt-1.5 w-1.5 h-1.5 bg-rose-400 rounded-full shrink-0" />
                {conflict}
              </li>
            ))}
          </ul>
        </div>

        {/* Grounded Insight - Full Width */}
        <div className="col-span-1 md:col-span-2 glass-panel p-8 rounded-2xl shadow-md bg-stone-50/50">
          <div className="flex flex-col md:flex-row gap-6 items-start">
            <div className="p-4 bg-amber-100 text-amber-700 rounded-full shrink-0">
              <Lightbulb size={32} />
            </div>
            <div className="space-y-2">
               <h3 className="text-sm font-bold text-amber-600 uppercase tracking-wide">Grounded Insight</h3>
               <p className="text-xl text-stone-800 font-medium leading-relaxed">
                 "{data.groundedInsight}"
               </p>
            </div>
          </div>
        </div>

        {/* Question - Full Width */}
        <div className="col-span-1 md:col-span-2 bg-stone-800 p-8 rounded-2xl shadow-xl text-stone-100">
           <div className="flex flex-col items-center text-center space-y-4">
            <HelpCircle size={32} className="text-stone-400 opacity-50" />
            <h3 className="text-sm font-bold text-stone-400 uppercase tracking-wide">A Question for You</h3>
            <p className="text-2xl font-serif italic leading-relaxed">
              "{data.reflectionQuestion}"
            </p>
          </div>
        </div>

      </div>
    </div>
  );
};