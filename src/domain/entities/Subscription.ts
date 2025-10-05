// Domain Entity: Subscription
export type PlanId = 'free' | 'standard' | 'premium';
export type BillingCycle = 'monthly' | 'yearly';

export interface PlanFeatures {
  weeklyChatLimit: number | 'unlimited';
  chatTokenLimit: number | 'unlimited';
  weeklyStudyPlanLimit: number;
  studyPlanRevisions: number | 'unlimited';
  testUploadLimit: number | 'unlimited';
  denemeUploadLimit: number | 'unlimited';
  weeklyCameraQuestionLimit: number | 'unlimited';
  useAdvancedModel: boolean;
  fallbackToBasicModel: boolean;
}

export interface SubscriptionPlanEntity {
  id: PlanId;
  name: string;
  price: number;
  currency: 'USD';
  features: PlanFeatures;
  description: string;
  popular?: boolean;
}

export interface UserSubscriptionEntity {
  id: string;
  userId: string;
  planId: PlanId;
  billingCycle: BillingCycle;
  startDate: string;
  endDate: string | null;
  status: 'active' | 'canceled' | 'past_due' | 'incomplete';
}




