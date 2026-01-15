export interface ReflectionData {
  emotionalTone: string;
  thoughtPatterns: string[];
  internalConflicts: string[];
  groundedInsight: string;
  reflectionQuestion: string;
}

export interface JournalEntry {
  id: string;
  timestamp: number;
  userInput: string;
  reflection: ReflectionData;
}

export enum AppView {
  COMPOSE = 'COMPOSE',
  REFLECTION = 'REFLECTION',
  HISTORY = 'HISTORY'
}