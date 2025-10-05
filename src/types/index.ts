// CoachTale - Temel TypeScript Tipleri

// Kullanıcı Tipleri
export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  avatarSource: 'google' | 'default' | 'custom'; // Profil resmi kaynağı
  googleId?: string; // Google hesap ID'si
  examType: ExamType;
  subscriptionPlan: SubscriptionPlan;
  parentEmail?: string; // Veli e-posta adresi
  isParentAccount: boolean;
  studyStreak: number; // Günlük çalışma serisi
  totalStudyTime: number; // Toplam çalışma süresi (dakika)
  totalQuestionsSolved: number; // Toplam çözülen soru sayısı
  averageAccuracy: number; // Ortalama doğruluk oranı
  level: number; // Kullanıcı seviyesi
  xp: number; // Deneyim puanı
  parents?: Parent[]; // Veli bilgileri
  students?: Student[]; // Veli hesabı için öğrenci bilgileri
  onboardingData?: OnboardingData; // Onboarding verileri
  createdAt: Date;
  updatedAt: Date;
}

// Veli Sistemi
export interface Parent {
  id: string;
  studentId: string;
  email: string;
  name: string;
  phone?: string;
  relationship: 'mother' | 'father' | 'guardian';
  isPrimary: boolean; // Ana veli mi?
  canViewProgress: boolean;
  canReceiveNotifications: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface Student {
  id: string;
  name: string;
  email: string;
  examType: ExamType;
  avatar?: string;
  level: number;
  xp: number;
  studyStreak: number;
  totalStudyTime: number;
  totalQuestionsSolved: number;
  averageAccuracy: number;
  lastActivity: Date;
  parents: Parent[];
}

// Sınav Tipleri
export type ExamType = 'TYT' | 'AYT' | 'YDS' | 'LGS';

// Onboarding Veri Tipleri
export interface OnboardingData {
  id: string;
  userId: string;
  examType: 'TYT' | 'AYT' | 'LGS' | 'YDS';
  strongSubjects: string[];
  weakSubjects: string[];
  strongSubjectTopics: { [subjectId: string]: string[] };
  weakSubjectTopics: { [subjectId: string]: string[] };
  personalityAnswers: {
    socialLevel: 'introvert' | 'extrovert' | 'ambivert';
    communicationStyle: 'humorous' | 'direct' | 'supportive' | 'motivational';
    focusLevel: 'high' | 'medium' | 'low';
    stressManagement: 'good' | 'average' | 'needs_help';
    learningStyle: 'visual' | 'auditory' | 'kinesthetic' | 'mixed';
  };
  parentEmail?: string;
  parentName?: string;
  isCompleted: boolean;
  completedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

// Abonelik Planları
export interface SubscriptionPlan {
  id: 'free' | 'standard' | 'premium';
  name: string;
  price: number;
  currency: 'USD';
  features: {
    // Chat özellikleri
    weeklyChatLimit: number | 'unlimited'; // Haftalık sohbet hakkı
    chatTokenLimit: number | 'unlimited'; // Token sınırı (AI model için)
    
    // Çalışma programı özellikleri
    weeklyStudyPlanLimit: number; // Haftalık çalışma programı hakkı
    studyPlanRevisions: number | 'unlimited'; // Program revize hakkı
    
    // Test ve deneme özellikleri
    testUploadLimit: number | 'unlimited'; // Test yükleme sınırı
    denemeUploadLimit: number | 'unlimited'; // Deneme yükleme sınırı
    
    // Kamera ile soru çözme
    weeklyCameraQuestionLimit: number | 'unlimited'; // Haftalık kamera soru hakkı
    
    // AI model özellikleri
    useAdvancedModel: boolean; // Gelişmiş AI modeli kullanımı
    fallbackToBasicModel: boolean; // Temel modele geçiş (premium için)
  };
  description: string;
  popular?: boolean; // Popüler plan mı?
}

// Kullanıcı Abonelik Bilgileri
export interface UserSubscription {
  id: string;
  userId: string;
  planId: 'free' | 'standard' | 'premium';
  status: 'active' | 'cancelled' | 'expired' | 'past_due';
  billingCycle: 'monthly' | 'yearly';
  startDate: Date;
  endDate: Date;
  nextBillingDate?: Date;
  stripeSubscriptionId?: string;
  stripeCustomerId?: string;
  isTrial: boolean;
  trialEndsAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

// Stripe Ödeme Bilgileri
export interface StripePaymentIntent {
  id: string;
  amount: number;
  currency: string;
  status: 'requires_payment_method' | 'requires_confirmation' | 'requires_action' | 'processing' | 'succeeded' | 'cancelled';
  clientSecret: string;
}

// Plan Fiyatlandırması
export interface PlanPricing {
  monthly: number;
  yearly: number;
  yearlyDiscount: number; // Yıllık indirim yüzdesi
  currency: string;
}

// Kullanım Takibi
export interface UsageTracking {
  id: string;
  userId: string;
  weekStart: Date; // Haftanın başlangıç tarihi
  weekEnd: Date; // Haftanın bitiş tarihi
  
  // Chat kullanımı
  chatMessagesUsed: number;
  chatTokensUsed: number;
  
  // Çalışma programı kullanımı
  studyPlansGenerated: number;
  studyPlanRevisionsUsed: number;
  
  // Test/Deneme kullanımı
  testsUploaded: number;
  denemesUploaded: number;
  
  // Kamera kullanımı
  cameraQuestionsUsed: number;
  
  // AI model kullanımı
  advancedModelCalls: number;
  basicModelCalls: number;
  
  createdAt: Date;
  updatedAt: Date;
}

// Haftalık kullanım limitleri kontrolü
export interface UsageLimits {
  chatLimit: number | 'unlimited';
  studyPlanLimit: number;
  studyPlanRevisions: number | 'unlimited';
  testUploadLimit: number | 'unlimited';
  denemeUploadLimit: number | 'unlimited';
  cameraQuestionLimit: number | 'unlimited';
  chatTokenLimit: number | 'unlimited';
}

// Kullanım durumu
export interface UsageStatus {
  isWithinLimits: boolean;
  exceededLimits: {
    chat?: boolean;
    studyPlan?: boolean;
    studyPlanRevisions?: boolean;
    testUpload?: boolean;
    denemeUpload?: boolean;
    cameraQuestion?: boolean;
    chatToken?: boolean;
  };
  remainingUsage: {
    chat: number | 'unlimited';
    studyPlan: number;
    studyPlanRevisions: number | 'unlimited';
    testUpload: number | 'unlimited';
    denemeUpload: number | 'unlimited';
    cameraQuestion: number | 'unlimited';
    chatToken: number | 'unlimited';
  };
}

// Ders Konuları
export interface Subject {
  id: string;
  name: string;
  examType: ExamType;
  topics: Topic[];
}

export interface Topic {
  id: string;
  name: string;
  subjectId: string;
  difficulty: 'easy' | 'medium' | 'hard';
  progress: number; // 0-100
}

// Soru Tipleri
export interface Question {
  id: string;
  content: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  subject: string;
  topic: string;
  difficulty: 'easy' | 'medium' | 'hard';
  examType: ExamType;
  createdAt: Date;
}

// Çalışma Planı
export interface StudyPlan {
  id: string;
  userId: string;
  week: number;
  subjects: StudyPlanSubject[];
  createdAt: Date;
  updatedAt: Date;
}

export interface StudyPlanSubject {
  subjectId: string;
  subjectName: string;
  hours: number;
  topics: string[];
  priority: 'high' | 'medium' | 'low';
}

// AI Chat
export interface ChatMessage {
  id: string;
  userId: string;
  content: string;
  isUser: boolean;
  timestamp: Date;
  messageType: 'text' | 'image' | 'question';
}

// OCR Sonuçları
export interface OCRResult {
  id: string;
  userId: string;
  imageUrl: string;
  extractedText: string;
  questions: Question[];
  confidence: number;
  createdAt: Date;
}

// API Yanıtları
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

// Navigasyon Tipleri
export type RootStackParamList = {
  Home: undefined;
  Profile: { userId: string };
  Chat: undefined;
  Analysis: undefined;
  Settings: undefined;
};

export type AuthStackParamList = {
  Login: undefined;
  Register: undefined;
  ForgotPassword: undefined;
};

// İstatistik ve Analiz Tipleri
export interface UserStats {
  id: string;
  userId: string;
  date: Date;
  questionsSolved: number;
  studyTime: number; // dakika
  accuracy: number; // 0-100
  subjects: SubjectStats[];
  weeklyGoal: WeeklyGoal;
  createdAt: Date;
  updatedAt: Date;
}

export interface SubjectStats {
  subjectId: string;
  subjectName: string;
  questionsSolved: number;
  accuracy: number;
  studyTime: number;
  progress: number; // 0-100
}

export interface WeeklyGoal {
  questions: number;
  studyTime: number; // dakika
  accuracy: number; // 0-100
  completed: boolean;
}

// Liderlik Tablosu
export interface LeaderboardEntry {
  id: string;
  userId: string;
  name: string;
  avatar: string;
  score: number;
  rank: number;
  isCurrentUser: boolean;
  weeklyProgress: number;
  level: number;
  examType: ExamType;
  updatedAt: Date;
}

// Başarı Rozetleri
export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  category: 'study' | 'streak' | 'accuracy' | 'speed' | 'social';
  requirement: number;
  reward: number; // XP puanı
  isUnlocked: boolean;
  unlockedAt?: Date;
}

// Badge Sistemi
export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  category: 'study' | 'streak' | 'accuracy' | 'speed' | 'social' | 'special';
  points: number; // Badge puanı (liderlik için)
  requirement: number; // Kazanma koşulu
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  isUnlocked: boolean;
  unlockedAt?: Date;
  userId: string;
}

// Badge Kategorileri ve Puanları
export interface BadgeCategory {
  id: string;
  name: string;
  description: string;
  color: string;
  multiplier: number; // Puan çarpanı
}

// Kullanıcı Badge Geçmişi
export interface UserBadge {
  id: string;
  userId: string;
  badgeId: string;
  earnedAt: Date;
  points: number;
  isActive: boolean; // Aktif badge mi?
}

// Liderlik Puanlama Sistemi
export interface LeaderboardScore {
  userId: string;
  totalPoints: number;
  badgeCount: number;
  activeBadges: Badge[];
  rank: number;
  level: number;
  examType: ExamType;
  lastActivity: Date;
}

// Pomodoro Timer
export interface PomodoroSession {
  id: string;
  userId: string;
  type: 'work' | 'break';
  duration: number; // dakika
  completed: boolean;
  startedAt: Date;
  completedAt?: Date;
}

export interface PomodoroSettings {
  userId: string;
  workDuration: number; // dakika
  breakDuration: number; // dakika
  longBreakDuration: number; // dakika
  sessionsUntilLongBreak: number;
  autoStartBreaks: boolean;
  autoStartPomodoros: boolean;
  soundEnabled: boolean;
  updatedAt: Date;
}

// Test ve Sınav Tipleri
export interface Test {
  id: string;
  title: string;
  description: string;
  subject: string;
  examType: ExamType;
  questionCount: number;
  duration: number; // dakika
  difficulty: 'easy' | 'medium' | 'hard';
  isCompleted: boolean;
  lastAttempt?: Date;
  averageScore?: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface TestAttempt {
  id: string;
  testId: string;
  userId: string;
  answers: number[];
  score: number;
  accuracy: number;
  timeSpent: number; // dakika
  completedAt: Date;
  createdAt: Date;
}

// Chat ve AI Tipleri
export interface ChatSession {
  id: string;
  userId: string;
  title: string;
  messages: ChatMessage[];
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface AIResponse {
  id: string;
  messageId: string;
  content: string;
  responseType: 'text' | 'question' | 'motivation' | 'study_plan';
  confidence: number;
  processingTime: number; // milisaniye
  createdAt: Date;
}

// Dosya ve Medya Tipleri
export interface UploadedFile {
  id: string;
  userId: string;
  fileName: string;
  fileType: 'image' | 'pdf' | 'document';
  fileSize: number; // bytes
  fileUrl: string;
  thumbnailUrl?: string;
  processed: boolean;
  createdAt: Date;
}

// Bildirim Tipleri
export interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: 'study_reminder' | 'achievement' | 'goal_completed' | 'streak_warning' | 'general';
  isRead: boolean;
  actionUrl?: string;
  createdAt: Date;
  readAt?: Date;
}

// Sistem Ayarları
export interface AppSettings {
  userId: string;
  theme: ColorScheme;
  language: 'tr' | 'en';
  notifications: {
    studyReminders: boolean;
    achievements: boolean;
    dailyGoals: boolean;
    weeklyReports: boolean;
  };
  privacy: {
    showInLeaderboard: boolean;
    shareProgress: boolean;
    allowDataCollection: boolean;
  };
  study: {
    dailyGoalQuestions: number;
    dailyGoalTime: number; // dakika
    preferredStudyTime: 'morning' | 'afternoon' | 'evening' | 'night';
    breakReminders: boolean;
  };
  updatedAt: Date;
}

// API Request/Response Tipleri
export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  user: User;
  token: string;
  refreshToken: string;
  expiresIn: number;
}

export interface RegisterRequest {
  email: string;
  password: string;
  name: string;
  examType: ExamType;
  parentEmail?: string;
}

export interface PasswordResetRequest {
  email: string;
}

export interface PasswordResetConfirmRequest {
  token: string;
  newPassword: string;
}

// Database Schema Tipleri (Supabase)
export interface Database {
  public: {
    Tables: {
      users: {
        Row: User;
        Insert: Omit<User, 'id' | 'createdAt' | 'updatedAt'>;
        Update: Partial<Omit<User, 'id' | 'createdAt' | 'updatedAt'>>;
      };
      user_stats: {
        Row: UserStats;
        Insert: Omit<UserStats, 'id' | 'createdAt' | 'updatedAt'>;
        Update: Partial<Omit<UserStats, 'id' | 'createdAt' | 'updatedAt'>>;
      };
      leaderboard: {
        Row: LeaderboardEntry;
        Insert: Omit<LeaderboardEntry, 'id' | 'updatedAt'>;
        Update: Partial<Omit<LeaderboardEntry, 'id' | 'updatedAt'>>;
      };
      achievements: {
        Row: Achievement;
        Insert: Omit<Achievement, 'id'>;
        Update: Partial<Omit<Achievement, 'id'>>;
      };
      badges: {
        Row: Badge;
        Insert: Omit<Badge, 'id'>;
        Update: Partial<Omit<Badge, 'id'>>;
      };
      badge_categories: {
        Row: BadgeCategory;
        Insert: Omit<BadgeCategory, 'id'>;
        Update: Partial<Omit<BadgeCategory, 'id'>>;
      };
      user_badges: {
        Row: UserBadge;
        Insert: Omit<UserBadge, 'id'>;
        Update: Partial<Omit<UserBadge, 'id'>>;
      };
      pomodoro_sessions: {
        Row: PomodoroSession;
        Insert: Omit<PomodoroSession, 'id'>;
        Update: Partial<Omit<PomodoroSession, 'id'>>;
      };
      tests: {
        Row: Test;
        Insert: Omit<Test, 'id' | 'createdAt' | 'updatedAt'>;
        Update: Partial<Omit<Test, 'id' | 'createdAt' | 'updatedAt'>>;
      };
      test_attempts: {
        Row: TestAttempt;
        Insert: Omit<TestAttempt, 'id' | 'createdAt'>;
        Update: Partial<Omit<TestAttempt, 'id' | 'createdAt'>>;
      };
      chat_sessions: {
        Row: ChatSession;
        Insert: Omit<ChatSession, 'id' | 'createdAt' | 'updatedAt'>;
        Update: Partial<Omit<ChatSession, 'id' | 'createdAt' | 'updatedAt'>>;
      };
      notifications: {
        Row: Notification;
        Insert: Omit<Notification, 'id' | 'createdAt'>;
        Update: Partial<Omit<Notification, 'id' | 'createdAt'>>;
      };
      onboarding_data: {
        Row: OnboardingData;
        Insert: Omit<OnboardingData, 'id' | 'createdAt' | 'updatedAt'>;
        Update: Partial<Omit<OnboardingData, 'id' | 'createdAt' | 'updatedAt'>>;
      };
    };
  };
}

// Tema Tipleri
export type ColorScheme = 'light' | 'dark' | 'system';

export interface Theme {
  colors: {
    primary: string;
    secondary: string;
    background: string;
    surface: string;
    text: string;
    textSecondary: string;
    textMuted: string;
    border: string;
    error: string;
    success: string;
    warning: string;
    cardBackground: string;
    inputBackground: string;
    gradientStart: string;
    gradientEnd: string;
    accent: string;
    icon: string;
    iconActive: string;
    iconInactive: string;
    shadow: string;
  };
  spacing: {
    xs: number;
    sm: number;
    md: number;
    lg: number;
    xl: number;
  };
  typography: {
    h1: object;
    h2: object;
    h3: object;
    body: object;
    caption: object;
  };
}

// Test/Deneme Sistemi
export interface TestType {
  id: 'test' | 'deneme';
  name: string;
  description: string;
}

export interface Subject {
  id: string;
  name: string;
  examType: ExamType;
  color: string;
}

export interface Topic {
  id: string;
  name: string;
  subjectId: string;
  examType: ExamType;
}

export interface TestSession {
  id: string;
  userId: string;
  type: 'test' | 'deneme';
  title: string;
  examType: ExamType;
  subjectId?: string; // Test için
  topicId?: string; // Test için
  totalQuestions: number;
  correctAnswers: number;
  wrongAnswers: number;
  blankAnswers: number;
  score: number;
  percentage: number;
  duration: number; // dakika
  completedAt: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface DenemeSession {
  id: string;
  userId: string;
  examType: ExamType;
  title: string;
  subjects: DenemeSubjectResult[];
  totalQuestions: number;
  totalCorrect: number;
  totalWrong: number;
  totalBlank: number;
  totalScore: number;
  totalPercentage: number;
  duration: number; // dakika
  completedAt: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface DenemeSubjectResult {
  subjectId: string;
  subjectName: string;
  questionCount: number;
  correctCount: number;
  wrongCount: number;
  blankCount: number;
  score: number;
  percentage: number;
}

export interface TestFormData {
  type: 'test' | 'deneme';
  title: string;
  examType: ExamType;
  subjectId?: string;
  topicId?: string;
  totalQuestions: number;
  correctAnswers: number;
  wrongAnswers: number;
  blankAnswers: number;
  duration: number;
}

export interface DenemeFormData {
  examType: ExamType;
  title: string;
  subjects: DenemeSubjectFormData[];
  duration: number;
}

export interface DenemeSubjectFormData {
  subjectId: string;
  questionCount: number;
  correctCount: number;
  wrongCount: number;
  blankCount: number;
}
