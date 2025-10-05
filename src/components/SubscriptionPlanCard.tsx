// CoachTale - Subscription Plan Card Component
// Abonelik planı kartı komponenti

import { SubscriptionPlan } from '@/types';
import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';

interface SubscriptionPlanCardProps {
  plan: SubscriptionPlan;
  isSelected: boolean;
  onSelect: (planId: string) => void;
  theme: any;
}

export default function SubscriptionPlanCard({ 
  plan, 
  isSelected, 
  onSelect, 
  theme 
}: SubscriptionPlanCardProps) {
  const formatPrice = (price: number) => {
    if (price === 0) return 'Ücretsiz';
    return `${price.toFixed(2)} ${plan.currency}`;
  };

  const getFeatureIcon = (feature: string) => {
    switch (feature) {
      case 'chat':
        return 'chatbubbles';
      case 'studyPlan':
        return 'calendar';
      case 'camera':
        return 'camera';
      case 'test':
        return 'document-text';
      case 'ai':
        return 'sparkles';
      default:
        return 'checkmark';
    }
  };

  const renderFeature = (label: string, value: string | number, icon: string) => (
    <View key={label} className="flex-row items-center mb-2">
      <Ionicons 
        name={icon as any} 
        size={16} 
        color={theme.colors.primary} 
        style={{ marginRight: 8 }}
      />
      <Text className="text-sm flex-1" style={{ color: theme.colors.text }}>
        {label}
      </Text>
      <Text className="text-sm font-medium" style={{ color: theme.colors.textMuted }}>
        {value === 'unlimited' ? 'Sınırsız' : value}
      </Text>
    </View>
  );

  return (
    <TouchableOpacity
      onPress={() => onSelect(plan.id)}
      className={`p-6 rounded-2xl border-2 mb-4 ${
        isSelected ? 'border-primary' : 'border-border'
      }`}
      style={{
        backgroundColor: isSelected ? theme.colors.primary + '10' : theme.colors.cardBackground,
        borderColor: isSelected ? theme.colors.primary : theme.colors.border,
      }}
    >
      {/* Plan Header */}
      <View className="flex-row items-center justify-between mb-4">
        <View className="flex-1">
          <View className="flex-row items-center mb-1">
            <Text className="text-xl font-bold" style={{ color: theme.colors.text }}>
              {plan.name}
            </Text>
            {plan.popular && (
              <View 
                className="ml-3 px-2 py-1 rounded-full"
                style={{ backgroundColor: theme.colors.primary }}
              >
                <Text className="text-xs font-bold" style={{ color: '#FFFFFF' }}>
                  Popüler
                </Text>
              </View>
            )}
          </View>
          <Text className="text-2xl font-bold" style={{ color: theme.colors.primary }}>
            {formatPrice(plan.price)}
          </Text>
        </View>
        <View 
          className={`w-6 h-6 rounded-full border-2 items-center justify-center ${
            isSelected ? 'border-primary bg-primary' : 'border-border'
          }`}
        >
          {isSelected && (
            <Ionicons name="checkmark" size={16} color="#FFFFFF" />
          )}
        </View>
      </View>

      {/* Plan Description */}
      <Text className="text-sm mb-4" style={{ color: theme.colors.textMuted }}>
        {plan.description}
      </Text>

      {/* Features */}
      <View className="space-y-2">
        {renderFeature(
          'Haftalık Sohbet',
          plan.features.weeklyChatLimit,
          getFeatureIcon('chat')
        )}
        {renderFeature(
          'Çalışma Programı',
          plan.features.weeklyStudyPlanLimit,
          getFeatureIcon('studyPlan')
        )}
        {plan.features.studyPlanRevisions !== 'unlimited' && plan.features.studyPlanRevisions > 0 && (
          renderFeature(
            'Program Revize',
            plan.features.studyPlanRevisions,
            getFeatureIcon('studyPlan')
          )
        )}
        {renderFeature(
          'Kamera Soru',
          plan.features.weeklyCameraQuestionLimit,
          getFeatureIcon('camera')
        )}
        {renderFeature(
          'Test/Deneme',
          plan.features.testUploadLimit,
          getFeatureIcon('test')
        )}
        {plan.features.useAdvancedModel && (
          renderFeature(
            'Gelişmiş AI',
            'Aktif',
            getFeatureIcon('ai')
          )
        )}
      </View>

      {/* Token Limit (sadece free ve standard için) */}
      {plan.features.chatTokenLimit !== 'unlimited' && (
        <View className="mt-4 p-3 rounded-xl" style={{ backgroundColor: theme.colors.inputBackground }}>
          <Text className="text-xs font-medium mb-1" style={{ color: theme.colors.textMuted }}>
            Token Sınırı
          </Text>
          <Text className="text-sm" style={{ color: theme.colors.text }}>
            {plan.features.chatTokenLimit.toLocaleString()} token/hafta
          </Text>
        </View>
      )}

      {/* Premium için özel not */}
      {plan.id === 'premium' && (
        <View className="mt-4 p-3 rounded-xl" style={{ backgroundColor: theme.colors.primary + '20' }}>
          <Text className="text-xs font-medium mb-1" style={{ color: theme.colors.primary }}>
            Premium Özellik
          </Text>
          <Text className="text-sm" style={{ color: theme.colors.text }}>
            Yüksek kullanımda otomatik olarak daha hızlı modele geçiş
          </Text>
        </View>
      )}
    </TouchableOpacity>
  );
}
