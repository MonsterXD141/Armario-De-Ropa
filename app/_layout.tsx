import { Stack } from 'expo-router';
import { WardrobeProvider } from '../src/context/WardrobeContext';

export default function RootLayout() {
  return (
    // El Provider DEBE envolver al Stack para que todas las pantallas tengan acceso
    <WardrobeProvider>
      <Stack>
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen name="camera" options={{ title: 'Tomar Foto' }} />
      </Stack>
    </WardrobeProvider>
  );
}