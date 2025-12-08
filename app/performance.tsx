import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
  StatusBar,
} from 'react-native';
import { useRouter } from 'expo-router';
import { storageService } from '../services/storage';
import { UserPerformance, TrainingScore } from '../types';

export default function PerformanceScreen() {
  const router = useRouter();
  const [performance, setPerformance] = useState<UserPerformance>({
    highScore: 0,
    history: [],
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadPerformance();
  }, []);

  const loadPerformance = async () => {
    setLoading(true);
    const data = await storageService.getUserPerformance();
    setPerformance(data);
    setLoading(false);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const calculateAccuracy = (score: TrainingScore) => {
    return ((score.correctNotes / score.notesTotal) * 100).toFixed(1);
  };

  const getAverageScore = () => {
    if (performance.history.length === 0) return 0;
    const sum = performance.history.reduce((acc, score) => acc + score.score, 0);
    return (sum / performance.history.length).toFixed(1);
  };

  const getTotalTrainings = () => {
    return performance.history.length;
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.container}>
          <Text>Carregando desempenho...</Text>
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
          <Text style={styles.title}>Meu Desempenho</Text>
        </View>

        <View style={styles.statsContainer}>
          <View style={styles.statCard}>
            <Text style={styles.statIcon}>🏆</Text>
            <Text style={styles.statLabel}>Melhor Pontuação</Text>
            <Text style={styles.statValue}>{performance.highScore}</Text>
          </View>

          <View style={styles.statCard}>
            <Text style={styles.statIcon}>📊</Text>
            <Text style={styles.statLabel}>Média</Text>
            <Text style={styles.statValue}>{getAverageScore()}</Text>
          </View>

          <View style={styles.statCard}>
            <Text style={styles.statIcon}>🎯</Text>
            <Text style={styles.statLabel}>Treinos</Text>
            <Text style={styles.statValue}>{getTotalTrainings()}</Text>
          </View>
        </View>

        <View style={styles.historySection}>
          <Text style={styles.sectionTitle}>Histórico de Treinos</Text>
          
          {performance.history.length === 0 ? (
            <View style={styles.emptyState}>
              <Text style={styles.emptyStateIcon}>📝</Text>
              <Text style={styles.emptyStateText}>
                Nenhum treino realizado ainda
              </Text>
              <TouchableOpacity
                style={styles.startButton}
                onPress={() => router.push('/training')}
              >
                <Text style={styles.startButtonText}>Iniciar Primeiro Treino</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <View style={styles.historyList}>
              {performance.history.map((score, index) => (
                <View key={index} style={styles.historyItem}>
                  <View style={styles.historyItemHeader}>
                    <Text style={styles.historyItemDate}>
                      {formatDate(score.date)}
                    </Text>
                    <View style={styles.historyItemScore}>
                      <Text style={styles.historyItemScoreValue}>
                        {score.score}
                      </Text>
                      <Text style={styles.historyItemScoreLabel}>pontos</Text>
                    </View>
                  </View>
                  
                  <View style={styles.historyItemDetails}>
                    <View style={styles.historyItemDetail}>
                      <Text style={styles.historyItemDetailLabel}>Acertos:</Text>
                      <Text style={styles.historyItemDetailValue}>
                        {score.correctNotes}/{score.notesTotal}
                      </Text>
                    </View>
                    
                    <View style={styles.historyItemDetail}>
                      <Text style={styles.historyItemDetailLabel}>Precisão:</Text>
                      <Text style={styles.historyItemDetailValue}>
                        {calculateAccuracy(score)}%
                      </Text>
                    </View>
                  </View>

                  {score.score === performance.highScore && (
                    <View style={styles.highScoreBadge}>
                      <Text style={styles.highScoreBadgeText}>🏆 Recorde</Text>
                    </View>
                  )}
                </View>
              ))}
            </View>
          )}
        </View>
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
  statsContainer: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 24,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  statIcon: {
    fontSize: 28,
    marginBottom: 8,
  },
  statLabel: {
    fontSize: 12,
    color: '#666',
    marginBottom: 4,
  },
  statValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2196F3',
  },
  historySection: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#333',
    marginBottom: 16,
  },
  emptyState: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 40,
    alignItems: 'center',
  },
  emptyStateIcon: {
    fontSize: 48,
    marginBottom: 16,
  },
  emptyStateText: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginBottom: 24,
  },
  startButton: {
    backgroundColor: '#2196F3',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
  },
  startButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
  historyList: {
    gap: 12,
  },
  historyItem: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  historyItemHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  historyItemDate: {
    fontSize: 14,
    color: '#666',
  },
  historyItemScore: {
    alignItems: 'center',
  },
  historyItemScoreValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#4CAF50',
  },
  historyItemScoreLabel: {
    fontSize: 12,
    color: '#666',
  },
  historyItemDetails: {
    flexDirection: 'row',
    gap: 24,
  },
  historyItemDetail: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  historyItemDetailLabel: {
    fontSize: 14,
    color: '#666',
  },
  historyItemDetailValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  highScoreBadge: {
    marginTop: 12,
    paddingVertical: 6,
    paddingHorizontal: 12,
    backgroundColor: '#FFF3CD',
    borderRadius: 6,
    alignSelf: 'flex-start',
  },
  highScoreBadgeText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#856404',
  },
});
