// CoachTale - Subscription Screen
// Abonelik planı seçimi ekranı

import SubscriptionPlanCard from '@/components/SubscriptionPlanCard';
import { useAuth } from '@/contexts/AuthContext';
import { useTheme } from '@/contexts/ThemeContext';
import { SUBSCRIPTION_PLANS } from '@data/subscription/subscriptionService';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
    Alert,
    SafeAreaView,
    ScrollView,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

export default function SubscriptionScreen() {
  const { theme } = useTheme();
  const { updateSubscriptionPlan } = useAuth();
  const router = useRouter();
  const [selectedPlan, setSelectedPlan] = useState<'free' | 'standard' | 'premium'>('free');
  const [isLoading, setIsLoading] = useState(false);

  const handlePlanSelect = (planId: string) => {
    setSelectedPlan(planId as 'free' | 'standard' | 'premium');
  };

  const handleSubscribe = async () => {
    setIsLoading(true);
    try {
      // TODO: Gerçek ödeme entegrasyonu buraya gelecek
      console.log('Selected plan:', selectedPlan);
      
      // Simüle edilmiş ödeme
      await new Promise(resolve => setTimeout(resolve, 2000));

      // Ödeme başarılı → Kullanıcının planını hemen güncelle
      await updateSubscriptionPlan(selectedPlan);
      
      Alert.alert(
        'Başarılı!',
        `${SUBSCRIPTION_PLANS.find(p => p.id === selectedPlan)?.name} planına başarıyla abone oldunuz!`,
        [
          {
            text: 'Tamam',
            onPress: () => router.back(),
          },
        ]
      );
    } catch (error) {
      console.error('Subscription error:', error);
      Alert.alert('Hata', 'Abonelik işlemi sırasında bir hata oluştu.');
    } finally {
      setIsLoading(false);
    }
  };

  const selectedPlanData = SUBSCRIPTION_PLANS.find(p => p.id === selectedPlan);

  return (
    <SafeAreaView className="flex-1" style={{ backgroundColor: theme.colors.background }}>
      {/* Header */}
      <View 
        className="px-5 py-4 border-b flex-row items-center justify-between"
        style={{ borderBottomColor: theme.colors.border }}
      >
        <TouchableOpacity
          onPress={() => router.back()}
          className="p-2 rounded-full"
          style={{ backgroundColor: theme.colors.inputBackground }}
        >
          <Ionicons name="arrow-back" size={24} color={theme.colors.text} />
        </TouchableOpacity>
        <Text className="text-lg font-bold" style={{ color: theme.colors.text }}>
          Abonelik Planları
        </Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView 
        className="flex-1 px-5"
        contentContainerStyle={{ paddingBottom: 120 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Hero Section */}
        <View className="items-center py-8">
          <View 
            className="w-20 h-20 rounded-full items-center justify-center mb-4"
            style={{ backgroundColor: theme.colors.primary }}
          >
            <Ionicons name="star" size={40} color="#FFFFFF" />
          </View>
          <Text className="text-2xl font-bold text-center mb-2" style={{ color: theme.colors.text }}>
            Planınızı Seçin
          </Text>
          <Text className="text-center" style={{ color: theme.colors.textMuted }}>
            İhtiyaçlarınıza en uygun planı seçerek CoachTale'den en iyi şekilde yararlanın
          </Text>
        </View>

        {/* Plan Cards */}
        <View className="mb-6">
          {SUBSCRIPTION_PLANS.map((plan) => (
            <SubscriptionPlanCard
              key={plan.id}
              plan={plan}
              isSelected={selectedPlan === plan.id}
              onSelect={handlePlanSelect}
              theme={theme}
            />
          ))}
        </View>

        {/* Features Comparison */}
        <View 
          className="p-5 rounded-2xl mb-6"
          style={{ backgroundColor: theme.colors.cardBackground }}
        >
          <Text className="text-lg font-bold mb-4" style={{ color: theme.colors.text }}>
            Özellik Karşılaştırması
          </Text>
          
          <View className="space-y-3">
            <View className="flex-row items-center justify-between">
              <Text className="text-sm" style={{ color: theme.colors.text }}>
                Haftalık Sohbet Hakkı
              </Text>
              <View className="flex-row space-x-4">
                <Text className="text-sm font-medium" style={{ color: theme.colors.textMuted }}>
                  Free: 5
                </Text>
                <Text className="text-sm font-medium" style={{ color: theme.colors.textMuted }}>
                  Standard: 20
                </Text>
                <Text className="text-sm font-medium" style={{ color: theme.colors.primary }}>
                  Premium: ∞
                </Text>
              </View>
            </View>
            
            <View className="flex-row items-center justify-between">
              <Text className="text-sm" style={{ color: theme.colors.text }}>
                Kamera Soru Hakkı
              </Text>
              <View className="flex-row space-x-4">
                <Text className="text-sm font-medium" style={{ color: theme.colors.textMuted }}>
                  Free: 5
                </Text>
                <Text className="text-sm font-medium" style={{ color: theme.colors.textMuted }}>
                  Standard: 15
                </Text>
                <Text className="text-sm font-medium" style={{ color: theme.colors.primary }}>
                  Premium: ∞
                </Text>
              </View>
            </View>
            
            <View className="flex-row items-center justify-between">
              <Text className="text-sm" style={{ color: theme.colors.text }}>
                AI Model
              </Text>
              <View className="flex-row space-x-4">
                <Text className="text-sm font-medium" style={{ color: theme.colors.textMuted }}>
                  Free: Temel
                </Text>
                <Text className="text-sm font-medium" style={{ color: theme.colors.primary }}>
                  Standard: Gelişmiş
                </Text>
                <Text className="text-sm font-medium" style={{ color: theme.colors.primary }}>
                  Premium: Gelişmiş+
                </Text>
              </View>
            </View>
          </View>
        </View>

        {/* Selected Plan Summary */}
        {selectedPlanData && (
          <View 
            className="p-5 rounded-2xl mb-6"
            style={{ backgroundColor: theme.colors.primary + '10' }}
          >
            <Text className="text-lg font-bold mb-3" style={{ color: theme.colors.text }}>
              Seçilen Plan: {selectedPlanData.name}
            </Text>
            <Text className="text-2xl font-bold mb-2" style={{ color: theme.colors.primary }}>
              {selectedPlanData.price === 0 ? 'Ücretsiz' : `${selectedPlanData.price} ${selectedPlanData.currency}`}
            </Text>
            <Text className="text-sm" style={{ color: theme.colors.textMuted }}>
              {selectedPlanData.description}
            </Text>
          </View>
        )}
      </ScrollView>

      {/* Bottom Action */}
      <View 
        className="px-5 py-4 border-t"
        style={{ 
          backgroundColor: theme.colors.background,
          borderTopColor: theme.colors.border 
        }}
      >
        <TouchableOpacity
          className={`py-4 rounded-2xl ${isLoading ? 'opacity-50' : ''}`}
          style={{ backgroundColor: theme.colors.primary }}
          onPress={handleSubscribe}
          disabled={isLoading}
        >
          <Text className="text-center text-lg font-bold" style={{ color: '#FFFFFF' }}>
            {isLoading ? 'İşleniyor...' : 'Planı Seç'}
          </Text>
        </TouchableOpacity>
        
        <Text className="text-center text-xs mt-2" style={{ color: theme.colors.textMuted }}>
          Abonelik iptal edilebilir. Faturalandırma döngüsü haftalıktır.
        </Text>
      </View>
    </SafeAreaView>
  );
}
