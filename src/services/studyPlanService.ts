// CoachTale - AI Study Plan Service
// AI destekli çalışma planı hazırlama servisi

import { ApiResponse, OnboardingData } from '@/types';
import { aiService, AIStudyPlanRequest } from './aiService';

export interface StudySubject {
  subject: string;
  topic: string;
  duration: number; // dakika
  priority: 'high' | 'medium' | 'low';
  difficulty: 'easy' | 'medium' | 'hard';
  completed: boolean;
}

export interface DailyPlan {
  id: string;
  day: string;
  date: string;
  subjects: StudySubject[];
  totalDuration: number;
  completedDuration: number;
  focus: string; // o günün odak noktası
}

export interface WeeklyStudyPlan {
  id: string;
  weekStart: string;
  weekEnd: string;
  studentId: string;
  examType: string;
  focusAreas: string[];
  weakSubjects: string[];
  strongSubjects: string[];
  dailyPlans: DailyPlan[];
  totalHours: number;
  completedHours: number;
  progress: number;
  aiGenerated: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface PerformanceData {
  subject: string;
  topic: string;
  accuracy: number;
  timeSpent: number;
  difficulty: 'easy' | 'medium' | 'hard';
  lastStudied: Date;
  improvement: number; // yüzde olarak iyileşme
}

export interface StudyPlanRequest {
  studentId: string;
  examType: string;
  onboardingData: OnboardingData;
  performanceData: PerformanceData[];
  currentWeek: string;
  preferences?: {
    maxDailyHours: number;
    preferredStudyTimes: string[];
    breakFrequency: number; // dakika
  };
}

// Mock performans verileri
const mockPerformanceData: PerformanceData[] = [
  {
    subject: 'Matematik',
    topic: 'Fonksiyonlar',
    accuracy: 85,
    timeSpent: 120,
    difficulty: 'medium',
    lastStudied: new Date('2024-01-10'),
    improvement: 15,
  },
  {
    subject: 'Fizik',
    topic: 'Elektrik',
    accuracy: 45,
    timeSpent: 90,
    difficulty: 'hard',
    lastStudied: new Date('2024-01-08'),
    improvement: -5,
  },
  {
    subject: 'Türkçe',
    topic: 'Edebiyat',
    accuracy: 78,
    timeSpent: 60,
    difficulty: 'easy',
    lastStudied: new Date('2024-01-12'),
    improvement: 8,
  },
  {
    subject: 'Kimya',
    topic: 'Organik Kimya',
    accuracy: 35,
    timeSpent: 45,
    difficulty: 'hard',
    lastStudied: new Date('2024-01-05'),
    improvement: -12,
  },
  {
    subject: 'Matematik',
    topic: 'Logaritma',
    accuracy: 92,
    timeSpent: 75,
    difficulty: 'medium',
    lastStudied: new Date('2024-01-11'),
    improvement: 20,
  },
];

// AI çalışma planı oluşturma servisi
export const studyPlanService = {
  // Haftalık çalışma planı oluştur
  async generateWeeklyPlan(request: StudyPlanRequest): Promise<ApiResponse<WeeklyStudyPlan>> {
    try {
      console.log('Generating AI study plan:', request);
      
      // Mock AI processing time
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const plan = await this.createAIStudyPlan(request);
      
      return {
        success: true,
        data: plan,
        message: 'AI çalışma planı başarıyla oluşturuldu',
      };
    } catch (error) {
      console.error('Study plan generation error:', error);
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Çalışma planı oluşturulamadı',
      };
    }
  },

  // AI ile çalışma planı oluştur
  async createAIStudyPlan(request: StudyPlanRequest): Promise<WeeklyStudyPlan> {
    const { onboardingData, performanceData, examType } = request;
    
    // Zayıf konuları belirle (doğruluk oranı %60'ın altında)
    const weakTopics = performanceData
      .filter(p => p.accuracy < 60)
      .map(p => ({ subject: p.subject, topic: p.topic, accuracy: p.accuracy }))
      .sort((a, b) => a.accuracy - b.accuracy);

    // Güçlü konuları belirle (doğruluk oranı %80'in üstünde)
    const strongTopics = performanceData
      .filter(p => p.accuracy >= 80)
      .map(p => ({ subject: p.subject, topic: p.topic, accuracy: p.accuracy }));

    // AI servisi ile plan oluştur
    const aiRequest: AIStudyPlanRequest = {
      examType,
      weakSubjects: onboardingData.weakSubjects,
      strongSubjects: onboardingData.strongSubjects,
      weakTopics,
      strongTopics,
      preferences: request.preferences || {
        maxDailyHours: 4,
        preferredStudyTimes: ['09:00', '14:00', '19:00'],
        breakFrequency: 25,
      },
    };

    const aiResponse = await aiService.generateStudyPlan(aiRequest);
    
    if (aiResponse.success && aiResponse.data) {
      // AI yanıtını WeeklyStudyPlan formatına çevir
      const dailyPlans: DailyPlan[] = aiResponse.data.weeklyPlan.dailyPlans.map((dayPlan, index) => {
        const subjects: StudySubject[] = dayPlan.subjects.map(subject => ({
          subject: subject.subject,
          topic: subject.topic,
          duration: subject.duration,
          priority: subject.priority,
          difficulty: subject.difficulty,
          completed: false,
        }));

        const totalDuration = subjects.reduce((total, subject) => total + subject.duration, 0);

        return {
          id: dayPlan.day.toLowerCase(),
          day: dayPlan.day,
          date: this.getDateForDay(index),
          subjects,
          totalDuration,
          completedDuration: 0,
          focus: this.getDailyFocus(dayPlan.day, weakTopics, strongTopics),
        };
      });

      const totalHours = dailyPlans.reduce((total, day) => total + (day.totalDuration / 60), 0);

      return {
        id: `plan_${Date.now()}`,
        weekStart: this.getWeekStart(),
        weekEnd: this.getWeekEnd(),
        studentId: request.studentId,
        examType,
        focusAreas: aiResponse.data.weeklyPlan.focusAreas,
        weakSubjects: [...new Set(weakTopics.map(t => t.subject))],
        strongSubjects: [...new Set(strongTopics.map(t => t.subject))],
        dailyPlans,
        totalHours: Math.round(totalHours * 10) / 10,
        completedHours: 0,
        progress: 0,
        aiGenerated: true,
        createdAt: new Date(),
        updatedAt: new Date(),
      };
    } else {
      // AI başarısız olursa fallback plan oluştur
      return this.createFallbackPlan(request, weakTopics, strongTopics);
    }
  },

  // Fallback plan (AI başarısız olursa)
  createFallbackPlan(
    request: StudyPlanRequest,
    weakTopics: any[],
    strongTopics: any[]
  ): WeeklyStudyPlan {
    const { onboardingData, examType } = request;
    
    const focusAreas = this.determineFocusAreas(weakTopics, onboardingData);
    const dailyPlans = this.createDailyPlans(weakTopics, strongTopics, onboardingData, examType);
    const totalHours = dailyPlans.reduce((total, day) => total + (day.totalDuration / 60), 0);

    return {
      id: `plan_${Date.now()}`,
      weekStart: this.getWeekStart(),
      weekEnd: this.getWeekEnd(),
      studentId: request.studentId,
      examType,
      focusAreas,
      weakSubjects: [...new Set(weakTopics.map(t => t.subject))],
      strongSubjects: [...new Set(strongTopics.map(t => t.subject))],
      dailyPlans,
      totalHours: Math.round(totalHours * 10) / 10,
      completedHours: 0,
      progress: 0,
      aiGenerated: false,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
  },

  // Odak alanlarını belirle
  determineFocusAreas(weakTopics: any[], onboardingData: OnboardingData): string[] {
    const focusAreas: string[] = [];
    
    // En zayıf 3 konuyu odak alanı yap
    weakTopics.slice(0, 3).forEach(topic => {
      focusAreas.push(`${topic.subject} - ${topic.topic}`);
    });

    // Onboarding'deki zayıf derslerden de ekle
    onboardingData.weakSubjects.forEach((subject: string) => {
      if (!focusAreas.some(area => area.includes(subject))) {
        focusAreas.push(`${subject} - Genel Tekrar`);
      }
    });

    return focusAreas;
  },

  // Günlük planları oluştur (Basic'ten Zora doğru)
  createDailyPlans(
    weakTopics: any[],
    strongTopics: any[],
    onboardingData: OnboardingData,
    examType: string
  ): DailyPlan[] {
    const days = ['Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi', 'Pazar'];
    const dailyPlans: DailyPlan[] = [];

    // Basic'ten zora doğru konu sıralaması
    const basicTopics = this.getBasicTopics(weakTopics, strongTopics);
    const mediumTopics = this.getMediumTopics(weakTopics, strongTopics);
    const advancedTopics = this.getAdvancedTopics(weakTopics, strongTopics);

    days.forEach((day, index) => {
      const date = this.getDateForDay(index);
      const subjects: StudySubject[] = [];

      // Pazartesi - Basic konular (Temel seviye)
      if (day === 'Pazartesi') {
        subjects.push(
          ...this.createSubjectsFromTopics(basicTopics.slice(0, 2), 'high', 'easy'),
          ...this.createSubjectsFromTopics(strongTopics.slice(0, 1), 'medium', 'easy')
        );
      }
      // Salı - Basic + Medium konular
      else if (day === 'Salı') {
        subjects.push(
          ...this.createSubjectsFromTopics(basicTopics.slice(2, 4), 'high', 'easy'),
          ...this.createSubjectsFromTopics(mediumTopics.slice(0, 1), 'medium', 'medium')
        );
      }
      // Çarşamba - Medium konular (Orta seviye)
      else if (day === 'Çarşamba') {
        subjects.push(
          ...this.createSubjectsFromTopics(mediumTopics.slice(1, 3), 'high', 'medium'),
          ...this.createSubjectsFromTopics(strongTopics.slice(1, 2), 'low', 'easy')
        );
      }
      // Perşembe - Medium + Advanced konular
      else if (day === 'Perşembe') {
        subjects.push(
          ...this.createSubjectsFromTopics(mediumTopics.slice(3, 5), 'high', 'medium'),
          ...this.createSubjectsFromTopics(advancedTopics.slice(0, 1), 'medium', 'hard')
        );
      }
      // Cuma - Advanced konular (İleri seviye)
      else if (day === 'Cuma') {
        subjects.push(
          ...this.createSubjectsFromTopics(advancedTopics.slice(1, 3), 'high', 'hard'),
          ...this.createSubjectsFromTopics(strongTopics.slice(2, 3), 'low', 'medium')
        );
      }
      // Cumartesi - Deneme sınavı + tekrar
      else if (day === 'Cumartesi') {
        subjects.push({
          subject: 'Deneme Sınavı',
          topic: `${examType} Denemesi`,
          duration: 120,
          priority: 'high',
          difficulty: 'medium',
          completed: false,
        });
        subjects.push({
          subject: 'Tekrar',
          topic: 'Haftalık Tekrar',
          duration: 60,
          priority: 'medium',
          difficulty: 'easy',
          completed: false,
        });
      }
      // Pazar - Haftalık tekrar + eksik konular
      else if (day === 'Pazar') {
        subjects.push({
          subject: 'Tekrar',
          topic: 'Haftalık Tekrar',
          duration: 90,
          priority: 'high',
          difficulty: 'easy',
          completed: false,
        });
        subjects.push({
          subject: 'Eksik Konular',
          topic: 'Tamamlama',
          duration: 60,
          priority: 'medium',
          difficulty: 'medium',
          completed: false,
        });
      }

      const totalDuration = subjects.reduce((total, subject) => total + subject.duration, 0);

      dailyPlans.push({
        id: day.toLowerCase(),
        day,
        date,
        subjects,
        totalDuration,
        completedDuration: 0,
        focus: this.getDailyFocus(day, weakTopics, strongTopics),
      });
    });

    return dailyPlans;
  },

  // Basic konuları belirle (Temel seviye)
  getBasicTopics(weakTopics: any[], strongTopics: any[]): any[] {
    const basicTopics = [
      { subject: 'Matematik', topic: 'Temel İşlemler', difficulty: 'easy' },
      { subject: 'Türkçe', topic: 'Dil Bilgisi', difficulty: 'easy' },
      { subject: 'Fizik', topic: 'Temel Kavramlar', difficulty: 'easy' },
      { subject: 'Kimya', topic: 'Temel Kimya', difficulty: 'easy' },
    ];

    // Zayıf konulardan basic olanları ekle
    const weakBasic = weakTopics.filter(topic => 
      basicTopics.some(basic => basic.subject === topic.subject)
    );

    return [...weakBasic, ...basicTopics.slice(0, 4 - weakBasic.length)];
  },

  // Medium konuları belirle (Orta seviye)
  getMediumTopics(weakTopics: any[], strongTopics: any[]): any[] {
    const mediumTopics = [
      { subject: 'Matematik', topic: 'Fonksiyonlar', difficulty: 'medium' },
      { subject: 'Türkçe', topic: 'Paragraf', difficulty: 'medium' },
      { subject: 'Fizik', topic: 'Elektrik', difficulty: 'medium' },
      { subject: 'Kimya', topic: 'Organik Kimya', difficulty: 'medium' },
    ];

    // Zayıf konulardan medium olanları ekle
    const weakMedium = weakTopics.filter(topic => 
      mediumTopics.some(medium => medium.subject === topic.subject)
    );

    return [...weakMedium, ...mediumTopics.slice(0, 4 - weakMedium.length)];
  },

  // Advanced konuları belirle (İleri seviye)
  getAdvancedTopics(weakTopics: any[], strongTopics: any[]): any[] {
    const advancedTopics = [
      { subject: 'Matematik', topic: 'Türev', difficulty: 'hard' },
      { subject: 'Türkçe', topic: 'Edebiyat', difficulty: 'hard' },
      { subject: 'Fizik', topic: 'Optik', difficulty: 'hard' },
      { subject: 'Kimya', topic: 'Asit-Baz', difficulty: 'hard' },
    ];

    // Zayıf konulardan advanced olanları ekle
    const weakAdvanced = weakTopics.filter(topic => 
      advancedTopics.some(advanced => advanced.subject === topic.subject)
    );

    return [...weakAdvanced, ...advancedTopics.slice(0, 4 - weakAdvanced.length)];
  },

  // Konulardan ders oluştur
  createSubjectsFromTopics(topics: any[], priority: 'high' | 'medium' | 'low', difficulty: 'easy' | 'medium' | 'hard'): StudySubject[] {
    return topics.map(topic => ({
      subject: topic.subject,
      topic: topic.topic,
      duration: priority === 'high' ? 90 : priority === 'medium' ? 60 : 45,
      priority,
      difficulty,
      completed: false,
    }));
  },

  // Zayıf konular için ders oluştur
  createSubjectsForWeakTopics(topics: any[], priority: 'high' | 'medium' | 'low'): StudySubject[] {
    return topics.map(topic => ({
      subject: topic.subject,
      topic: topic.topic,
      duration: priority === 'high' ? 90 : priority === 'medium' ? 60 : 45,
      priority,
      difficulty: topic.accuracy < 40 ? 'hard' : topic.accuracy < 60 ? 'medium' : 'easy',
      completed: false,
    }));
  },

  // Güçlü konular için ders oluştur
  createSubjectsForStrongTopics(topics: any[], priority: 'high' | 'medium' | 'low'): StudySubject[] {
    return topics.map(topic => ({
      subject: topic.subject,
      topic: topic.topic,
      duration: priority === 'high' ? 75 : priority === 'medium' ? 45 : 30,
      priority,
      difficulty: 'easy',
      completed: false,
    }));
  },

  // Yeni konular için ders oluştur
  createSubjectsForNewTopics(onboardingData: OnboardingData, count: number): StudySubject[] {
    const subjects: StudySubject[] = [];
    const allSubjects = [...onboardingData.strongSubjects, ...onboardingData.weakSubjects];
    
    // Mock yeni konular
    const newTopics = [
      { subject: 'Matematik', topic: 'Türev' },
      { subject: 'Fizik', topic: 'Optik' },
      { subject: 'Türkçe', topic: 'Paragraf' },
      { subject: 'Kimya', topic: 'Asit-Baz' },
    ];

    newTopics.slice(0, count).forEach(topic => {
      subjects.push({
        subject: topic.subject,
        topic: topic.topic,
        duration: 60,
        priority: 'medium',
        difficulty: 'medium',
        completed: false,
      });
    });

    return subjects;
  },

  // Günlük odak noktası belirle
  getDailyFocus(day: string, weakTopics: any[], strongTopics: any[]): string {
    const focusMap: { [key: string]: string } = {
      'Pazartesi': `Zayıf konulara odaklan: ${weakTopics[0]?.subject} - ${weakTopics[0]?.topic}`,
      'Salı': `Zayıf konuları pekiştir: ${weakTopics[1]?.subject} - ${weakTopics[1]?.topic}`,
      'Çarşamba': `Güçlü konuları geliştir: ${strongTopics[0]?.subject} - ${strongTopics[0]?.topic}`,
      'Perşembe': `Zayıf konuları tekrar et: ${weakTopics[0]?.subject} - ${weakTopics[0]?.topic}`,
      'Cuma': `Yeni konuları öğren: Matematik - Türev`,
      'Cumartesi': `Deneme sınavı ile test et`,
      'Pazar': `Haftalık tekrar ve eksikleri tamamla`,
    };

    return focusMap[day] || 'Günlük hedeflere odaklan';
  },

  // Hafta başlangıcını hesapla
  getWeekStart(): string {
    const today = new Date();
    const dayOfWeek = today.getDay();
    const monday = new Date(today);
    monday.setDate(today.getDate() - dayOfWeek + 1);
    return monday.toISOString().split('T')[0];
  },

  // Hafta sonunu hesapla
  getWeekEnd(): string {
    const today = new Date();
    const dayOfWeek = today.getDay();
    const sunday = new Date(today);
    sunday.setDate(today.getDate() - dayOfWeek + 7);
    return sunday.toISOString().split('T')[0];
  },

  // Gün için tarih hesapla
  getDateForDay(dayIndex: number): string {
    const today = new Date();
    const dayOfWeek = today.getDay();
    const targetDate = new Date(today);
    targetDate.setDate(today.getDate() - dayOfWeek + 1 + dayIndex);
    
    const day = targetDate.getDate();
    const month = targetDate.toLocaleDateString('tr-TR', { month: 'short' });
    return `${day} ${month}`;
  },

  // Performans verilerini analiz et
  async analyzePerformance(studentId: string): Promise<ApiResponse<PerformanceData[]>> {
    try {
      // Mock API çağrısı
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      return {
        success: true,
        data: mockPerformanceData,
        message: 'Performans verileri başarıyla alındı',
      };
    } catch (error) {
      console.error('Performance analysis error:', error);
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Performans analizi yapılamadı',
      };
    }
  },

  // Çalışma planını güncelle
  async updateStudyPlan(planId: string, updates: Partial<WeeklyStudyPlan>): Promise<ApiResponse<WeeklyStudyPlan>> {
    try {
      // Mock API çağrısı
      await new Promise(resolve => setTimeout(resolve, 500));
      
      return {
        success: true,
        data: updates as WeeklyStudyPlan,
        message: 'Çalışma planı güncellendi',
      };
    } catch (error) {
      console.error('Study plan update error:', error);
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Plan güncellenemedi',
      };
    }
  },
};

export default studyPlanService;
