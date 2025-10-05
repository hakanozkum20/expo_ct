import Logo from '@/components/customs/Logo';
import ThemeSwitch from '@/components/customs/ThemeSwitch';
import { useRouter } from 'expo-router';
import React from 'react';
import {
  Dimensions,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import OnboardingModal from '../../components/OnboardingModal';
import { useAuth } from '../../contexts/AuthContext';
import { useOnboarding } from '../../contexts/OnboardingContext';
import { useTheme } from '../../contexts/ThemeContext';
import ParentDashboard from './ParentDashboard';

const { width } = Dimensions.get('window');

export default function HomeScreen() {
  const { theme } = useTheme();
  const { userRole } = useAuth();
  const { isOnboardingCompleted, completeOnboarding, isLoading } = useOnboarding();
  const router = useRouter();

  // Debug bilgisi
  console.log('HomeScreen - Onboarding Status:', {
    isOnboardingCompleted,
    isLoading,
    userRole
  });

  // Veli modundaysa ParentDashboard'u göster
  if (userRole === 'parent') {
    return <ParentDashboard />;
  }

  // Onboarding tamamlanmamışsa modal göster
  if (!isLoading && !isOnboardingCompleted) {
    return (
      <OnboardingModal
        visible={true}
        onComplete={async (data) => {
          try {
            await completeOnboarding(data as any);
            console.log('Onboarding completed:', data);
          } catch (error) {
            console.error('Onboarding completion error:', error);
          }
        }}
      />
    );
  }

  return (
    <SafeAreaView className="flex-1" style={{ backgroundColor: theme.colors.background }}>
      <ScrollView 
        className="flex-1"
        contentContainerStyle={{ paddingBottom: 100 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View className="px-5 pt-5 pb-6">
          <View className="flex-row justify-between items-center">
            <View className="flex-row items-center">
              <View 
                className="w-12 h-12 rounded-xl justify-center items-center mr-4"
                style={{ backgroundColor: theme.colors.primary + '20' }}
              >
                <Logo size={32} />
              </View>
              <View>
                <Text 
                  className="text-2xl font-bold"
                  style={{ color: theme.colors.text }}
                >
                  CoachTale
                </Text>
                <Text 
                  className="text-sm mt-1"
                  style={{ color: theme.colors.textMuted }}
                >
                  Hoş geldin, Ayşe!
                </Text>
              </View>
            </View>
            <View className="flex-row items-center">
              <ThemeSwitch size="sm" />
              <TouchableOpacity 
                className="w-11 h-11 rounded-full justify-center items-center ml-3"
                style={{ backgroundColor: theme.colors.cardBackground }}
                onPress={() => router.push('/profile')}
              >
                <Text className="text-xl">👤</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* İstatistik Kartları */}
        <View className="px-5 mb-8">
          <View className="flex-row justify-between">
            <View 
              className="flex-1 p-5 rounded-2xl items-center mr-2"
              style={{ backgroundColor: theme.colors.cardBackground }}
            >
              <Text className="text-2xl mb-2">📚</Text>
              <Text 
                className="text-xl font-bold mb-1"
                style={{ color: theme.colors.text }}
              >
                24
              </Text>
              <Text 
                className="text-xs text-center"
                style={{ color: theme.colors.textMuted }}
              >
                Bugünkü Sorular
              </Text>
            </View>
            <View 
              className="flex-1 p-5 rounded-2xl items-center mx-1"
              style={{ backgroundColor: theme.colors.cardBackground }}
            >
              <Text className="text-2xl mb-2">⏱️</Text>
              <Text 
                className="text-xl font-bold mb-1"
                style={{ color: theme.colors.text }}
              >
                2.5h
              </Text>
              <Text 
                className="text-xs text-center"
                style={{ color: theme.colors.textMuted }}
              >
                Çalışma Süresi
              </Text>
            </View>
            <View 
              className="flex-1 p-5 rounded-2xl items-center ml-2"
              style={{ backgroundColor: theme.colors.cardBackground }}
            >
              <Text className="text-2xl mb-2">🎯</Text>
              <Text 
                className="text-xl font-bold mb-1"
                style={{ color: theme.colors.text }}
              >
                87%
              </Text>
              <Text 
                className="text-xs text-center"
                style={{ color: theme.colors.textMuted }}
              >
                Doğruluk Oranı
              </Text>
            </View>
          </View>
        </View>

        {/* Hızlı Erişim Butonları */}
        <View className="px-5 mb-8">
          <Text 
            className="text-lg font-bold mb-4"
            style={{ color: theme.colors.text }}
          >
            Hızlı Erişim
          </Text>
          <View className="flex-row flex-wrap justify-between">
            <TouchableOpacity 
              className="p-5 rounded-2xl items-center mb-4"
              style={{ 
                backgroundColor: theme.colors.cardBackground,
                width: (width - 50) / 2,
              }}
              onPress={() => router.push('/(tabs)/chat')}
            >
              <Text className="text-3xl mb-2">🤖</Text>
              <Text 
                className="text-base font-bold mb-1"
                style={{ color: theme.colors.text }}
              >
                AI Mentor
              </Text>
              <Text 
                className="text-xs text-center"
                style={{ color: theme.colors.textMuted }}
              >
                Soru sor
              </Text>
            </TouchableOpacity>
            <TouchableOpacity 
              className="p-5 rounded-2xl items-center mb-4"
              style={{ 
                backgroundColor: theme.colors.cardBackground,
                width: (width - 50) / 2,
              }}
              onPress={() => router.push('/(tabs)/test')}
            >
              <Text className="text-3xl mb-2">📝</Text>
              <Text 
                className="text-base font-bold mb-1"
                style={{ color: theme.colors.text }}
              >
                Test Çöz
              </Text>
              <Text 
                className="text-xs text-center"
                style={{ color: theme.colors.textMuted }}
              >
                Deneme sınavı
              </Text>
            </TouchableOpacity>
            <TouchableOpacity 
              className="p-5 rounded-2xl items-center mb-4"
              style={{ 
                backgroundColor: theme.colors.cardBackground,
                width: (width - 50) / 2,
              }}
              onPress={() => router.push('/(tabs)/stats')}
            >
              <Text className="text-3xl mb-2">📊</Text>
              <Text 
                className="text-base font-bold mb-1"
                style={{ color: theme.colors.text }}
              >
                Analiz
              </Text>
              <Text 
                className="text-xs text-center"
                style={{ color: theme.colors.textMuted }}
              >
                Performansım
              </Text>
            </TouchableOpacity>
            <TouchableOpacity 
              className="p-5 rounded-2xl items-center mb-4"
              style={{ 
                backgroundColor: theme.colors.cardBackground,
                width: (width - 50) / 2,
              }}
              onPress={() => router.push('/study-plan')}
            >
              <Text className="text-3xl mb-2">📅</Text>
              <Text 
                className="text-base font-bold mb-1"
                style={{ color: theme.colors.text }}
              >
                Plan
              </Text>
              <Text 
                className="text-xs text-center"
                style={{ color: theme.colors.textMuted }}
              >
                Çalışma planı
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Günlük Hedefler */}
        <View className="px-5 mb-8">
          <Text 
            className="text-lg font-bold mb-4"
            style={{ color: theme.colors.text }}
          >
            Günlük Hedefler
          </Text>
          <View 
            className="p-5 rounded-2xl"
            style={{ backgroundColor: theme.colors.cardBackground }}
          >
            {/* Soru Hedefi */}
            <View className="flex-row items-center mb-6">
              <Text className="text-2xl mr-4">📚</Text>
              <View className="flex-1">
                <View className="flex-row justify-between items-center mb-2">
                  <Text 
                    className="text-base font-bold"
                    style={{ color: theme.colors.text }}
                  >
                    20 Soru Çöz
                  </Text>
                  <Text 
                    className="text-sm font-bold"
                    style={{ color: theme.colors.primary }}
                  >
                    16/20
                  </Text>
                </View>
                <View 
                  className="h-2 rounded-full mb-1"
                  style={{ backgroundColor: theme.colors.border }}
                >
                  <View 
                    className="h-full rounded-full"
                    style={{ 
                      backgroundColor: theme.colors.primary,
                      width: '80%' 
                    }}
                  />
                </View>
                <Text 
                  className="text-xs"
                  style={{ color: theme.colors.textMuted }}
                >
                  %80 tamamlandı
                </Text>
              </View>
            </View>
            
            {/* Çalışma Süresi Hedefi */}
            <View className="flex-row items-center">
              <Text className="text-2xl mr-4">⏰</Text>
              <View className="flex-1">
                <View className="flex-row justify-between items-center mb-2">
                  <Text 
                    className="text-base font-bold"
                    style={{ color: theme.colors.text }}
                  >
                    2 Saat Çalış
                  </Text>
                  <Text 
                    className="text-sm font-bold"
                    style={{ color: theme.colors.accent }}
                  >
                    1.5/2h
                  </Text>
                </View>
                <View 
                  className="h-2 rounded-full mb-1"
                  style={{ backgroundColor: theme.colors.border }}
                >
                  <View 
                    className="h-full rounded-full"
                    style={{ 
                      backgroundColor: theme.colors.accent,
                      width: '75%' 
                    }}
                  />
                </View>
                <Text 
                  className="text-xs"
                  style={{ color: theme.colors.textMuted }}
                >
                  %75 tamamlandı
                </Text>
              </View>
            </View>
          </View>
        </View>

        {/* Son Aktiviteler */}
        <View className="px-5 mb-8">
          <Text 
            className="text-lg font-bold mb-4"
            style={{ color: theme.colors.text }}
          >
            Son Aktiviteler
          </Text>
          <View 
            className="p-5 rounded-2xl"
            style={{ backgroundColor: theme.colors.cardBackground }}
          >
            <View className="flex-row items-center mb-4">
              <Text className="text-xl mr-4">✅</Text>
              <View className="flex-1">
                <Text 
                  className="text-sm font-medium mb-1"
                  style={{ color: theme.colors.text }}
                >
                  Matematik Testi Tamamlandı
                </Text>
                <Text 
                  className="text-xs"
                  style={{ color: theme.colors.textMuted }}
                >
                  2 saat önce
                </Text>
              </View>
              <Text 
                className="text-sm font-bold"
                style={{ color: theme.colors.success }}
              >
                85%
              </Text>
            </View>
            <View className="flex-row items-center mb-4">
              <Text className="text-xl mr-4">📖</Text>
              <View className="flex-1">
                <Text 
                  className="text-sm font-medium mb-1"
                  style={{ color: theme.colors.text }}
                >
                  Türkçe Konu Tekrarı
                </Text>
                <Text 
                  className="text-xs"
                  style={{ color: theme.colors.textMuted }}
                >
                  4 saat önce
                </Text>
              </View>
              <Text 
                className="text-sm font-bold"
                style={{ color: theme.colors.primary }}
              >
                Tamamlandı
              </Text>
            </View>
            <View className="flex-row items-center">
              <Text className="text-xl mr-4">🤖</Text>
              <View className="flex-1">
                <Text 
                  className="text-sm font-medium mb-1"
                  style={{ color: theme.colors.text }}
                >
                  AI Mentor Sohbeti
                </Text>
                <Text 
                  className="text-xs"
                  style={{ color: theme.colors.textMuted }}
                >
                  6 saat önce
                </Text>
              </View>
              <Text 
                className="text-sm font-bold"
                style={{ color: theme.colors.warning }}
              >
                15 dk
              </Text>
            </View>
          </View>
        </View>

        {/* Motivasyon Kartı */}
        <View className="px-5 mb-5">
          <View 
            className="p-5 rounded-2xl items-center"
            style={{ backgroundColor: theme.colors.cardBackground }}
          >
            <Text className="text-4xl mb-2">💪</Text>
            <Text 
              className="text-lg font-bold mb-2 text-center"
              style={{ color: theme.colors.text }}
            >
              Harika gidiyorsun!
            </Text>
            <Text 
              className="text-sm text-center leading-5"
              style={{ color: theme.colors.textMuted }}
            >
              Bu hafta 120 soru çözdün ve %85 doğruluk oranına ulaştın. 
              Hedefine ulaşmana çok az kaldı! 🎯
            </Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}