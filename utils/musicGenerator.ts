import { Note } from '../types';

// Notas disponíveis para treino (C4 a C5 - escala de Dó)
const AVAILABLE_NOTES = [
  { key: 'c/4', displayName: 'C4' },
  { key: 'd/4', displayName: 'D4' },
  { key: 'e/4', displayName: 'E4' },
  { key: 'f/4', displayName: 'F4' },
  { key: 'g/4', displayName: 'G4' },
  { key: 'a/4', displayName: 'A4' },
  { key: 'b/4', displayName: 'B4' },
  { key: 'c/5', displayName: 'C5' },
];

// Durações possíveis
const DURATIONS = ['q', 'h', 'w']; // quarter, half, whole

/**
 * Gera uma nota aleatória
 */
export function generateRandomNote(): Note {
  const randomNote = AVAILABLE_NOTES[Math.floor(Math.random() * AVAILABLE_NOTES.length)];
  const randomDuration = DURATIONS[Math.floor(Math.random() * DURATIONS.length)];
  
  return {
    key: randomNote.key,
    displayName: randomNote.displayName,
    duration: randomDuration,
  };
}

/**
 * Gera uma sequência de notas aleatórias
 * @param count Número de notas a gerar
 */
export function generateNoteSequence(count: number): Note[] {
  const notes: Note[] = [];
  
  for (let i = 0; i < count; i++) {
    notes.push(generateRandomNote());
  }
  
  return notes;
}

/**
 * Retorna todas as notas disponíveis para seleção
 */
export function getAvailableNotes() {
  return AVAILABLE_NOTES;
}

/**
 * Compara se duas notas são iguais (ignora duração)
 */
export function areNotesEqual(note1: string, note2: string): boolean {
  // Remove a duração da comparação
  const key1 = note1.split('/')[0].toLowerCase();
  const key2 = note2.split('/')[0].toLowerCase();
  
  return key1 === key2;
}

/**
 * Formata a nota para display (remove barra)
 */
export function formatNoteDisplay(noteKey: string): string {
  return noteKey.replace('/', '').toUpperCase();
}
