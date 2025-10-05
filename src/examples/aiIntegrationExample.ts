// AI Entegrasyonu Kullanım Örnekleri
// Bu dosya AI servislerinin nasıl kullanılacağını gösterir

import { OnboardingData } from '@/types';
import { onboardingService } from '@application/use-cases/onboardingService';
import { aiService } from '@infra/ai/aiService';

// Örnek: Onboarding verilerini kaydetme ve AI analizi
export const exampleOnboardingFlow = async (userId: string) => {
  try {
    // 1. Onboarding verilerini kaydet
    const onboardingData: Omit<OnboardingData, 'id' | 'userId' | 'createdAt' | 'updatedAt'> = {
      examType: 'TYT',
      strongSubjects: ['matematik', 'turkce'],
      weakSubjects: ['fizik', 'kimya'],
      strongSubjectTopics: {
        'matematik': ['temel-kavramlar', 'fonksiyonlar'],
        'turkce': ['dil-bilgisi', 'paragraf']
      },
      weakSubjectTopics: {
        'fizik': ['mekanik', 'elektrik'],
        'kimya': ['atom-yapisi', 'periyodik-tablo']
      },
      personalityAnswers: {
        socialLevel: 'ambivert',
        communicationStyle: 'supportive',
        focusLevel: 'medium',
        stressManagement: 'good',
        learningStyle: 'visual'
      },
      parentEmail: 'parent@example.com',
      parentName: 'Veli Adı',
      isCompleted: true,
      completedAt: new Date()
    };

    // Database'e kaydet
    const saveResult = await onboardingService.saveOnboardingData(userId, onboardingData);
    
    if (saveResult.success) {
      console.log('Onboarding verileri kaydedildi:', saveResult.data);
      
      // 2. AI kişilik analizi
      const personalityAnalysis = await aiService.analyzePersonality(saveResult.data!);
      console.log('AI Kişilik Analizi:', personalityAnalysis);
      
      // 3. Kişiselleştirilmiş çalışma planı oluştur
      const studyPlan = await aiService.generateStudyPlan(userId);
      console.log('AI Çalışma Planı:', studyPlan);
      
      // 4. Çalışma önerileri al
      const recommendations = await aiService.generateStudyRecommendations(userId);
      console.log('AI Önerileri:', recommendations);
      
      return {
        success: true,
        data: {
          onboarding: saveResult.data,
          personality: personalityAnalysis,
          studyPlan,
          recommendations
        }
      };
    } else {
      throw new Error(saveResult.error);
    }
  } catch (error) {
    console.error('Onboarding flow error:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Bilinmeyen hata'
    };
  }
};

// Örnek: AI Chat entegrasyonu
export const exampleAIChat = async (userId: string, userMessage: string) => {
  try {
    // 1. Kullanıcının onboarding verilerini al
    const { data: onboardingData } = await onboardingService.getOnboardingData(userId);
    
    if (!onboardingData) {
      throw new Error('Onboarding verileri bulunamadı');
    }
    
    // 2. AI chat context'i oluştur
    const chatContext = {
      userId,
      personalityProfile: await aiService.analyzePersonality(onboardingData),
      currentStreak: 5, // Gerçek uygulamada user stats'tan alınacak
      recentPerformance: {
        accuracy: 75,
        studyTime: 120,
        completedGoals: 3
      },
      currentMood: 'motivated' as const,
      preferredCommunicationStyle: onboardingData.personalityAnswers.communicationStyle
    };
    
    // 3. AI'dan kişiselleştirilmiş yanıt al
    const aiResponse = await aiService.generatePersonalizedResponse(userMessage, chatContext);
    
    console.log('AI Yanıtı:', aiResponse);
    
    return {
      success: true,
      data: aiResponse
    };
  } catch (error) {
    console.error('AI Chat error:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'AI yanıtı alınamadı'
    };
  }
};

// Örnek: Performans analizi ve AI önerileri
export const examplePerformanceAnalysis = async (userId: string, testResults: any) => {
  try {
    // 1. AI ile performans analizi
    const performanceAnalysis = await aiService.analyzePerformance(userId, testResults);
    
    // 2. Kişiselleştirilmiş motivasyon mesajı
    const motivationalMessage = await aiService.generateMotivationalMessage(userId, 'achievement');
    
    // 3. Çalışma önerileri
    const studyRecommendations = await aiService.generateStudyRecommendations(userId);
    
    return {
      success: true,
      data: {
        performance: performanceAnalysis,
        motivation: motivationalMessage,
        recommendations: studyRecommendations
      }
    };
  } catch (error) {
    console.error('Performance analysis error:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Performans analizi yapılamadı'
    };
  }
};

// Örnek: Soru analizi
export const exampleQuestionAnalysis = async (userId: string, question: string, subject: string) => {
  try {
    const analysis = await aiService.analyzeQuestion(question, subject, userId);
    
    return {
      success: true,
      data: analysis
    };
  } catch (error) {
    console.error('Question analysis error:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Soru analizi yapılamadı'
    };
  }
};

// Örnek: Haftalık AI raporu
export const exampleWeeklyAIReport = async (userId: string) => {
  try {
    // 1. Kullanıcının onboarding verilerini al
    const { data: onboardingData } = await onboardingService.getOnboardingData(userId);
    
    if (!onboardingData) {
      throw new Error('Onboarding verileri bulunamadı');
    }
    
    // 2. Kişilik analizi
    const personalityProfile = await aiService.analyzePersonality(onboardingData);
    
    // 3. Çalışma planı
    const studyPlan = await aiService.generateStudyPlan(userId);
    
    // 4. Motivasyon mesajları
    const dailyMotivation = await aiService.generateMotivationalMessage(userId, 'daily');
    const achievementMotivation = await aiService.generateMotivationalMessage(userId, 'achievement');
    
    // 5. Öneriler
    const recommendations = await aiService.generateStudyRecommendations(userId);
    
    return {
      success: true,
      data: {
        personalityProfile,
        studyPlan,
        motivations: {
          daily: dailyMotivation,
          achievement: achievementMotivation
        },
        recommendations,
        reportDate: new Date().toISOString()
      }
    };
  } catch (error) {
    console.error('Weekly AI report error:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Haftalık rapor oluşturulamadı'
    };
  }
};
