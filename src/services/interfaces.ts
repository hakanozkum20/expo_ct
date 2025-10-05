// CoachTale - Service Layer Interface'leri

import {
    Achievement,
    ApiResponse,
    AppSettings,
    Badge,
    BadgeCategory,
    ChatMessage,
    ChatSession,
    DenemeFormData,
    DenemeSession,
    LeaderboardEntry,
    LeaderboardScore,
    LoginRequest,
    LoginResponse,
    Notification,
    OCRResult,
    PomodoroSession,
    PomodoroSettings,
    Question,
    RegisterRequest,
    StudyPlan,
    Subject,
    Test,
    TestAttempt,
    TestFormData,
    TestSession,
    Topic,
    UploadedFile,
    User,
    UserBadge,
    UserStats
} from '../types';

// Authentication Service
export interface IAuthService {
  login(credentials: LoginRequest): Promise<ApiResponse<LoginResponse>>;
  register(userData: RegisterRequest): Promise<ApiResponse<LoginResponse>>;
  logout(): Promise<ApiResponse<void>>;
  refreshToken(): Promise<ApiResponse<{ token: string }>>;
  resetPassword(email: string): Promise<ApiResponse<void>>;
  confirmPasswordReset(token: string, newPassword: string): Promise<ApiResponse<void>>;
  getCurrentUser(): Promise<ApiResponse<User>>;
  updateUser(userId: string, updates: Partial<User>): Promise<ApiResponse<User>>;
}

// User Service
export interface IUserService {
  getUserProfile(userId: string): Promise<ApiResponse<User>>;
  updateUserProfile(userId: string, updates: Partial<User>): Promise<ApiResponse<User>>;
  getUserStats(userId: string, dateRange?: { start: Date; end: Date }): Promise<ApiResponse<UserStats[]>>;
  updateUserStats(userId: string, stats: Partial<UserStats>): Promise<ApiResponse<UserStats>>;
  getUserSettings(userId: string): Promise<ApiResponse<AppSettings>>;
  updateUserSettings(userId: string, settings: Partial<AppSettings>): Promise<ApiResponse<AppSettings>>;
}

// Study Service
export interface IStudyService {
  getStudyPlan(userId: string, week?: number): Promise<ApiResponse<StudyPlan>>;
  updateStudyPlan(userId: string, plan: Partial<StudyPlan>): Promise<ApiResponse<StudyPlan>>;
  getSubjects(examType: string): Promise<ApiResponse<Subject[]>>;
  getTopics(subjectId: string): Promise<ApiResponse<Topic[]>>;
  updateTopicProgress(userId: string, topicId: string, progress: number): Promise<ApiResponse<void>>;
  getWeeklyGoals(userId: string): Promise<ApiResponse<{ questions: number; studyTime: number; accuracy: number }>>;
  updateWeeklyGoals(userId: string, goals: { questions?: number; studyTime?: number; accuracy?: number }): Promise<ApiResponse<void>>;
}

// Question Service
export interface IQuestionService {
  getQuestions(filters: {
    subject?: string;
    topic?: string;
    difficulty?: string;
    examType?: string;
    limit?: number;
    offset?: number;
  }): Promise<ApiResponse<Question[]>>;
  getQuestionById(questionId: string): Promise<ApiResponse<Question>>;
  submitAnswer(questionId: string, answer: number, userId: string): Promise<ApiResponse<{ correct: boolean; explanation: string }>>;
  getQuestionHistory(userId: string, limit?: number): Promise<ApiResponse<{ questionId: string; answer: number; correct: boolean; timestamp: Date }[]>>;
}

// Test Service
export interface ITestService {
  getTests(filters: {
    subject?: string;
    examType?: string;
    difficulty?: string;
    isCompleted?: boolean;
  }): Promise<ApiResponse<Test[]>>;
  getTestById(testId: string): Promise<ApiResponse<Test>>;
  startTest(testId: string, userId: string): Promise<ApiResponse<{ attemptId: string; questions: Question[] }>>;
  submitTestAttempt(attemptId: string, answers: number[]): Promise<ApiResponse<TestAttempt>>;
  getTestHistory(userId: string, testId?: string): Promise<ApiResponse<TestAttempt[]>>;
  getTestStatistics(testId: string): Promise<ApiResponse<{ averageScore: number; totalAttempts: number; completionRate: number }>>;
}

// Leaderboard Service
export interface ILeaderboardService {
  getLeaderboard(examType?: string, limit?: number): Promise<ApiResponse<LeaderboardEntry[]>>;
  getUserRank(userId: string, examType?: string): Promise<ApiResponse<{ rank: number; totalUsers: number }>>;
  updateUserScore(userId: string, score: number): Promise<ApiResponse<void>>;
  getWeeklyLeaderboard(examType?: string): Promise<ApiResponse<LeaderboardEntry[]>>;
}

// Achievement Service
export interface IAchievementService {
  getUserAchievements(userId: string): Promise<ApiResponse<Achievement[]>>;
  checkAchievements(userId: string, action: string, value: number): Promise<ApiResponse<Achievement[]>>;
  unlockAchievement(userId: string, achievementId: string): Promise<ApiResponse<void>>;
  getAchievementCategories(): Promise<ApiResponse<{ category: string; count: number }[]>>;
}

// Badge Service
export interface IBadgeService {
  // Badge Yönetimi
  getAllBadges(): Promise<ApiResponse<Badge[]>>;
  getBadgeById(badgeId: string): Promise<ApiResponse<Badge>>;
  getBadgeCategories(): Promise<ApiResponse<BadgeCategory[]>>;

  // Kullanıcı Badge'leri
  getUserBadges(userId: string): Promise<ApiResponse<Badge[]>>;
  getUserBadgeHistory(userId: string): Promise<ApiResponse<UserBadge[]>>;
  earnBadge(userId: string, badgeId: string): Promise<ApiResponse<Badge>>;
  activateBadge(userId: string, badgeId: string): Promise<ApiResponse<Badge>>;
  deactivateBadge(userId: string, badgeId: string): Promise<ApiResponse<Badge>>;

  // Badge Puanlama
  calculateUserScore(userId: string): Promise<ApiResponse<LeaderboardScore>>;
  getBadgePoints(badgeId: string): Promise<ApiResponse<number>>;
  updateBadgePoints(badgeId: string, points: number): Promise<ApiResponse<Badge>>;

  // Liderlik
  getLeaderboardByBadges(examType?: string, limit?: number): Promise<ApiResponse<LeaderboardScore[]>>;
  getUserRank(userId: string, examType?: string): Promise<ApiResponse<number>>;
}

// Test/Deneme Service
export interface ITestService {
  // Test Yönetimi
  createTestSession(testData: TestFormData): Promise<ApiResponse<TestSession>>;
  getTestSessions(userId: string, examType?: string): Promise<ApiResponse<TestSession[]>>;
  getTestSessionById(sessionId: string): Promise<ApiResponse<TestSession>>;
  updateTestSession(sessionId: string, testData: Partial<TestFormData>): Promise<ApiResponse<TestSession>>;
  deleteTestSession(sessionId: string): Promise<ApiResponse<void>>;

  // Deneme Yönetimi
  createDenemeSession(denemeData: DenemeFormData): Promise<ApiResponse<DenemeSession>>;
  getDenemeSessions(userId: string, examType?: string): Promise<ApiResponse<DenemeSession[]>>;
  getDenemeSessionById(sessionId: string): Promise<ApiResponse<DenemeSession>>;
  updateDenemeSession(sessionId: string, denemeData: Partial<DenemeFormData>): Promise<ApiResponse<DenemeSession>>;
  deleteDenemeSession(sessionId: string): Promise<ApiResponse<void>>;

  // Ders ve Konu Yönetimi
  getSubjects(examType?: string): Promise<ApiResponse<Subject[]>>;
  getSubjectById(subjectId: string): Promise<ApiResponse<Subject>>;
  getTopics(subjectId: string): Promise<ApiResponse<Topic[]>>;
  getTopicById(topicId: string): Promise<ApiResponse<Topic>>;

  // İstatistikler
  getTestStatistics(userId: string, examType?: string): Promise<ApiResponse<{
    totalTests: number;
    totalDenemes: number;
    averageScore: number;
    bestScore: number;
    subjects: Array<{
      subjectId: string;
      subjectName: string;
      testCount: number;
      averageScore: number;
    }>;
  }>>;
}

// Pomodoro Service
export interface IPomodoroService {
  getPomodoroSettings(userId: string): Promise<ApiResponse<PomodoroSettings>>;
  updatePomodoroSettings(userId: string, settings: Partial<PomodoroSettings>): Promise<ApiResponse<PomodoroSettings>>;
  startPomodoroSession(userId: string, type: 'work' | 'break'): Promise<ApiResponse<PomodoroSession>>;
  completePomodoroSession(sessionId: string): Promise<ApiResponse<void>>;
  getPomodoroHistory(userId: string, dateRange?: { start: Date; end: Date }): Promise<ApiResponse<PomodoroSession[]>>;
  getPomodoroStatistics(userId: string): Promise<ApiResponse<{ totalSessions: number; totalWorkTime: number; totalBreakTime: number; averageSessionLength: number }>>;
}

// Chat Service
export interface IChatService {
  getChatSessions(userId: string): Promise<ApiResponse<ChatSession[]>>;
  createChatSession(userId: string, title?: string): Promise<ApiResponse<ChatSession>>;
  getChatMessages(sessionId: string, limit?: number, offset?: number): Promise<ApiResponse<ChatMessage[]>>;
  sendMessage(sessionId: string, content: string, messageType?: 'text' | 'image' | 'question'): Promise<ApiResponse<ChatMessage>>;
  deleteChatSession(sessionId: string): Promise<ApiResponse<void>>;
  getAIResponse(messageId: string): Promise<ApiResponse<{ content: string; responseType: string }>>;
}

// OCR Service
export interface IOCRService {
  processImage(imageFile: File | string): Promise<ApiResponse<OCRResult>>;
  getOCRHistory(userId: string): Promise<ApiResponse<OCRResult[]>>;
  deleteOCRResult(resultId: string): Promise<ApiResponse<void>>;
  reprocessOCRResult(resultId: string): Promise<ApiResponse<OCRResult>>;
}

// File Service
export interface IFileService {
  uploadFile(file: File, userId: string): Promise<ApiResponse<UploadedFile>>;
  deleteFile(fileId: string): Promise<ApiResponse<void>>;
  getUserFiles(userId: string): Promise<ApiResponse<UploadedFile[]>>;
  getFileUrl(fileId: string): Promise<ApiResponse<string>>;
}

// Notification Service
export interface INotificationService {
  getUserNotifications(userId: string, unreadOnly?: boolean): Promise<ApiResponse<Notification[]>>;
  markNotificationAsRead(notificationId: string): Promise<ApiResponse<void>>;
  markAllNotificationsAsRead(userId: string): Promise<ApiResponse<void>>;
  createNotification(userId: string, notification: Omit<Notification, 'id' | 'createdAt'>): Promise<ApiResponse<Notification>>;
  deleteNotification(notificationId: string): Promise<ApiResponse<void>>;
  getNotificationSettings(userId: string): Promise<ApiResponse<{ studyReminders: boolean; achievements: boolean; dailyGoals: boolean; weeklyReports: boolean }>>;
  updateNotificationSettings(userId: string, settings: { studyReminders?: boolean; achievements?: boolean; dailyGoals?: boolean; weeklyReports?: boolean }): Promise<ApiResponse<void>>;
}

// Analytics Service
export interface IAnalyticsService {
  getUserAnalytics(userId: string, period: 'daily' | 'weekly' | 'monthly'): Promise<ApiResponse<{
    studyTime: number;
    questionsSolved: number;
    accuracy: number;
    subjects: { name: string; progress: number; time: number }[];
    trends: { date: string; value: number }[];
  }>>;
  getSubjectAnalytics(userId: string, subjectId: string): Promise<ApiResponse<{
    totalQuestions: number;
    correctAnswers: number;
    accuracy: number;
    studyTime: number;
    progress: number;
    weakTopics: string[];
    strongTopics: string[];
  }>>;
  getPerformanceInsights(userId: string): Promise<ApiResponse<{
    strengths: string[];
    weaknesses: string[];
    recommendations: string[];
    nextGoals: string[];
  }>>;
}

// Cache Service
export interface ICacheService {
  get<T>(key: string): Promise<T | null>;
  set<T>(key: string, value: T, ttl?: number): Promise<void>;
  delete(key: string): Promise<void>;
  clear(): Promise<void>;
  has(key: string): Promise<boolean>;
}

// Error Service
export interface IErrorService {
  logError(error: Error, context?: Record<string, any>): Promise<void>;
  reportError(error: Error, userId?: string): Promise<void>;
  getErrorHistory(userId?: string): Promise<ApiResponse<{ id: string; message: string; timestamp: Date; context: any }[]>>;
}

// Sync Service
export interface ISyncService {
  syncUserData(userId: string): Promise<ApiResponse<{ lastSync: Date; itemsSynced: number }>>;
  getLastSyncTime(userId: string): Promise<ApiResponse<Date>>;
  forceSync(userId: string): Promise<ApiResponse<void>>;
  isOnline(): boolean;
  setOnlineStatus(status: boolean): void;
}
