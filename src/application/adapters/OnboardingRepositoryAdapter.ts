import { onboardingService as legacyOnboardingService } from '@/services/onboardingService';
import type { OnboardingEntity } from '@domain/entities/Onboarding';
import type { OnboardingRepository } from '@domain/repositories/OnboardingRepository';

// Adapter: Legacy onboardingService -> Domain OnboardingRepository port
export const onboardingRepositoryAdapter: OnboardingRepository = {
  async getByUserId(userId: string): Promise<OnboardingEntity | null> {
    try {
      // Legacy servis doğrudan get metoduna sahip değilse, mock/null dönebiliriz
      // veya AsyncStorage/Supabase tarafındaki mevcut okuma fonksiyonunu bağlayabiliriz.
      // Şimdilik null dönüyoruz; context zaten localden okuyor.
      return null;
    } catch {
      return null;
    }
  },

  async save(data: OnboardingEntity): Promise<OnboardingEntity> {
    // Legacy servis, userId ve kısıtlı alanları bekliyor; cast ile köprü kuruyoruz.
    const { userId, ...rest } = data as any;
    const response = await legacyOnboardingService.saveOnboardingData(userId, rest);
    if (!response.success || !response.data) {
      throw new Error(response.error || 'Onboarding verileri kaydedilemedi');
    }
    return response.data as OnboardingEntity;
  },
};




