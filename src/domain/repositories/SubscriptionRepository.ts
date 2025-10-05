import type { SubscriptionPlanEntity, UserSubscriptionEntity } from '../entities/Subscription';

export interface SubscriptionRepository {
  listPlans(): Promise<SubscriptionPlanEntity[]>;
  getUserSubscription(userId: string): Promise<UserSubscriptionEntity | null>;
  upsertUserSubscription(data: UserSubscriptionEntity): Promise<UserSubscriptionEntity>;
}




