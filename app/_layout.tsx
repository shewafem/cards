//import '@/global.css';

//import { NAV_THEME } from '@/lib/theme';
//import { ThemeProvider } from '@react-navigation/native';
//import { PortalHost } from '@rn-primitives/portal';
//import { Stack } from 'expo-router';
//import { StatusBar } from 'expo-status-bar';
//import { useColorScheme } from 'nativewind';

//export {
//  // Catch any errors thrown by the Layout component.
//  ErrorBoundary,
//} from 'expo-router';

//export default function RootLayout() {
//  const { colorScheme } = useColorScheme();

//  return (
//    <ThemeProvider value={NAV_THEME[colorScheme ?? 'light']}>
//      <StatusBar style={colorScheme === 'dark' ? 'light' : 'dark'} />
//      <Stack />
//      <PortalHost />
//    </ThemeProvider>
//  );
//}

// app/_layout.tsx
import '@/global.css';
import { NAV_THEME } from '@/lib/theme';
import { ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useColorScheme } from 'nativewind';
import { PortalHost } from '@rn-primitives/portal';

export default function RootLayout() {
  const { colorScheme } = useColorScheme();

  return (
    <ThemeProvider value={NAV_THEME[colorScheme ?? 'light']}>
      <StatusBar style={colorScheme === 'dark' ? 'light' : 'dark'} />
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="deck/[id]" options={{ title: 'Колода' }} />
        <Stack.Screen name="deck/create" options={{ presentation: 'modal', title: 'Новая колода' }} />
        <Stack.Screen name="card/create" options={{ presentation: 'modal', title: 'Добавить карточку' }} />
        <Stack.Screen name="study/[id]" options={{ title: 'Learning Mode', headerBackTitle: 'Назад' }} />
        <Stack.Screen name="favorites" options={{ title: 'Favorites' }} />
        <Stack.Screen name="card/edit" options={{ presentation: 'modal', title: 'Редактировать карточку' }} />
      </Stack>
      <PortalHost />
    </ThemeProvider>
  );
}