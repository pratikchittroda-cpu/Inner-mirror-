import React from 'react';
import { JournalEntry } from '../types';
import { Clock, Trash2, ChevronRight } from 'lucide-react';

interface HistorySidebarProps {
  isOpen: boolean;
  onClose: () => void;
  entries: JournalEntry[];
  onSelectEntry: (entry: JournalEntry) => void;
  onDeleteEntry: (id: string, e: React.MouseEvent) => void;
}

export const HistorySidebar: React.FC<HistorySidebarProps> = ({ 
  isOpen, 
  onClose, 
  entries, 
  onSelectEntry,
  onDeleteEntry
}) => {
  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-stone-900/20 backdrop-blur-sm z-40 transition-opacity duration-300"
          onClick={onClose}
        />
      )}

      {/* Sidebar Panel */}
      <div className={`
        fixed top-0 right-0 h-full w-full md:w-96 bg-white shadow-2xl z-50 transform transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : 'translate-x-full'}
      `}>
        <div className="h-full flex flex-col">
          <div className="p-6 border-b border-stone-100 flex items-center justify-between bg-stone-50">
            <h2 className="text-xl font-serif font-medium text-stone-800">Your Journey</h2>
            <button 
              onClick={onClose}
              className="p-2 hover:bg-stone-200 rounded-full transition-colors"
            >
              <ChevronRight size={20} className="text-stone-500" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {entries.length === 0 ? (
              <div className="text-center py-20 text-stone-400">
                <Clock size={40} className="mx-auto mb-4 opacity-20" />
                <p>No reflections yet.</p>
                <p className="text-sm mt-2">Start writing to see your history.</p>
              </div>
            ) : (
              entries.map((entry) => (
                <div 
                  key={entry.id}
                  onClick={() => onSelectEntry(entry)}
                  className="group relative bg-white border border-stone-100 rounded-xl p-4 hover:border-stone-300 hover:shadow-md transition-all cursor-pointer"
                >
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-xs font-medium text-stone-400 uppercase tracking-wider">
                      {new Date(entry.timestamp).toLocaleDateString()}
                    </span>
                    <button
                      onClick={(e) => onDeleteEntry(entry.id, e)}
                      className="text-stone-300 hover:text-red-400 transition-colors p-1"
                      title="Delete entry"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                  <h4 className="text-stone-800 font-medium line-clamp-1 mb-1 font-serif">
                    {entry.reflection.emotionalTone}
                  </h4>
                  <p className="text-stone-500 text-sm line-clamp-2">
                    {entry.userInput}
                  </p>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </>
  );
};