import { Stack } from 'expo-router';
import { useEffect } from 'react';
import * as SplashScreen from 'expo-splash-screen';

// Previne o splash screen de auto-hide
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  useEffect(() => {
    // Hide splash screen depois de carregar
    setTimeout(() => {
      SplashScreen.hideAsync();
    }, 1000);
  }, []);

  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: '#E6F4FE' },
        animation: 'slide_from_right',
      }}
    >
      <Stack.Screen
        name="index"
        options={{
          title: 'Music Trainer',
        }}
      />
      <Stack.Screen
        name="training"
        options={{
          title: 'Treino Musical',
        }}
      />
      <Stack.Screen
        name="performance"
        options={{
          title: 'Meu Desempenho',
        }}
      />
      <Stack.Screen
        name="settings"
        options={{
          title: 'Configurações',
        }}
      />
    </Stack>
  );
}
