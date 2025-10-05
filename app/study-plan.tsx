import { useAuth } from '@/contexts/AuthContext';
import { useOnboarding } from '@/contexts/OnboardingContext';
import { useTheme } from '@/contexts/ThemeContext';
import { studyPlanService } from '@application/use-cases/studyPlanService';
import type { WeeklyStudyPlanEntity as WeeklyStudyPlan } from '@domain/entities/StudyPlan';
import { Ionicons } from '@expo/vector-icons';
import { notificationService } from '@infra/notification/notificationService';
import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
    Alert,
    Modal,
    RefreshControl,
    SafeAreaView,
    ScrollView,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

// WeeklyStudyPlan interface'i studyPlanService'den import ediliyor

export default function StudyPlanScreen() {
  const { theme } = useTheme();
  const { user } = useAuth();
  const { onboardingData } = useOnboarding();
  const router = useRouter();
  const [currentPlan, setCurrentPlan] = useState<WeeklyStudyPlan | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [showGenerateModal, setShowGenerateModal] = useState(false);

  // Mock veri - gerçek implementasyonda AI servisinden gelecek
  const mockStudyPlan: WeeklyPlan = {
    id: 'plan_2024_week_1',
    weekStart: '2024-01-15',
    weekEnd: '2024-01-21',
    focusAreas: ['Matematik - Fonksiyonlar', 'Fizik - Elektrik', 'Türkçe - Edebiyat'],
    weakSubjects: ['Fizik', 'Kimya'],
    strongSubjects: ['Matematik', 'Türkçe'],
    dailyPlans: [
      {
        id: 'monday',
        day: 'Pazartesi',
        date: '15 Oca',
        subjects: [
          { subject: 'Matematik', topic: 'Fonksiyonlar', duration: 90, priority: 'high', completed: true },
          { subject: 'Fizik', topic: 'Elektrik', duration: 60, priority: 'high', completed: false },
          { subject: 'Türkçe', topic: 'Edebiyat', duration: 45, priority: 'medium', completed: false },
        ],
        totalDuration: 195,
        completedDuration: 90,
      },
      {
        id: 'tuesday',
        day: 'Salı',
        date: '16 Oca',
        subjects: [
          { subject: 'Matematik', topic: 'Logaritma', duration: 75, priority: 'high', completed: false },
          { subject: 'Kimya', topic: 'Organik Kimya', duration: 60, priority: 'high', completed: false },
          { subject: 'Türkçe', topic: 'Dil Bilgisi', duration: 30, priority: 'low', completed: false },
        ],
        totalDuration: 165,
        completedDuration: 0,
      },
      {
        id: 'wednesday',
        day: 'Çarşamba',
        date: '17 Oca',
        subjects: [
          { subject: 'Fizik', topic: 'Dalgalar', duration: 90, priority: 'high', completed: false },
          { subject: 'Matematik', topic: 'Türev', duration: 60, priority: 'medium', completed: false },
          { subject: 'Tarih', topic: 'Osmanlı Tarihi', duration: 45, priority: 'low', completed: false },
        ],
        totalDuration: 195,
        completedDuration: 0,
      },
      {
        id: 'thursday',
        day: 'Perşembe',
        date: '18 Oca',
        subjects: [
          { subject: 'Kimya', topic: 'Asit-Baz', duration: 75, priority: 'high', completed: false },
          { subject: 'Türkçe', topic: 'Paragraf', duration: 60, priority: 'medium', completed: false },
          { subject: 'Matematik', topic: 'İntegral', duration: 45, priority: 'low', completed: false },
        ],
        totalDuration: 180,
        completedDuration: 0,
      },
      {
        id: 'friday',
        day: 'Cuma',
        date: '19 Oca',
        subjects: [
          { subject: 'Fizik', topic: 'Optik', duration: 90, priority: 'high', completed: false },
          { subject: 'Matematik', topic: 'Limit', duration: 60, priority: 'medium', completed: false },
          { subject: 'Coğrafya', topic: 'İklim', duration: 30, priority: 'low', completed: false },
        ],
        totalDuration: 180,
        completedDuration: 0,
      },
      {
        id: 'saturday',
        day: 'Cumartesi',
        date: '20 Oca',
        subjects: [
          { subject: 'Deneme Sınavı', topic: 'TYT Denemesi', duration: 120, priority: 'high', completed: false },
          { subject: 'Matematik', topic: 'Geometri', duration: 60, priority: 'medium', completed: false },
        ],
        totalDuration: 180,
        completedDuration: 0,
      },
      {
        id: 'sunday',
        day: 'Pazar',
        date: '21 Oca',
        subjects: [
          { subject: 'Tekrar', topic: 'Haftalık Tekrar', duration: 90, priority: 'high', completed: false },
          { subject: 'Eksik Konular', topic: 'Tamamlama', duration: 60, priority: 'medium', completed: false },
        ],
        totalDuration: 150,
        completedDuration: 0,
      },
    ],
    totalHours: 20.5,
    completedHours: 1.5,
    progress: 7.3,
  };

  useEffect(() => {
    loadStudyPlan();
  }, []);

  const loadStudyPlan = async () => {
    setIsLoading(true);
    try {
      if (!user || !onboardingData) {
        console.log('User or onboarding data not available');
        return;
      }

      // Performans verilerini al
      const performanceResult = await studyPlanService.analyzePerformance(user.id);
      if (!performanceResult.success) {
        throw new Error(performanceResult.error);
      }

      // AI ile çalışma planı oluştur
      const planResult = await studyPlanService.generateWeeklyPlan({
        studentId: user.id,
        examType: user.examType,
        onboardingData,
        performanceData: performanceResult.data || [],
        currentWeek: new Date().toISOString().split('T')[0],
        preferences: {
          maxDailyHours: 4,
          preferredStudyTimes: ['09:00', '14:00', '19:00'],
          breakFrequency: 25,
        },
      });

      if (planResult.success && planResult.data) {
        setCurrentPlan(planResult.data);
        
        // Plan hazır olduğunda bildirim gönder
        await notificationService.sendStudyPlanNotification(
          planResult.data.id,
          planResult.data.weekStart
        );
      } else {
        throw new Error(planResult.error || 'Plan oluşturulamadı');
      }
    } catch (error) {
      console.error('Study plan load error:', error);
      // Hata durumunda mock veriyi kullan
      setCurrentPlan(mockStudyPlan);
    } finally {
      setIsLoading(false);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadStudyPlan();
    setRefreshing(false);
  };

  const generateNewPlan = async () => {
    try {
      setShowGenerateModal(false);
      setIsLoading(true);
      
      if (!user || !onboardingData) {
        Alert.alert('Hata', 'Kullanıcı bilgileri eksik');
        return;
      }

      // Performans verilerini al
      const performanceResult = await studyPlanService.analyzePerformance(user.id);
      if (!performanceResult.success) {
        throw new Error(performanceResult.error);
      }

      // AI ile yeni plan oluştur
      const planResult = await studyPlanService.generateWeeklyPlan({
        studentId: user.id,
        examType: user.examType,
        onboardingData,
        performanceData: performanceResult.data || [],
        currentWeek: new Date().toISOString().split('T')[0],
        preferences: {
          maxDailyHours: 4,
          preferredStudyTimes: ['09:00', '14:00', '19:00'],
          breakFrequency: 25,
        },
      });

      if (planResult.success && planResult.data) {
        setCurrentPlan(planResult.data);
        
        // Yeni plan bildirimi gönder
        await notificationService.sendStudyPlanNotification(
          planResult.data.id,
          planResult.data.weekStart
        );
        
        Alert.alert(
          'Yeni Plan Hazır!',
          'AI tarafından performansınıza göre yeni bir çalışma planı oluşturuldu.',
          [{ text: 'Tamam' }]
        );
      } else {
        throw new Error(planResult.error || 'Plan oluşturulamadı');
      }
    } catch (error) {
      console.error('Plan generation error:', error);
      Alert.alert('Hata', 'Plan oluşturulurken bir hata oluştu.');
    } finally {
      setIsLoading(false);
    }
  };

  const toggleSubjectCompletion = (dayId: string, subjectIndex: number) => {
    if (!currentPlan) return;
    
    const updatedPlan = { ...currentPlan };
    const dayIndex = updatedPlan.dailyPlans.findIndex(day => day.id === dayId);
    
    if (dayIndex !== -1) {
      updatedPlan.dailyPlans[dayIndex].subjects[subjectIndex].completed = 
        !updatedPlan.dailyPlans[dayIndex].subjects[subjectIndex].completed;
      
      // Günlük tamamlanan süreyi güncelle
      const completedDuration = updatedPlan.dailyPlans[dayIndex].subjects
        .filter(subject => subject.completed)
        .reduce((total, subject) => total + subject.duration, 0);
      
      updatedPlan.dailyPlans[dayIndex].completedDuration = completedDuration;
      
      // Haftalık toplam tamamlanan süreyi güncelle
      const totalCompleted = updatedPlan.dailyPlans
        .reduce((total, day) => total + day.completedDuration, 0);
      
      updatedPlan.completedHours = totalCompleted / 60;
      updatedPlan.progress = (updatedPlan.completedHours / updatedPlan.totalHours) * 100;
      
      setCurrentPlan(updatedPlan);
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return theme.colors.error;
      case 'medium': return theme.colors.warning;
      case 'low': return theme.colors.success;
      default: return theme.colors.textMuted;
    }
  };

  const getPriorityText = (priority: string) => {
    switch (priority) {
      case 'high': return 'Yüksek';
      case 'medium': return 'Orta';
      case 'low': return 'Düşük';
      default: return '';
    }
  };

  if (isLoading) {
    return (
      <SafeAreaView className="flex-1" style={{ backgroundColor: theme.colors.background }}>
        <View className="flex-1 justify-center items-center">
          <Text style={{ color: theme.colors.text }}>Plan yükleniyor...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1" style={{ backgroundColor: theme.colors.background }}>
      {/* Header */}
      <View className="flex-row items-center justify-between px-5 py-4">
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color={theme.colors.text} />
        </TouchableOpacity>
        <Text className="text-lg font-bold" style={{ color: theme.colors.text }}>
          Haftalık Çalışma Planı
        </Text>
        <TouchableOpacity onPress={() => setShowGenerateModal(true)}>
          <Ionicons name="refresh" size={24} color={theme.colors.primary} />
        </TouchableOpacity>
      </View>

      <ScrollView 
        className="flex-1"
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        showsVerticalScrollIndicator={false}
      >
        {currentPlan && (
          <>
            {/* Haftalık Özet */}
            <View className="px-5 mb-6">
              <View 
                className="p-5 rounded-2xl"
                style={{ backgroundColor: theme.colors.cardBackground }}
              >
                <View className="flex-row justify-between items-center mb-4">
                  <Text className="text-lg font-bold" style={{ color: theme.colors.text }}>
                    Bu Hafta
                  </Text>
                  <Text className="text-sm" style={{ color: theme.colors.textMuted }}>
                    {currentPlan.weekStart} - {currentPlan.weekEnd}
                  </Text>
                </View>
                
                {/* Progress Bar */}
                <View className="mb-4">
                  <View className="flex-row justify-between items-center mb-2">
                    <Text className="text-sm font-medium" style={{ color: theme.colors.text }}>
                      İlerleme
                    </Text>
                    <Text className="text-sm font-bold" style={{ color: theme.colors.primary }}>
                      {currentPlan.progress.toFixed(1)}%
                    </Text>
                  </View>
                  <View 
                    className="h-3 rounded-full"
                    style={{ backgroundColor: theme.colors.border }}
                  >
                    <View 
                      className="h-full rounded-full"
                      style={{ 
                        backgroundColor: theme.colors.primary,
                        width: `${currentPlan.progress}%` 
                      }}
                    />
                  </View>
                  <Text className="text-xs mt-1" style={{ color: theme.colors.textMuted }}>
                    {currentPlan.completedHours.toFixed(1)}h / {currentPlan.totalHours}h tamamlandı
                  </Text>
                </View>

                {/* Focus Areas */}
                <View>
                  <Text className="text-sm font-medium mb-2" style={{ color: theme.colors.text }}>
                    Odak Alanları
                  </Text>
                  <View className="flex-row flex-wrap">
                    {currentPlan.focusAreas.map((area, index) => (
                      <View
                        key={index}
                        className="px-3 py-1 rounded-full mr-2 mb-2"
                        style={{ backgroundColor: theme.colors.primary + '20' }}
                      >
                        <Text className="text-xs font-medium" style={{ color: theme.colors.primary }}>
                          {area}
                        </Text>
                      </View>
                    ))}
                  </View>
                </View>
              </View>
            </View>

            {/* Günlük Planlar */}
            <View className="px-5">
              <Text className="text-lg font-bold mb-4" style={{ color: theme.colors.text }}>
                Günlük Program
              </Text>
              
              {currentPlan.dailyPlans.map((dayPlan) => (
                <View 
                  key={dayPlan.id}
                  className="mb-4 p-5 rounded-2xl"
                  style={{ backgroundColor: theme.colors.cardBackground }}
                >
                  {/* Gün Header */}
                  <View className="flex-row justify-between items-center mb-4">
                    <View>
                      <Text className="text-base font-bold" style={{ color: theme.colors.text }}>
                        {dayPlan.day}
                      </Text>
                      <Text className="text-sm" style={{ color: theme.colors.textMuted }}>
                        {dayPlan.date}
                      </Text>
                    </View>
                    <View className="items-end">
                      <Text className="text-sm font-bold" style={{ color: theme.colors.primary }}>
                        {dayPlan.completedDuration}/{dayPlan.totalDuration} dk
                      </Text>
                      <View 
                        className="h-2 w-20 rounded-full mt-1"
                        style={{ backgroundColor: theme.colors.border }}
                      >
                        <View 
                          className="h-full rounded-full"
                          style={{ 
                            backgroundColor: theme.colors.primary,
                            width: `${(dayPlan.completedDuration / dayPlan.totalDuration) * 100}%` 
                          }}
                        />
                      </View>
                    </View>
                  </View>

                  {/* Konular */}
                  {dayPlan.subjects.map((subject, index) => (
                    <TouchableOpacity
                      key={index}
                      className="flex-row items-center justify-between p-3 rounded-xl mb-2"
                      style={{ 
                        backgroundColor: subject.completed 
                          ? theme.colors.success + '20' 
                          : theme.colors.background 
                      }}
                      onPress={() => toggleSubjectCompletion(dayPlan.id, index)}
                    >
                      <View className="flex-1">
                        <View className="flex-row items-center mb-1">
                          <Text className="text-sm font-bold mr-2" style={{ color: theme.colors.text }}>
                            {subject.subject}
                          </Text>
                          <View 
                            className="px-2 py-1 rounded-full"
                            style={{ backgroundColor: getPriorityColor(subject.priority) + '20' }}
                          >
                            <Text 
                              className="text-xs font-medium"
                              style={{ color: getPriorityColor(subject.priority) }}
                            >
                              {getPriorityText(subject.priority)}
                            </Text>
                          </View>
                        </View>
                        <Text className="text-xs" style={{ color: theme.colors.textMuted }}>
                          {subject.topic} • {subject.duration} dk
                        </Text>
                      </View>
                      <View className="items-center">
                        {subject.completed ? (
                          <Ionicons name="checkmark-circle" size={24} color={theme.colors.success} />
                        ) : (
                          <View 
                            className="w-6 h-6 rounded-full border-2"
                            style={{ borderColor: theme.colors.border }}
                          />
                        )}
                      </View>
                    </TouchableOpacity>
                  ))}
                </View>
              ))}
            </View>
          </>
        )}
      </ScrollView>

      {/* Yeni Plan Oluştur Modal */}
      <Modal
        visible={showGenerateModal}
        transparent={true}
        animationType="slide"
      >
        <View className="flex-1 justify-end" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <View 
            className="rounded-t-3xl p-6"
            style={{ backgroundColor: theme.colors.background }}
          >
            <Text className="text-lg font-bold mb-4 text-center" style={{ color: theme.colors.text }}>
              Yeni Plan Oluştur
            </Text>
            <Text className="text-sm mb-6 text-center" style={{ color: theme.colors.textMuted }}>
              AI, performans verilerinize göre yeni bir haftalık çalışma planı hazırlayacak.
            </Text>
            
            <View className="flex-row space-x-3">
              <TouchableOpacity
                className="flex-1 py-3 rounded-xl"
                style={{ backgroundColor: theme.colors.border }}
                onPress={() => setShowGenerateModal(false)}
              >
                <Text className="text-center font-medium" style={{ color: theme.colors.text }}>
                  İptal
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                className="flex-1 py-3 rounded-xl"
                style={{ backgroundColor: theme.colors.primary }}
                onPress={generateNewPlan}
              >
                <Text className="text-center font-medium text-white">
                  Oluştur
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}
