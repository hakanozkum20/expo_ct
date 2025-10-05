import ThemeSwitch from '@/components/customs/ThemeSwitch';
import { useTheme } from '@/contexts/ThemeContext';
import React from 'react';
import { Dimensions, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width } = Dimensions.get('window');

export default function StatsScreen() {
  const { theme } = useTheme();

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
            <View>
              <Text 
                className="text-2xl font-bold"
                style={{ color: theme.colors.text }}
              >
                İstatistikler
              </Text>
              <Text 
                className="text-sm mt-1"
                style={{ color: theme.colors.textMuted }}
              >
                Performans analizi
              </Text>
            </View>
            <ThemeSwitch size="sm" />
          </View>
        </View>

        {/* Weekly Overview */}
        <View className="px-5 mb-6">
          <Text 
            className="text-lg font-bold mb-4"
            style={{ color: theme.colors.text }}
          >
            Bu Hafta
          </Text>
          <View className="flex-row justify-between">
            <View 
              className="p-4 rounded-2xl items-center flex-1 mr-2"
              style={{ backgroundColor: theme.colors.cardBackground }}
            >
              <Text 
                className="text-2xl font-bold mb-1"
                style={{ color: theme.colors.primary }}
              >
                168
              </Text>
              <Text 
                className="text-xs text-center"
                style={{ color: theme.colors.textMuted }}
              >
                Soru Çözüldü
              </Text>
            </View>
            <View 
              className="p-4 rounded-2xl items-center flex-1 mx-1"
              style={{ backgroundColor: theme.colors.cardBackground }}
            >
              <Text 
                className="text-2xl font-bold mb-1"
                style={{ color: theme.colors.success }}
              >
                14.5h
              </Text>
              <Text 
                className="text-xs text-center"
                style={{ color: theme.colors.textMuted }}
              >
                Çalışma Süresi
              </Text>
            </View>
            <View 
              className="p-4 rounded-2xl items-center flex-1 ml-2"
              style={{ backgroundColor: theme.colors.cardBackground }}
            >
              <Text 
                className="text-2xl font-bold mb-1"
                style={{ color: theme.colors.accent }}
              >
                87%
              </Text>
              <Text 
                className="text-xs text-center"
                style={{ color: theme.colors.textMuted }}
              >
                Doğruluk
              </Text>
            </View>
          </View>
        </View>

        {/* Subject Performance */}
        <View className="px-5 mb-6">
          <Text 
            className="text-lg font-bold mb-4"
            style={{ color: theme.colors.text }}
          >
            Ders Bazında Performans
          </Text>
          
          <View 
            className="p-5 rounded-2xl mb-4"
            style={{ backgroundColor: theme.colors.cardBackground }}
          >
            <View className="flex-row items-center justify-between mb-3">
              <Text 
                className="text-base font-bold"
                style={{ color: theme.colors.text }}
              >
                Matematik
              </Text>
              <Text 
                className="text-lg font-bold"
                style={{ color: theme.colors.primary }}
              >
                92%
              </Text>
            </View>
            <View 
              className="h-2 rounded-full mb-2"
              style={{ backgroundColor: theme.colors.border }}
            >
              <View 
                className="h-full rounded-full"
                style={{ 
                  backgroundColor: theme.colors.primary,
                  width: '92%' 
                }}
              />
            </View>
            <Text 
              className="text-xs"
              style={{ color: theme.colors.textMuted }}
            >
              45/49 soru doğru
            </Text>
          </View>

          <View 
            className="p-5 rounded-2xl mb-4"
            style={{ backgroundColor: theme.colors.cardBackground }}
          >
            <View className="flex-row items-center justify-between mb-3">
              <Text 
                className="text-base font-bold"
                style={{ color: theme.colors.text }}
              >
                Türkçe
              </Text>
              <Text 
                className="text-lg font-bold"
                style={{ color: theme.colors.success }}
              >
                88%
              </Text>
            </View>
            <View 
              className="h-2 rounded-full mb-2"
              style={{ backgroundColor: theme.colors.border }}
            >
              <View 
                className="h-full rounded-full"
                style={{ 
                  backgroundColor: theme.colors.success,
                  width: '88%' 
                }}
              />
            </View>
            <Text 
              className="text-xs"
              style={{ color: theme.colors.textMuted }}
            >
              44/50 soru doğru
            </Text>
          </View>

          <View 
            className="p-5 rounded-2xl mb-4"
            style={{ backgroundColor: theme.colors.cardBackground }}
          >
            <View className="flex-row items-center justify-between mb-3">
              <Text 
                className="text-base font-bold"
                style={{ color: theme.colors.text }}
              >
                Fen Bilimleri
              </Text>
              <Text 
                className="text-lg font-bold"
                style={{ color: theme.colors.warning }}
              >
                78%
              </Text>
            </View>
            <View 
              className="h-2 rounded-full mb-2"
              style={{ backgroundColor: theme.colors.border }}
            >
              <View 
                className="h-full rounded-full"
                style={{ 
                  backgroundColor: theme.colors.warning,
                  width: '78%' 
                }}
              />
            </View>
            <Text 
              className="text-xs"
              style={{ color: theme.colors.textMuted }}
            >
              39/50 soru doğru
            </Text>
          </View>

          <View 
            className="p-5 rounded-2xl"
            style={{ backgroundColor: theme.colors.cardBackground }}
          >
            <View className="flex-row items-center justify-between mb-3">
              <Text 
                className="text-base font-bold"
                style={{ color: theme.colors.text }}
              >
                Sosyal Bilimler
              </Text>
              <Text 
                className="text-lg font-bold"
                style={{ color: theme.colors.error }}
              >
                65%
              </Text>
            </View>
            <View 
              className="h-2 rounded-full mb-2"
              style={{ backgroundColor: theme.colors.border }}
            >
              <View 
                className="h-full rounded-full"
                style={{ 
                  backgroundColor: theme.colors.error,
                  width: '65%' 
                }}
              />
            </View>
            <Text 
              className="text-xs"
              style={{ color: theme.colors.textMuted }}
            >
              32/49 soru doğru
            </Text>
          </View>
        </View>

        {/* Study Streak */}
        <View className="px-5 mb-6">
          <Text 
            className="text-lg font-bold mb-4"
            style={{ color: theme.colors.text }}
          >
            Çalışma Serisi
          </Text>
          <View 
            className="p-5 rounded-2xl items-center"
            style={{ backgroundColor: theme.colors.cardBackground }}
          >
            <Text className="text-4xl mb-3">🔥</Text>
            <Text 
              className="text-3xl font-bold mb-2"
              style={{ color: theme.colors.warning }}
            >
              12 Gün
            </Text>
            <Text 
              className="text-sm text-center mb-4"
              style={{ color: theme.colors.textMuted }}
            >
              Kesintisiz çalışma serisi
            </Text>
            <View className="flex-row">
              {Array.from({ length: 12 }, (_, i) => (
                <View
                  key={i}
                  className="w-3 h-3 rounded-full mr-1"
                  style={{ backgroundColor: theme.colors.warning }}
                />
              ))}
              {Array.from({ length: 3 }, (_, i) => (
                <View
                  key={i + 12}
                  className="w-3 h-3 rounded-full mr-1"
                  style={{ backgroundColor: theme.colors.border }}
                />
              ))}
            </View>
            <Text 
              className="text-xs mt-2"
              style={{ color: theme.colors.textMuted }}
            >
              Hedef: 30 gün
            </Text>
          </View>
        </View>

        {/* Time Distribution */}
        <View className="px-5 mb-6">
          <Text 
            className="text-lg font-bold mb-4"
            style={{ color: theme.colors.text }}
          >
            Zaman Dağılımı
          </Text>
          <View 
            className="p-5 rounded-2xl"
            style={{ backgroundColor: theme.colors.cardBackground }}
          >
            <View className="flex-row items-center justify-between mb-4">
              <Text 
                className="text-sm"
                style={{ color: theme.colors.textMuted }}
              >
                Sabah (06:00-12:00)
              </Text>
              <Text 
                className="text-sm font-bold"
                style={{ color: theme.colors.text }}
              >
                4.2h
              </Text>
            </View>
            <View className="flex-row items-center justify-between mb-4">
              <Text 
                className="text-sm"
                style={{ color: theme.colors.textMuted }}
              >
                Öğleden Sonra (12:00-18:00)
              </Text>
              <Text 
                className="text-sm font-bold"
                style={{ color: theme.colors.text }}
              >
                6.8h
              </Text>
            </View>
            <View className="flex-row items-center justify-between mb-4">
              <Text 
                className="text-sm"
                style={{ color: theme.colors.textMuted }}
              >
                Akşam (18:00-24:00)
              </Text>
              <Text 
                className="text-sm font-bold"
                style={{ color: theme.colors.text }}
              >
                3.5h
              </Text>
            </View>
            <View className="flex-row items-center justify-between">
              <Text 
                className="text-sm"
                style={{ color: theme.colors.textMuted }}
              >
                Gece (00:00-06:00)
              </Text>
              <Text 
                className="text-sm font-bold"
                style={{ color: theme.colors.text }}
              >
                0h
              </Text>
            </View>
          </View>
        </View>

        {/* Goals Progress */}
        <View className="px-5">
          <Text 
            className="text-lg font-bold mb-4"
            style={{ color: theme.colors.text }}
          >
            Hedefler
          </Text>
          <View 
            className="p-5 rounded-2xl"
            style={{ backgroundColor: theme.colors.cardBackground }}
          >
            <View className="flex-row items-center justify-between mb-4">
              <Text 
                className="text-base font-bold"
                style={{ color: theme.colors.text }}
              >
                Aylık Soru Hedefi
              </Text>
              <Text 
                className="text-sm font-bold"
                style={{ color: theme.colors.primary }}
              >
                672/1000
              </Text>
            </View>
            <View 
              className="h-2 rounded-full mb-2"
              style={{ backgroundColor: theme.colors.border }}
            >
              <View 
                className="h-full rounded-full"
                style={{ 
                  backgroundColor: theme.colors.primary,
                  width: '67%' 
                }}
              />
            </View>
            <Text 
              className="text-xs"
              style={{ color: theme.colors.textMuted }}
            >
              328 soru kaldı
            </Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}