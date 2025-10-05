// CoachTale - Stripe Payment Service
// Stripe ödeme entegrasyonu servisi

import { ApiResponse, StripePaymentIntent, UserSubscription } from '@/types';

// Stripe API anahtarları (gerçek implementasyonda environment variables'dan gelecek)
const STRIPE_PUBLISHABLE_KEY = 'pk_test_51Q...'; // Test key
const STRIPE_SECRET_KEY = 'sk_test_51Q...'; // Test key

// Test kartları için özel işlemler
export const TEST_CARD_ACTIONS = {
  '4242424242424242': 'success', // Visa başarılı
  '4000000000003220': 'requires_action', // 3D Secure
  '4000000000000002': 'insufficient_funds', // Yetersiz bakiye
  '5555555555554444': 'success', // Mastercard başarılı
  '378282246310005': 'success', // Amex başarılı
};

// Plan fiyatlandırması (USD)
export const PLAN_PRICING = {
  standard: {
    monthly: 15,
    yearly: 150, // 10 aylık ödeme (2 ay bedava)
    yearlyDiscount: 17, // %17 indirim
    currency: 'USD',
  },
  premium: {
    monthly: 25,
    yearly: 250, // 10 aylık ödeme (2 ay bedava)
    yearlyDiscount: 17, // %17 indirim
    currency: 'USD',
  },
};

// Stripe servisi
export const stripeService = {
  // Payment Intent oluştur
  async createPaymentIntent(
    planId: 'standard' | 'premium',
    billingCycle: 'monthly' | 'yearly',
    customerId?: string
  ): Promise<ApiResponse<StripePaymentIntent>> {
    try {
      // TODO: Gerçek Stripe API çağrısı
      console.log('Creating payment intent:', { planId, billingCycle, customerId });
      
      const pricing = PLAN_PRICING[planId];
      const amount = billingCycle === 'yearly' ? pricing.yearly : pricing.monthly;
      
      // Simüle edilmiş Payment Intent
      const mockPaymentIntent: StripePaymentIntent = {
        id: `pi_${Date.now()}`,
        amount: amount * 100, // Stripe cent cinsinden
        currency: pricing.currency.toLowerCase(),
        status: 'requires_payment_method',
        clientSecret: `pi_${Date.now()}_secret_${Math.random().toString(36).substr(2, 9)}`,
      };
      
      return {
        success: true,
        data: mockPaymentIntent,
        message: 'Payment intent oluşturuldu',
      };
    } catch (error) {
      console.error('Payment intent creation error:', error);
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Payment intent oluşturulamadı',
      };
    }
  },

  // Abonelik oluştur
  async createSubscription(
    userId: string,
    planId: 'standard' | 'premium',
    billingCycle: 'monthly' | 'yearly',
    paymentMethodId: string
  ): Promise<ApiResponse<UserSubscription>> {
    try {
      // TODO: Gerçek Stripe Subscription API çağrısı
      console.log('Creating subscription:', { userId, planId, billingCycle, paymentMethodId });
      
      const pricing = PLAN_PRICING[planId];
      const now = new Date();
      const endDate = new Date(now);
      
      if (billingCycle === 'yearly') {
        endDate.setFullYear(endDate.getFullYear() + 1);
      } else {
        endDate.setMonth(endDate.getMonth() + 1);
      }
      
      const mockSubscription: UserSubscription = {
        id: `sub_${Date.now()}`,
        userId,
        planId,
        status: 'active',
        billingCycle,
        startDate: now,
        endDate,
        nextBillingDate: endDate,
        stripeSubscriptionId: `sub_${Date.now()}`,
        stripeCustomerId: `cus_${Date.now()}`,
        isTrial: false,
        createdAt: now,
        updatedAt: now,
      };
      
      return {
        success: true,
        data: mockSubscription,
        message: 'Abonelik oluşturuldu',
      };
    } catch (error) {
      console.error('Subscription creation error:', error);
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Abonelik oluşturulamadı',
      };
    }
  },

  // Abonelik iptal et
  async cancelSubscription(subscriptionId: string): Promise<ApiResponse<boolean>> {
    try {
      // TODO: Gerçek Stripe API çağrısı
      console.log('Cancelling subscription:', subscriptionId);
      
      // Simüle edilmiş iptal
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      return {
        success: true,
        data: true,
        message: 'Abonelik iptal edildi',
      };
    } catch (error) {
      console.error('Subscription cancellation error:', error);
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Abonelik iptal edilemedi',
      };
    }
  },

  // Abonelik güncelle
  async updateSubscription(
    subscriptionId: string,
    newPlanId: 'standard' | 'premium',
    billingCycle: 'monthly' | 'yearly'
  ): Promise<ApiResponse<UserSubscription>> {
    try {
      // TODO: Gerçek Stripe API çağrısı
      console.log('Updating subscription:', { subscriptionId, newPlanId, billingCycle });
      
      const now = new Date();
      const endDate = new Date(now);
      
      if (billingCycle === 'yearly') {
        endDate.setFullYear(endDate.getFullYear() + 1);
      } else {
        endDate.setMonth(endDate.getMonth() + 1);
      }
      
      const mockUpdatedSubscription: UserSubscription = {
        id: subscriptionId,
        userId: 'current-user-id',
        planId: newPlanId,
        status: 'active',
        billingCycle,
        startDate: now,
        endDate,
        nextBillingDate: endDate,
        stripeSubscriptionId: subscriptionId,
        stripeCustomerId: `cus_${Date.now()}`,
        isTrial: false,
        createdAt: now,
        updatedAt: now,
      };
      
      return {
        success: true,
        data: mockUpdatedSubscription,
        message: 'Abonelik güncellendi',
      };
    } catch (error) {
      console.error('Subscription update error:', error);
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Abonelik güncellenemedi',
      };
    }
  },

  // Abonelik durumunu kontrol et
  async getSubscriptionStatus(subscriptionId: string): Promise<ApiResponse<UserSubscription>> {
    try {
      // TODO: Gerçek Stripe API çağrısı
      console.log('Getting subscription status:', subscriptionId);
      
      const now = new Date();
      const endDate = new Date(now);
      endDate.setMonth(endDate.getMonth() + 1);
      
      const mockSubscription: UserSubscription = {
        id: subscriptionId,
        userId: 'current-user-id',
        planId: 'standard',
        status: 'active',
        billingCycle: 'monthly',
        startDate: new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000), // 1 hafta önce
        endDate,
        nextBillingDate: endDate,
        stripeSubscriptionId: subscriptionId,
        stripeCustomerId: `cus_${Date.now()}`,
        isTrial: false,
        createdAt: now,
        updatedAt: now,
      };
      
      return {
        success: true,
        data: mockSubscription,
        message: 'Abonelik durumu alındı',
      };
    } catch (error) {
      console.error('Subscription status error:', error);
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Abonelik durumu alınamadı',
      };
    }
  },

  // Fiyat hesapla
  calculatePrice(planId: 'standard' | 'premium', billingCycle: 'monthly' | 'yearly') {
    const pricing = PLAN_PRICING[planId];
    return {
      amount: billingCycle === 'yearly' ? pricing.yearly : pricing.monthly,
      currency: pricing.currency,
      discount: billingCycle === 'yearly' ? pricing.yearlyDiscount : 0,
      originalAmount: billingCycle === 'yearly' ? pricing.monthly * 12 : pricing.monthly,
    };
  },

  // Yıllık indirim hesapla
  calculateYearlyDiscount(planId: 'standard' | 'premium') {
    const pricing = PLAN_PRICING[planId];
    const monthlyTotal = pricing.monthly * 12;
    const yearlyPrice = pricing.yearly;
    const savings = monthlyTotal - yearlyPrice;
    const discountPercentage = Math.round((savings / monthlyTotal) * 100);
    
    return {
      savings,
      discountPercentage,
      monthlyTotal,
      yearlyPrice,
    };
  },
};

export default stripeService;
