import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import { useRouter } from 'expo-router';
import { storageService } from '../services/storage';

export default function HomeScreen() {
  const router = useRouter();
  const [highScore, setHighScore] = useState<number>(0);

  useEffect(() => {
    loadHighScore();
  }, []);

  const loadHighScore = async () => {
    const score = await storageService.getHighScore();
    setHighScore(score);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#E6F4FE" />
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>🎵 Music Trainer</Text>
          <Text style={styles.subtitle}>Aprenda a ler partituras musicais</Text>
        </View>

        <View style={styles.scoreCard}>
          <Text style={styles.scoreLabel}>Melhor Pontuação</Text>
          <Text style={styles.scoreValue}>{highScore}</Text>
        </View>

        <View style={styles.menuContainer}>
          <TouchableOpacity
            style={[styles.menuButton, styles.primaryButton]}
            onPress={() => router.push('/training')}
          >
            <Text style={styles.menuIcon}>🎼</Text>
            <Text style={styles.menuButtonText}>Iniciar Treino</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.menuButton, styles.secondaryButton]}
            onPress={() => router.push('/performance')}
          >
            <Text style={styles.menuIcon}>⭐</Text>
            <Text style={styles.menuButtonText}>Meu Desempenho</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.menuButton, styles.secondaryButton]}
            onPress={() => router.push('/settings')}
          >
            <Text style={styles.menuIcon}>⚙️</Text>
            <Text style={styles.menuButtonText}>Configurações</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>
            Pratique todos os dias para melhorar suas habilidades!
          </Text>
        </View>
      </View>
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
    alignItems: 'center',
    marginTop: 40,
    marginBottom: 30,
  },
  title: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#1976D2',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
  },
  scoreCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    marginBottom: 30,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  scoreLabel: {
    fontSize: 16,
    color: '#666',
    marginBottom: 8,
  },
  scoreValue: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#4CAF50',
  },
  menuContainer: {
    flex: 1,
    gap: 16,
  },
  menuButton: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  primaryButton: {
    backgroundColor: '#2196F3',
  },
  secondaryButton: {
    backgroundColor: '#ffffff',
  },
  menuIcon: {
    fontSize: 32,
    marginRight: 16,
  },
  menuButtonText: {
    fontSize: 20,
    fontWeight: '600',
    color: '#333',
  },
  footer: {
    paddingVertical: 20,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    fontStyle: 'italic',
  },
});
