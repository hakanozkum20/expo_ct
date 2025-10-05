import type { OnboardingEntity } from '../entities/Onboarding';

export interface OnboardingRepository {
  getByUserId(userId: string): Promise<OnboardingEntity | null>;
  save(data: OnboardingEntity): Promise<OnboardingEntity>;
}




