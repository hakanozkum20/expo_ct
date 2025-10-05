import ThemeSwitch from '@/components/customs/ThemeSwitch';
import { useTheme } from '@/contexts/ThemeContext';
import React from 'react';
import { ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

interface LeaderboardEntry {
  id: string;
  name: string;
  score: number;
  rank: number;
  avatar: string;
  isCurrentUser?: boolean;
}

const mockData: LeaderboardEntry[] = [
  { id: '1', name: 'Ahmet Yusuf Şahinci', score: 2450, rank: 1, avatar: '🥇', isCurrentUser: false },
  { id: '2', name: 'Ayşe Kaya', score: 2380, rank: 2, avatar: '🥈', isCurrentUser: true },
  { id: '3', name: 'Mehmet Demir', score: 2320, rank: 3, avatar: '🥉', isCurrentUser: false },
  { id: '4', name: 'Fatma Öz', score: 2280, rank: 4, avatar: '4️⃣', isCurrentUser: false },
  { id: '5', name: 'Ali Çelik', score: 2250, rank: 5, avatar: '5️⃣', isCurrentUser: false },
  { id: '6', name: 'Zeynep Arslan', score: 2200, rank: 6, avatar: '6️⃣', isCurrentUser: false },
  { id: '7', name: 'Can Yıldız', score: 2180, rank: 7, avatar: '7️⃣', isCurrentUser: false },
  { id: '8', name: 'Elif Şahin', score: 2150, rank: 8, avatar: '8️⃣', isCurrentUser: false },
];

export default function LeaderboardScreen() {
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
                Liderlik Tablosu
              </Text>
              <Text 
                className="text-sm mt-1"
                style={{ color: theme.colors.textMuted }}
              >
                Haftalık sıralama
              </Text>
            </View>
            <ThemeSwitch size="sm" />
          </View>
        </View>

        {/* Current User Stats */}
        <View className="px-5 mb-6">
          <View 
            className="p-5 rounded-2xl"
            style={{ backgroundColor: theme.colors.cardBackground }}
          >
            <View className="flex-row items-center justify-between mb-4">
              <View className="flex-row items-center">
                <Text className="text-3xl mr-4">🥈</Text>
                <View>
                <Text 
                  className="text-lg font-bold"
                  style={{ color: theme.colors.text }}
                >
                  Ayşe Kaya
                </Text>
                <Text 
                  className="text-sm"
                  style={{ color: theme.colors.textMuted }}
                >
                  2. sırada
                </Text>
                </View>
              </View>
              <View className="items-end">
                <Text 
                  className="text-2xl font-bold"
                  style={{ color: theme.colors.primary }}
                >
                  2,380
                </Text>
                <Text 
                  className="text-sm"
                  style={{ color: theme.colors.textMuted }}
                >
                  puan
                </Text>
              </View>
            </View>
            <View 
              className="h-2 rounded-full"
              style={{ backgroundColor: theme.colors.border }}
            >
              <View 
                className="h-full rounded-full"
                style={{ 
                  backgroundColor: theme.colors.primary,
                  width: '85%' 
                }}
              />
            </View>
            <Text 
              className="text-xs mt-2"
              style={{ color: theme.colors.textMuted }}
            >
              Birinci sıraya 70 puan kaldı
            </Text>
          </View>
        </View>

        {/* Leaderboard List */}
        <View className="px-5">
          <Text 
            className="text-lg font-bold mb-4"
            style={{ color: theme.colors.text }}
          >
            Genel Sıralama
          </Text>
          
          {mockData.map((entry, index) => (
            <View
              key={entry.id}
              className="flex-row items-center p-4 rounded-2xl mb-3"
              style={{ 
                backgroundColor: entry.isCurrentUser 
                  ? `${theme.colors.primary}20` 
                  : theme.colors.cardBackground
              }}
            >
              <View className="w-12 h-12 rounded-full justify-center items-center mr-4">
                <Text className="text-2xl">{entry.avatar}</Text>
              </View>
              
              <View className="flex-1">
                <Text 
                  className="text-base font-bold"
                  style={{ 
                    color: entry.isCurrentUser 
                      ? theme.colors.primary 
                      : theme.colors.text
                  }}
                >
                  {entry.name}
                </Text>
                <Text 
                  className="text-sm"
                  style={{ color: theme.colors.textMuted }}
                >
                  {entry.rank === 1 ? 'Altın' : 
                   entry.rank === 2 ? 'Gümüş' : 
                   entry.rank === 3 ? 'Bronz' : 
                   `${entry.rank}. sıra`}
                </Text>
              </View>
              
              <View className="items-end">
                <Text 
                  className="text-lg font-bold"
                  style={{ color: theme.colors.text }}
                >
                  {entry.score.toLocaleString()}
                </Text>
                <Text 
                  className="text-xs"
                  style={{ color: theme.colors.textMuted }}
                >
                  puan
                </Text>
              </View>
            </View>
          ))}
        </View>

        {/* Achievement Badges */}
        <View className="px-5 mt-6">
          <Text 
            className="text-lg font-bold mb-4"
            style={{ color: theme.colors.text }}
          >
            Başarı Rozetleri
          </Text>
          <View className="flex-row flex-wrap justify-between">
            <View 
              className="p-4 rounded-2xl items-center mb-4"
              style={{ 
                backgroundColor: theme.colors.cardBackground,
                width: '48%',
              }}
            >
              <Text className="text-3xl mb-2">🏆</Text>
              <Text 
                className="text-sm font-bold text-center"
                style={{ color: theme.colors.text }}
              >
                Haftalık Şampiyon
              </Text>
              <Text 
                className="text-xs text-center mt-1"
                style={{ color: theme.colors.textMuted }}
              >
                3 kez
              </Text>
            </View>
            
            <View 
              className="p-4 rounded-2xl items-center mb-4"
              style={{ 
                backgroundColor: theme.colors.cardBackground,
                width: '48%',
              }}
            >
              <Text className="text-3xl mb-2">🔥</Text>
              <Text 
                className="text-sm font-bold text-center"
                style={{ color: theme.colors.text }}
              >
                Ateşli Seri
              </Text>
              <Text 
                className="text-xs text-center mt-1"
                style={{ color: theme.colors.textMuted }}
              >
                7 gün
              </Text>
            </View>
            
            <View 
              className="p-4 rounded-2xl items-center mb-4"
              style={{ 
                backgroundColor: theme.colors.cardBackground,
                width: '48%',
              }}
            >
              <Text className="text-3xl mb-2">⚡</Text>
              <Text 
                className="text-sm font-bold text-center"
                style={{ color: theme.colors.text }}
              >
                Hızlı Çözücü
              </Text>
              <Text 
                className="text-xs text-center mt-1"
                style={{ color: theme.colors.textMuted }}
              >
                5 kez
              </Text>
            </View>
            
            <View 
              className="p-4 rounded-2xl items-center mb-4"
              style={{ 
                backgroundColor: theme.colors.cardBackground,
                width: '48%',
              }}
            >
              <Text className="text-3xl mb-2">🎯</Text>
              <Text 
                className="text-sm font-bold text-center"
                style={{ color: theme.colors.text }}
              >
                Hedef Avcısı
              </Text>
              <Text 
                className="text-xs text-center mt-1"
                style={{ color: theme.colors.textMuted }}
              >
                12 kez
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}