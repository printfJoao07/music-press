import AsyncStorage from '@react-native-async-storage/async-storage';
import { UserPerformance, TrainingScore } from '../types';

const HIGH_SCORE_KEY = '@music_trainer:high_score';
const HISTORY_KEY = '@music_trainer:history';

export const storageService = {
  // Salvar pontuação máxima
  async saveHighScore(score: number): Promise<void> {
    try {
      await AsyncStorage.setItem(HIGH_SCORE_KEY, score.toString());
    } catch (error) {
      console.error('Erro ao salvar high score:', error);
      throw error;
    }
  },

  // Obter pontuação máxima
  async getHighScore(): Promise<number> {
    try {
      const score = await AsyncStorage.getItem(HIGH_SCORE_KEY);
      return score ? parseInt(score, 10) : 0;
    } catch (error) {
      console.error('Erro ao obter high score:', error);
      return 0;
    }
  },

  // Salvar treino no histórico
  async saveTrainingScore(trainingScore: TrainingScore): Promise<void> {
    try {
      const history = await this.getHistory();
      history.unshift(trainingScore); // Adiciona no início
      
      // Limita o histórico a 50 treinos
      const limitedHistory = history.slice(0, 50);
      
      await AsyncStorage.setItem(HISTORY_KEY, JSON.stringify(limitedHistory));
      
      // Atualiza high score se necessário
      const currentHighScore = await this.getHighScore();
      if (trainingScore.score > currentHighScore) {
        await this.saveHighScore(trainingScore.score);
      }
    } catch (error) {
      console.error('Erro ao salvar treino:', error);
      throw error;
    }
  },

  // Obter histórico de treinos
  async getHistory(): Promise<TrainingScore[]> {
    try {
      const historyJson = await AsyncStorage.getItem(HISTORY_KEY);
      return historyJson ? JSON.parse(historyJson) : [];
    } catch (error) {
      console.error('Erro ao obter histórico:', error);
      return [];
    }
  },

  // Obter dados completos de desempenho
  async getUserPerformance(): Promise<UserPerformance> {
    try {
      const [highScore, history] = await Promise.all([
        this.getHighScore(),
        this.getHistory(),
      ]);
      
      return {
        highScore,
        history,
      };
    } catch (error) {
      console.error('Erro ao obter desempenho do usuário:', error);
      return {
        highScore: 0,
        history: [],
      };
    }
  },

  // Limpar todos os dados (útil para testes)
  async clearAllData(): Promise<void> {
    try {
      await AsyncStorage.multiRemove([HIGH_SCORE_KEY, HISTORY_KEY]);
    } catch (error) {
      console.error('Erro ao limpar dados:', error);
      throw error;
    }
  },
};
