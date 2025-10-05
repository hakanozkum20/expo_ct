import { DarkTheme, DefaultTheme, ThemeProvider as NavigationThemeProvider } from '@react-navigation/native';
import Constants from 'expo-constants';
import { Stack, useRouter, useSegments } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { Linking } from 'react-native';
// import 'react-native-reanimated';
import '../global.css';

import { AuthProvider, useAuth } from '@/contexts/AuthContext';
import { BadgeProvider } from '@/contexts/BadgeContext';
import { OnboardingProvider, useOnboarding } from '@/contexts/OnboardingContext';
import { ThemeProvider } from '@/contexts/ThemeContext';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { notificationService } from '@infra/notification/notificationService';

export const unstable_settings = {
  anchor: '(tabs)',
};

// Auth Guard Component - Yeni akış
function AuthGuard({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, isLoading: authLoading } = useAuth();
  const { isOnboardingCompleted, isLoading: onboardingLoading } = useOnboarding();
  const router = useRouter();
  const segments = useSegments();

  useEffect(() => {
    if (authLoading || onboardingLoading) return;

    const inAuthGroup = segments[0] === '(auth)';
    const inTabsGroup = segments[0] === '(tabs)';

    if (!isAuthenticated) {
      // Auth yoksa login sayfasına yönlendir
      if (!inAuthGroup) {
        router.replace('/(auth)/login');
      }
    } else {
      // Auth varsa onboarding kontrolü yap
      if (!isOnboardingCompleted) {
        // Onboarding tamamlanmamışsa onboarding modal göster
        // Modal zaten OnboardingProvider'da handle ediliyor
        if (inAuthGroup) {
          router.replace('/(tabs)');
        }
      } else {
        // Onboarding tamamlanmışsa ana uygulamaya geç
        if (inAuthGroup) {
          router.replace('/(tabs)');
        }
      }
    }
  }, [isAuthenticated, isOnboardingCompleted, authLoading, onboardingLoading, segments, router]);

  return <>{children}</>;
}

// Ana Layout Component
function MainLayout() {
  const colorScheme = useColorScheme();

  // Deep link handling
  useEffect(() => {
    const handleDeepLink = (url: string) => {
      console.log('🔗 Deep link received:', url);
      
      if (url.includes('auth-callback')) {
        console.log('✅ Auth callback detected, processing...');
        // Supabase otomatik olarak session'ı handle edecek
        // onAuthStateChange listener'ı tetiklenecek
      }
    };

    // Uygulama açıkken gelen deep link'ler
    const subscription = Linking.addEventListener('url', ({ url }) => {
      handleDeepLink(url);
    });

    // Uygulama kapalıyken gelen deep link'ler
    Linking.getInitialURL().then((url) => {
      if (url) {
        handleDeepLink(url);
      }
    });

    return () => subscription?.remove();
  }, []);

  // Notification servisini başlat
  useEffect(() => {
    const initializeNotifications = async () => {
      try {
        // Expo Go'da bildirimleri başlatma
        if (Constants.executionEnvironment === 'storeClient') {
          return;
        }
        const isInitialized = await notificationService.initialize();
        if (isInitialized) {
          console.log('Notification service initialized successfully');
          // Haftalık plan hatırlatıcısını zamanla
          await notificationService.scheduleWeeklyPlanReminder();
          // Günlük çalışma hatırlatıcılarını zamanla
          await notificationService.scheduleDailyStudyReminders();
        }
      } catch (error) {
        console.error('Notification initialization error:', error);
      }
    };

    initializeNotifications();
  }, []);

  return (
    <NavigationThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <Stack>
        <Stack.Screen name="(auth)" options={{ headerShown: false }} />
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="modal" options={{ presentation: 'modal', title: 'Modal' }} />
        <Stack.Screen name="study-plan" options={{ presentation: 'modal', title: 'Çalışma Planı' }} />
        <Stack.Screen name="profile" options={{ presentation: 'modal', title: 'Profil' }} />
      </Stack>
      <StatusBar style="auto" />
    </NavigationThemeProvider>
  );
}

export default function RootLayout() {
  return (
    <ThemeProvider>
      <BadgeProvider>
        <AuthProvider>
          <OnboardingProvider>
            <AuthGuard>
              <MainLayout />
            </AuthGuard>
          </OnboardingProvider>
        </AuthProvider>
      </BadgeProvider>
    </ThemeProvider>
  );
}
