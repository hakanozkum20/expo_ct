import { SUBSCRIPTION_PLANS } from '@data/subscription/subscriptionService';
import type { SubscriptionPlanEntity, UserSubscriptionEntity } from '@domain/entities/Subscription';
import type { SubscriptionRepository } from '@domain/repositories/SubscriptionRepository';
import AsyncStorage from '@react-native-async-storage/async-storage';

const SUBS_KEY = (userId: string) => `coachtale_user_subscription_${userId}`;

export const subscriptionRepositoryAdapter: SubscriptionRepository = {
  async listPlans(): Promise<SubscriptionPlanEntity[]> {
    // Legacy sabit plan listesini domain entity'e döndürüyoruz
    return SUBSCRIPTION_PLANS as unknown as SubscriptionPlanEntity[];
  },

  async getUserSubscription(userId: string): Promise<UserSubscriptionEntity | null> {
    try {
      const raw = await AsyncStorage.getItem(SUBS_KEY(userId));
      if (!raw) return null;
      return JSON.parse(raw) as UserSubscriptionEntity;
    } catch {
      return null;
    }
  },

  async upsertUserSubscription(data: UserSubscriptionEntity): Promise<UserSubscriptionEntity> {
    await AsyncStorage.setItem(SUBS_KEY(data.userId), JSON.stringify(data));
    return data;
  },
};




