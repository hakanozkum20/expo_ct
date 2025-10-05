// CoachTale - Subscription Service
// Abonelik planları ve kullanım takibi servisi

import { ApiResponse, SubscriptionPlan, UsageLimits, UsageStatus, UsageTracking } from '@/types';

// Plan tanımları
export const SUBSCRIPTION_PLANS: SubscriptionPlan[] = [
  {
    id: 'free',
    name: 'Ücretsiz',
    price: 0,
    currency: 'USD',
    description: 'Temel özelliklerle başlayın',
    features: {
      weeklyChatLimit: 5, // Haftalık 5 sohbet
      chatTokenLimit: 1000, // 1000 token sınırı
      weeklyStudyPlanLimit: 1, // Haftalık 1 çalışma programı
      studyPlanRevisions: 0, // Revize hakkı yok
      testUploadLimit: 'unlimited', // Test yükleme sınırsız
      denemeUploadLimit: 'unlimited', // Deneme yükleme sınırsız
      weeklyCameraQuestionLimit: 5, // Haftalık 5 kamera soru
      useAdvancedModel: false, // Temel model
      fallbackToBasicModel: false,
    },
  },
  {
    id: 'standard',
    name: 'Standart',
    price: 15,
    currency: 'USD',
    description: 'Daha fazla özellik ve esneklik',
    popular: true,
    features: {
      weeklyChatLimit: 20, // Haftalık 20 sohbet
      chatTokenLimit: 5000, // 5000 token sınırı
      weeklyStudyPlanLimit: 1, // Haftalık 1 çalışma programı
      studyPlanRevisions: 1, // 1 revize hakkı
      testUploadLimit: 'unlimited', // Test yükleme sınırsız
      denemeUploadLimit: 'unlimited', // Deneme yükleme sınırsız
      weeklyCameraQuestionLimit: 15, // Haftalık 15 kamera soru
      useAdvancedModel: true, // Gelişmiş model
      fallbackToBasicModel: true,
    },
  },
  {
    id: 'premium',
    name: 'Premium',
    price: 25,
    currency: 'USD',
    description: 'Sınırsız erişim ve en iyi performans',
    features: {
      weeklyChatLimit: 'unlimited', // Sınırsız sohbet
      chatTokenLimit: 'unlimited', // Sınırsız token (ama gecikme olabilir)
      weeklyStudyPlanLimit: 9999, // Sembolik olarak çok yüksek hak
      studyPlanRevisions: 'unlimited', // Sınırsız revize
      testUploadLimit: 'unlimited', // Test yükleme sınırsız
      denemeUploadLimit: 'unlimited', // Deneme yükleme sınırsız
      weeklyCameraQuestionLimit: 'unlimited', // Sınırsız kamera soru
      useAdvancedModel: true, // Gelişmiş model
      fallbackToBasicModel: true, // Gecikme durumunda temel modele geçiş
    },
  },
];

// Haftanın başlangıç tarihini hesapla (Pazartesi)
export function getWeekStart(date: Date = new Date()): Date {
  const d = new Date(date);
  const day = d.getDay();
  const diff = d.getDate() - day + (day === 0 ? -6 : 1); // Pazartesi
  d.setDate(diff);
  d.setHours(0, 0, 0, 0);
  return d;
}

// Haftanın bitiş tarihini hesapla (Pazar)
export function getWeekEnd(date: Date = new Date()): Date {
  const weekStart = getWeekStart(date);
  const weekEnd = new Date(weekStart);
  weekEnd.setDate(weekEnd.getDate() + 6);
  weekEnd.setHours(23, 59, 59, 999);
  return weekEnd;
}

// Kullanım limitlerini al
export function getUsageLimits(planId: 'free' | 'standard' | 'premium'): UsageLimits {
  const plan = SUBSCRIPTION_PLANS.find(p => p.id === planId);
  if (!plan) {
    throw new Error('Geçersiz plan ID');
  }

  return {
    chatLimit: plan.features.weeklyChatLimit,
    studyPlanLimit: plan.features.weeklyStudyPlanLimit,
    studyPlanRevisions: plan.features.studyPlanRevisions,
    testUploadLimit: plan.features.testUploadLimit,
    denemeUploadLimit: plan.features.denemeUploadLimit,
    cameraQuestionLimit: plan.features.weeklyCameraQuestionLimit,
    chatTokenLimit: plan.features.chatTokenLimit,
  };
}

// Kullanım durumunu kontrol et
export function checkUsageStatus(
  currentUsage: UsageTracking,
  limits: UsageLimits
): UsageStatus {
  const exceededLimits = {
    chat: limits.chatLimit !== 'unlimited' && currentUsage.chatMessagesUsed >= limits.chatLimit,
    studyPlan: currentUsage.studyPlansGenerated >= limits.studyPlanLimit,
    studyPlanRevisions: limits.studyPlanRevisions !== 'unlimited' && 
      currentUsage.studyPlanRevisionsUsed >= limits.studyPlanRevisions,
    testUpload: limits.testUploadLimit !== 'unlimited' && 
      currentUsage.testsUploaded >= limits.testUploadLimit,
    denemeUpload: limits.denemeUploadLimit !== 'unlimited' && 
      currentUsage.denemesUploaded >= limits.denemeUploadLimit,
    cameraQuestion: limits.cameraQuestionLimit !== 'unlimited' && 
      currentUsage.cameraQuestionsUsed >= limits.cameraQuestionLimit,
    chatToken: limits.chatTokenLimit !== 'unlimited' && 
      currentUsage.chatTokensUsed >= limits.chatTokenLimit,
  };

  const isWithinLimits = !Object.values(exceededLimits).some(exceeded => exceeded);

  const remainingUsage = {
    chat: limits.chatLimit === 'unlimited' ? 'unlimited' as const : 
      Math.max(0, limits.chatLimit - currentUsage.chatMessagesUsed),
    studyPlan: Math.max(0, limits.studyPlanLimit - currentUsage.studyPlansGenerated),
    studyPlanRevisions: limits.studyPlanRevisions === 'unlimited' ? 'unlimited' as const : 
      Math.max(0, limits.studyPlanRevisions - currentUsage.studyPlanRevisionsUsed),
    testUpload: limits.testUploadLimit === 'unlimited' ? 'unlimited' as const : 
      Math.max(0, limits.testUploadLimit - currentUsage.testsUploaded),
    denemeUpload: limits.denemeUploadLimit === 'unlimited' ? 'unlimited' as const : 
      Math.max(0, limits.denemeUploadLimit - currentUsage.denemesUploaded),
    cameraQuestion: limits.cameraQuestionLimit === 'unlimited' ? 'unlimited' as const : 
      Math.max(0, limits.cameraQuestionLimit - currentUsage.cameraQuestionsUsed),
    chatToken: limits.chatTokenLimit === 'unlimited' ? 'unlimited' as const : 
      Math.max(0, limits.chatTokenLimit - currentUsage.chatTokensUsed),
  };

  return {
    isWithinLimits,
    exceededLimits,
    remainingUsage,
  };
}

// Kullanım takibini güncelle
export function updateUsageTracking(
  currentUsage: UsageTracking,
  updateType: 'chat' | 'studyPlan' | 'studyPlanRevision' | 'testUpload' | 'denemeUpload' | 'cameraQuestion' | 'chatToken',
  amount: number = 1
): UsageTracking {
  const updated = { ...currentUsage };

  switch (updateType) {
    case 'chat':
      updated.chatMessagesUsed += amount;
      break;
    case 'studyPlan':
      updated.studyPlansGenerated += amount;
      break;
    case 'studyPlanRevision':
      updated.studyPlanRevisionsUsed += amount;
      break;
    case 'testUpload':
      updated.testsUploaded += amount;
      break;
    case 'denemeUpload':
      updated.denemesUploaded += amount;
      break;
    case 'cameraQuestion':
      updated.cameraQuestionsUsed += amount;
      break;
    case 'chatToken':
      updated.chatTokensUsed += amount;
      break;
  }

  updated.updatedAt = new Date();
  return updated;
}

// Yeni haftalık kullanım takibi oluştur
export function createNewWeekUsageTracking(userId: string): UsageTracking {
  const weekStart = getWeekStart();
  const weekEnd = getWeekEnd();

  return {
    id: `usage_${userId}_${weekStart.getTime()}`,
    userId,
    weekStart,
    weekEnd,
    chatMessagesUsed: 0,
    chatTokensUsed: 0,
    studyPlansGenerated: 0,
    studyPlanRevisionsUsed: 0,
    testsUploaded: 0,
    denemesUploaded: 0,
    cameraQuestionsUsed: 0,
    advancedModelCalls: 0,
    basicModelCalls: 0,
    createdAt: new Date(),
    updatedAt: new Date(),
  };
}

// Plan özelliklerini kontrol et
export function canUseFeature(
  planId: 'free' | 'standard' | 'premium',
  feature: keyof SubscriptionPlan['features']
): boolean {
  const plan = SUBSCRIPTION_PLANS.find(p => p.id === planId);
  if (!plan) return false;

  const featureValue = plan.features[feature];
  
  if (typeof featureValue === 'boolean') {
    return featureValue;
  }
  
  if (featureValue === 'unlimited') {
    return true;
  }
  
  return featureValue > 0;
}

// AI model seçimi (token sınırına göre)
export function selectAIModel(
  planId: 'free' | 'standard' | 'premium',
  currentTokens: number,
  requestedTokens: number
): 'basic' | 'advanced' | 'fallback' {
  const plan = SUBSCRIPTION_PLANS.find(p => p.id === planId);
  if (!plan) return 'basic';

  // Premium plan - gelişmiş model kullan
  if (planId === 'premium') {
    if (plan.features.fallbackToBasicModel && 
        currentTokens + requestedTokens > (plan.features.chatTokenLimit as number)) {
      return 'fallback'; // Gecikme ile temel model
    }
    return 'advanced';
  }

  // Standard plan - gelişmiş model kullan
  if (planId === 'standard' && plan.features.useAdvancedModel) {
    return 'advanced';
  }

  // Free plan - temel model
  return 'basic';
}

// Mock API fonksiyonları (gerçek implementasyon için)
export const subscriptionService = {
  // Kullanım takibini al
  async getUsageTracking(userId: string): Promise<ApiResponse<UsageTracking>> {
    try {
      // TODO: Supabase'den kullanım takibini al
      const weekStart = getWeekStart();
      const mockUsage = createNewWeekUsageTracking(userId);
      
      return {
        success: true,
        data: mockUsage,
        message: 'Kullanım takibi alındı',
      };
    } catch (error) {
      console.error('Usage tracking error:', error);
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Kullanım takibi alınamadı',
      };
    }
  },

  // Kullanım takibini güncelle
  async updateUsageTracking(
    userId: string,
    updateType: 'chat' | 'studyPlan' | 'studyPlanRevision' | 'testUpload' | 'denemeUpload' | 'cameraQuestion' | 'chatToken',
    amount: number = 1
  ): Promise<ApiResponse<UsageTracking>> {
    try {
      // TODO: Supabase'de kullanım takibini güncelle
      const currentUsage = await this.getUsageTracking(userId);
      if (!currentUsage.success || !currentUsage.data) {
        throw new Error('Kullanım takibi alınamadı');
      }

      const updated = updateUsageTracking(currentUsage.data, updateType, amount);
      
      return {
        success: true,
        data: updated,
        message: 'Kullanım takibi güncellendi',
      };
    } catch (error) {
      console.error('Usage update error:', error);
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Kullanım takibi güncellenemedi',
      };
    }
  },

  // Kullanım durumunu kontrol et
  async checkUsageStatus(userId: string, planId: 'free' | 'standard' | 'premium'): Promise<ApiResponse<UsageStatus>> {
    try {
      const usageResponse = await this.getUsageTracking(userId);
      if (!usageResponse.success || !usageResponse.data) {
        throw new Error('Kullanım takibi alınamadı');
      }

      const limits = getUsageLimits(planId);
      const status = checkUsageStatus(usageResponse.data, limits);

      return {
        success: true,
        data: status,
        message: 'Kullanım durumu kontrol edildi',
      };
    } catch (error) {
      console.error('Usage status check error:', error);
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Kullanım durumu kontrol edilemedi',
      };
    }
  },

  // Plan listesini al
  async getPlans(): Promise<ApiResponse<SubscriptionPlan[]>> {
    try {
      return {
        success: true,
        data: SUBSCRIPTION_PLANS,
        message: 'Planlar alındı',
      };
    } catch (error) {
      console.error('Plans fetch error:', error);
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Planlar alınamadı',
      };
    }
  },

  // Plan detayını al
  async getPlan(planId: 'free' | 'standard' | 'premium'): Promise<ApiResponse<SubscriptionPlan>> {
    try {
      const plan = SUBSCRIPTION_PLANS.find(p => p.id === planId);
      if (!plan) {
        throw new Error('Plan bulunamadı');
      }

      return {
        success: true,
        data: plan,
        message: 'Plan detayı alındı',
      };
    } catch (error) {
      console.error('Plan fetch error:', error);
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Plan detayı alınamadı',
      };
    }
  },
};

export default subscriptionService;
