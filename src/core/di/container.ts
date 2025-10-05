import { onboardingRepositoryAdapter } from '@application/adapters/OnboardingRepositoryAdapter';
import { studyPlanServiceAdapter } from '@application/adapters/StudyPlanServiceAdapter';
import { subscriptionRepositoryAdapter } from '@application/adapters/SubscriptionRepositoryAdapter';
import type { OnboardingRepository } from '@domain/repositories/OnboardingRepository';
import type { SubscriptionRepository } from '@domain/repositories/SubscriptionRepository';
import type { StudyPlanService } from '@domain/services/StudyPlanService';

// Basit DI Container (mock/real seçimi için ENV kullanılabilir)
export interface Container {
  studyPlanService: StudyPlanService;
  onboardingRepository: OnboardingRepository;
  subscriptionRepository: SubscriptionRepository;
}

export const container: Container = {
  studyPlanService: studyPlanServiceAdapter,
  onboardingRepository: onboardingRepositoryAdapter,
  subscriptionRepository: subscriptionRepositoryAdapter,
};


