import FontAwesome from '@expo/vector-icons/FontAwesome';
import { DarkTheme, DefaultTheme, ThemeProvider  } from '@react-navigation/native';
import { useFonts } from 'expo-font';
import { SplashScreen, Stack } from 'expo-router';
import { useEffect } from 'react';
import { useColorScheme } from 'react-native';
import React from 'react'
import { StatusBar } from 'expo-status-bar'
import { StyleSheet, View, Platform } from 'react-native'
import { Text, colors } from 'react-native-elements'
import { Styles } from '../lib/constants'
import { UserContextProvider, useUser } from '../components/UserContext'
import List from '../components/AddJadwal'
import Auth from '../components/Auth'

const theme = {
  colors: {
    ...Platform.select({
      default: colors.platform.android,
      ios: colors.platform.ios,
    }),
  },
}

const Container = () => {
  const { user } = useUser()

  return user ? <RootLayoutNav /> : <Auth />
}

export {
  // Catch any errors thrown by the Layout component.
  ErrorBoundary,
} from 'expo-router';

export const unstable_settings = {
  // Ensure that reloading on `/modal` keeps a back button present.
  initialRouteName: '(tabs)',
};

// Prevent the splash screen from auto-hiding before asset loading is complete.
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [loaded, error] = useFonts({
    SpaceMono: require('../assets/fonts/SpaceMono-Regular.ttf'),
    ...FontAwesome.font,
  });

  // Expo Router uses Error Boundaries to catch errors in the navigation tree.
  useEffect(() => {
    if (error) throw error;
  }, [error]);

  useEffect(() => {
    if (loaded) {
      SplashScreen.hideAsync();
    }
  }, [loaded]);

  if (!loaded) {
    return null;
  }

  return <App />;
}

function RootLayoutNav() {
  const colorScheme = useColorScheme();

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="modal" options={{ presentation: 'modal', headerTitle: 'Jadwal Saya', headerTitleAlign: 'center' }} />
        <Stack.Screen name="jadwal" options={{ presentation: 'modal', headerTitle: 'Tambah Jadwal', headerTitleAlign: 'center' }} />
        <Stack.Screen name="progres" options={{ presentation: 'modal', headerTitle: 'Aktivitas Saya', headerTitleAlign: 'center'}} />
        <Stack.Screen name="calender" options={{ presentation: 'modal', headerTitle: 'Kalender', headerTitleAlign: 'center' }} />
        <Stack.Screen name="imgContent" options={{ presentation: 'modal', headerTitle: 'Pengingat', headerTitleAlign: 'center' }} />
        <Stack.Screen name="profile" options={{ presentation: 'modal', headerTitle: 'Profile', headerTitleAlign: 'center'}} />
        <Stack.Screen name="register" options={{ presentation: 'modal', headerShown: false}} />
      </Stack>
    </ThemeProvider>
  );
}

function App() {
  return (
    <UserContextProvider>
          <Container />
          <StatusBar style="auto" />
    </UserContextProvider>
  )
}

const styles = StyleSheet.create({
  container: {
    marginTop: 40,
    padding: Styles.spacing,
  },
  verticallySpaced: {
    paddingTop: 4,
    paddingBottom: 4,
    alignSelf: 'stretch',
  },
})