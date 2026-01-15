import React, { useState, useEffect } from 'react';
import { InputArea } from './components/InputArea';
import { ReflectionView } from './components/ReflectionView';
import { HistorySidebar } from './components/HistorySidebar';
import { analyzeThoughts } from './services/geminiService';
import { ReflectionData, JournalEntry, AppView } from './types';
import { Menu, BookOpen, Feather } from 'lucide-react';

const STORAGE_KEY = 'innermirror_history';

const App: React.FC = () => {
  const [view, setView] = useState<AppView>(AppView.COMPOSE);
  const [currentReflection, setCurrentReflection] = useState<ReflectionData | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [historyOpen, setHistoryOpen] = useState(false);
  const [entries, setEntries] = useState<JournalEntry[]>([]);
  const [error, setError] = useState<string | null>(null);

  // Load history on mount
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        setEntries(JSON.parse(stored));
      } catch (e) {
        console.error("Failed to parse history", e);
      }
    }
  }, []);

  // Save history on update
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
  }, [entries]);

  const handleAnalyze = async (text: string) => {
    setIsLoading(true);
    setError(null);
    try {
      const result = await analyzeThoughts(text);
      setCurrentReflection(result);
      
      // Add to history
      const newEntry: JournalEntry = {
        id: crypto.randomUUID(),
        timestamp: Date.now(),
        userInput: text,
        reflection: result,
      };
      
      setEntries(prev => [newEntry, ...prev]);
      setView(AppView.REFLECTION);
    } catch (err: any) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setView(AppView.COMPOSE);
    setCurrentReflection(null);
    setError(null);
  };

  const handleSelectHistory = (entry: JournalEntry) => {
    setCurrentReflection(entry.reflection);
    setView(AppView.REFLECTION);
    setHistoryOpen(false);
  };

  const handleDeleteEntry = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (window.confirm("Are you sure you want to delete this reflection?")) {
      setEntries(prev => prev.filter(entry => entry.id !== id));
      if (view === AppView.REFLECTION && entries.find(e => e.id === id)?.reflection === currentReflection) {
        handleReset();
      }
    }
  };

  return (
    <div className="min-h-screen bg-[#f5f5f4] text-stone-800 font-sans selection:bg-stone-300">
      
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-30 bg-[#f5f5f4]/80 backdrop-blur-md border-b border-stone-200">
        <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
          <div 
            className="flex items-center gap-2 cursor-pointer" 
            onClick={handleReset}
          >
            <div className="bg-stone-800 text-stone-50 p-1.5 rounded-lg">
              <Feather size={20} />
            </div>
            <h1 className="text-xl font-serif font-semibold tracking-tight">InnerMirror</h1>
          </div>
          
          <button 
            onClick={() => setHistoryOpen(true)}
            className="p-2 text-stone-500 hover:bg-stone-200 rounded-full transition-all flex items-center gap-2"
          >
             <span className="hidden md:inline text-sm font-medium">History</span>
             <BookOpen size={20} />
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="pt-24 pb-12 px-4 min-h-screen flex flex-col items-center">
        <div className="w-full max-w-4xl mx-auto">
          
          {error && (
            <div className="mb-6 p-4 bg-red-50 text-red-700 border border-red-200 rounded-xl text-center animate-fade-in">
              {error}
            </div>
          )}

          {view === AppView.COMPOSE && (
            <div className="flex flex-col items-center justify-center min-h-[60vh]">
              <InputArea onAnalyze={handleAnalyze} isLoading={isLoading} />
            </div>
          )}

          {view === AppView.REFLECTION && currentReflection && (
            <ReflectionView data={currentReflection} onReset={handleReset} />
          )}
        </div>
      </main>

      <HistorySidebar 
        isOpen={historyOpen} 
        onClose={() => setHistoryOpen(false)}
        entries={entries}
        onSelectEntry={handleSelectHistory}
        onDeleteEntry={handleDeleteEntry}
      />
      
    </div>
  );
};

export default App;