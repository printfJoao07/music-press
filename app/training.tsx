import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
  Alert,
  StatusBar,
} from 'react-native';
import { useRouter } from 'expo-router';
import VexFlowScore from '../components/VexFlowScore';
import { generateNoteSequence, getAvailableNotes, areNotesEqual } from '../utils/musicGenerator';
import { storageService } from '../services/storage';
import { Note, TrainingSession } from '../types';

const NOTES_PER_TRAINING = 10;

export default function TrainingScreen() {
  const router = useRouter();
  const [session, setSession] = useState<TrainingSession | null>(null);
  const [isFinished, setIsFinished] = useState(false);
  const [feedback, setFeedback] = useState<string>('');
  const availableNotes = getAvailableNotes();

  useEffect(() => {
    startNewSession();
  }, []);

  const startNewSession = () => {
    const notes = generateNoteSequence(NOTES_PER_TRAINING);
    setSession({
      notes,
      currentNoteIndex: 0,
      score: 0,
      totalAttempts: 0,
      correctAttempts: 0,
    });
    setIsFinished(false);
    setFeedback('');
  };

  const handleNoteSelection = async (selectedNote: string) => {
    if (!session || isFinished) return;

    const currentNote = session.notes[session.currentNoteIndex];
    const isCorrect = areNotesEqual(selectedNote, currentNote.key);

    // Atualizar sessão
    const newScore = isCorrect ? session.score + 1 : session.score;
    const newCorrectAttempts = isCorrect ? session.correctAttempts + 1 : session.correctAttempts;
    const newTotalAttempts = session.totalAttempts + 1;
    const newIndex = session.currentNoteIndex + 1;

    // Feedback visual
    setFeedback(isCorrect ? '✅ Correto!' : '❌ Errado!');

    // Pequeno delay antes de avançar
    setTimeout(() => {
      setFeedback('');
    }, 1000);

    if (newIndex >= session.notes.length) {
      // Treino finalizado
      setIsFinished(true);
      setSession({
        ...session,
        score: newScore,
        correctAttempts: newCorrectAttempts,
        totalAttempts: newTotalAttempts,
      });

      // Salvar resultado
      await storageService.saveTrainingScore({
        score: newScore,
        date: new Date().toISOString(),
        notesTotal: session.notes.length,
        correctNotes: newCorrectAttempts,
      });

      // Mostrar resultado final
      Alert.alert(
        '🎉 Treino Concluído!',
        `Pontuação: ${newScore}/${session.notes.length}\nAcertos: ${newCorrectAttempts}\nErros: ${session.notes.length - newCorrectAttempts}`,
        [
          {
            text: 'Novo Treino',
            onPress: startNewSession,
          },
          {
            text: 'Ver Desempenho',
            onPress: () => router.push('/performance'),
          },
          {
            text: 'Voltar',
            onPress: () => router.back(),
            style: 'cancel',
          },
        ]
      );
    } else {
      // Próxima nota
      setSession({
        ...session,
        currentNoteIndex: newIndex,
        score: newScore,
        correctAttempts: newCorrectAttempts,
        totalAttempts: newTotalAttempts,
      });
    }
  };

  if (!session) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.container}>
          <Text>Carregando treino...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#E6F4FE" />
      <ScrollView style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => router.back()}
          >
            <Text style={styles.backButtonText}>← Voltar</Text>
          </TouchableOpacity>
          <Text style={styles.title}>Treino Musical</Text>
        </View>

        <View style={styles.scoreContainer}>
          <View style={styles.scoreItem}>
            <Text style={styles.scoreLabel}>Pontuação</Text>
            <Text style={styles.scoreValue}>{session.score}</Text>
          </View>
          <View style={styles.scoreItem}>
            <Text style={styles.scoreLabel}>Progresso</Text>
            <Text style={styles.scoreValue}>
              {session.currentNoteIndex + 1}/{session.notes.length}
            </Text>
          </View>
        </View>

        {feedback ? (
          <View style={styles.feedbackContainer}>
            <Text style={styles.feedbackText}>{feedback}</Text>
          </View>
        ) : null}

        <View style={styles.scoreSection}>
          <Text style={styles.sectionTitle}>Partitura</Text>
          <VexFlowScore
            notes={session.notes}
            highlightIndex={session.currentNoteIndex}
          />
        </View>

        <View style={styles.questionSection}>
          <Text style={styles.sectionTitle}>Qual é a nota destacada?</Text>
          <View style={styles.notesGrid}>
            {availableNotes.map((note) => (
              <TouchableOpacity
                key={note.key}
                style={styles.noteButton}
                onPress={() => handleNoteSelection(note.key)}
                disabled={isFinished}
              >
                <Text style={styles.noteButtonText}>{note.displayName}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {isFinished && (
          <View style={styles.finishedContainer}>
            <Text style={styles.finishedText}>Treino Finalizado! 🎉</Text>
            <TouchableOpacity
              style={styles.restartButton}
              onPress={startNewSession}
            >
              <Text style={styles.restartButtonText}>Novo Treino</Text>
            </TouchableOpacity>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#E6F4FE',
  },
  container: {
    flex: 1,
    padding: 20,
  },
  header: {
    marginBottom: 20,
  },
  backButton: {
    marginBottom: 12,
  },
  backButtonText: {
    fontSize: 16,
    color: '#2196F3',
    fontWeight: '600',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1976D2',
  },
  scoreContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 24,
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  scoreItem: {
    alignItems: 'center',
  },
  scoreLabel: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },
  scoreValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2196F3',
  },
  feedbackContainer: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    alignItems: 'center',
  },
  feedbackText: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  scoreSection: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 12,
  },
  questionSection: {
    marginBottom: 24,
  },
  notesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    justifyContent: 'center',
  },
  noteButton: {
    backgroundColor: '#2196F3',
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 12,
    minWidth: 80,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  noteButtonText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  finishedContainer: {
    backgroundColor: '#4CAF50',
    borderRadius: 12,
    padding: 24,
    alignItems: 'center',
    marginBottom: 24,
  },
  finishedText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 16,
  },
  restartButton: {
    backgroundColor: '#ffffff',
    paddingVertical: 12,
    paddingHorizontal: 32,
    borderRadius: 8,
  },
  restartButtonText: {
    color: '#4CAF50',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
