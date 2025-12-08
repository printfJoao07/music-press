// Tipos do aplicativo de treino musical

export interface TrainingScore {
  score: number;
  date: string;
  notesTotal: number;
  correctNotes: number;
}

export interface Note {
  key: string; // Ex: "c/4", "d/5"
  duration: string; // Ex: "q" (quarter), "h" (half)
  displayName: string; // Ex: "C4", "D5"
}

export interface TrainingSession {
  notes: Note[];
  currentNoteIndex: number;
  score: number;
  totalAttempts: number;
  correctAttempts: number;
}

export interface UserPerformance {
  highScore: number;
  history: TrainingScore[];
}
