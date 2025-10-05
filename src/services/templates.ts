// CoachTale - Service Implementation Template'leri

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
    PomodoroSession,
    PomodoroSettings,
    Question,
    RegisterRequest,
    StudyPlan,
    Subject,
    TestFormData,
    TestSession,
    Topic,
    User,
    UserBadge,
    UserStats
} from '../types';
import {
    IAchievementService,
    IAuthService,
    IBadgeService,
    ICacheService,
    IChatService,
    IErrorService,
    ILeaderboardService,
    INotificationService,
    IPomodoroService,
    IQuestionService,
    IStudyService,
    ITestService,
    IUserService
} from './interfaces';

// Base Service Template
export abstract class BaseService {
  protected baseUrl: string;
  protected apiKey: string;
  protected cache: ICacheService;
  protected errorService: IErrorService;

  constructor(
    baseUrl: string, 
    apiKey: string, 
    cache: ICacheService, 
    errorService: IErrorService
  ) {
    this.baseUrl = baseUrl;
    this.apiKey = apiKey;
    this.cache = cache;
    this.errorService = errorService;
  }

  protected async makeRequest<T>(
    endpoint: string, 
    options: RequestInit = {}
  ): Promise<ApiResponse<T>> {
    try {
      const response = await fetch(`${this.baseUrl}${endpoint}`, {
        ...options,
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${this.apiKey}`,
          ...options.headers,
        },
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Request failed');
      }

      return data;
    } catch (error) {
      await this.errorService.logError(error as Error, { endpoint, options });
      return {
        success: false,
        error: (error as Error).message,
      };
    }
  }

  protected async getCached<T>(key: string, fetcher: () => Promise<T>): Promise<T> {
    const cached = await this.cache.get<T>(key);
    if (cached) return cached;

    const data = await fetcher();
    await this.cache.set(key, data, 300); // 5 dakika cache
    return data;
  }
}

// Authentication Service Template
export class AuthService extends BaseService implements IAuthService {
  async login(credentials: LoginRequest): Promise<ApiResponse<LoginResponse>> {
    return this.makeRequest<LoginResponse>('/auth/login', {
      method: 'POST',
      body: JSON.stringify(credentials),
    });
  }

  async register(userData: RegisterRequest): Promise<ApiResponse<LoginResponse>> {
    return this.makeRequest<LoginResponse>('/auth/register', {
      method: 'POST',
      body: JSON.stringify(userData),
    });
  }

  async logout(): Promise<ApiResponse<void>> {
    return this.makeRequest<void>('/auth/logout', {
      method: 'POST',
    });
  }

  async refreshToken(): Promise<ApiResponse<{ token: string }>> {
    return this.makeRequest<{ token: string }>('/auth/refresh', {
      method: 'POST',
    });
  }

  async resetPassword(email: string): Promise<ApiResponse<void>> {
    return this.makeRequest<void>('/auth/reset-password', {
      method: 'POST',
      body: JSON.stringify({ email }),
    });
  }

  async confirmPasswordReset(token: string, newPassword: string): Promise<ApiResponse<void>> {
    return this.makeRequest<void>('/auth/confirm-reset', {
      method: 'POST',
      body: JSON.stringify({ token, newPassword }),
    });
  }

  async getCurrentUser(): Promise<ApiResponse<User>> {
    return this.getCached('current_user', () =>
      this.makeRequest<User>('/auth/me')
    );
  }

  async updateUser(userId: string, updates: Partial<User>): Promise<ApiResponse<User>> {
    return this.makeRequest<User>(`/users/${userId}`, {
      method: 'PUT',
      body: JSON.stringify(updates),
    });
  }
}

// User Service Template
export class UserService extends BaseService implements IUserService {
  async getUserProfile(userId: string): Promise<ApiResponse<User>> {
    return this.getCached(`user_profile_${userId}`, () =>
      this.makeRequest<User>(`/users/${userId}/profile`)
    );
  }

  async updateUserProfile(userId: string, updates: Partial<User>): Promise<ApiResponse<User>> {
    await this.cache.delete(`user_profile_${userId}`);
    return this.makeRequest<User>(`/users/${userId}/profile`, {
      method: 'PUT',
      body: JSON.stringify(updates),
    });
  }

  async getUserStats(userId: string, dateRange?: { start: Date; end: Date }): Promise<ApiResponse<UserStats[]>> {
    const params = dateRange ? 
      `?start=${dateRange.start.toISOString()}&end=${dateRange.end.toISOString()}` : '';
    
    return this.getCached(`user_stats_${userId}_${params}`, () =>
      this.makeRequest<UserStats[]>(`/users/${userId}/stats${params}`)
    );
  }

  async updateUserStats(userId: string, stats: Partial<UserStats>): Promise<ApiResponse<UserStats>> {
    await this.cache.delete(`user_stats_${userId}`);
    return this.makeRequest<UserStats>(`/users/${userId}/stats`, {
      method: 'PUT',
      body: JSON.stringify(stats),
    });
  }

  async getUserSettings(userId: string): Promise<ApiResponse<AppSettings>> {
    return this.getCached(`user_settings_${userId}`, () =>
      this.makeRequest<AppSettings>(`/users/${userId}/settings`)
    );
  }

  async updateUserSettings(userId: string, settings: Partial<AppSettings>): Promise<ApiResponse<AppSettings>> {
    await this.cache.delete(`user_settings_${userId}`);
    return this.makeRequest<AppSettings>(`/users/${userId}/settings`, {
      method: 'PUT',
      body: JSON.stringify(settings),
    });
  }
}

// Study Service Template
export class StudyService extends BaseService implements IStudyService {
  async getStudyPlan(userId: string, week?: number): Promise<ApiResponse<StudyPlan>> {
    const params = week ? `?week=${week}` : '';
    return this.getCached(`study_plan_${userId}_${week || 'current'}`, () =>
      this.makeRequest<StudyPlan>(`/study/plans/${userId}${params}`)
    );
  }

  async updateStudyPlan(userId: string, plan: Partial<StudyPlan>): Promise<ApiResponse<StudyPlan>> {
    await this.cache.delete(`study_plan_${userId}`);
    return this.makeRequest<StudyPlan>(`/study/plans/${userId}`, {
      method: 'PUT',
      body: JSON.stringify(plan),
    });
  }

  async getSubjects(examType: string): Promise<ApiResponse<Subject[]>> {
    return this.getCached(`subjects_${examType}`, () =>
      this.makeRequest<Subject[]>(`/study/subjects?examType=${examType}`)
    );
  }

  async getTopics(subjectId: string): Promise<ApiResponse<Topic[]>> {
    return this.getCached(`topics_${subjectId}`, () =>
      this.makeRequest<Topic[]>(`/study/subjects/${subjectId}/topics`)
    );
  }

  async updateTopicProgress(userId: string, topicId: string, progress: number): Promise<ApiResponse<void>> {
    await this.cache.delete(`topics_${topicId}`);
    return this.makeRequest<void>(`/study/topics/${topicId}/progress`, {
      method: 'PUT',
      body: JSON.stringify({ userId, progress }),
    });
  }

  async getWeeklyGoals(userId: string): Promise<ApiResponse<{ questions: number; studyTime: number; accuracy: number }>> {
    return this.getCached(`weekly_goals_${userId}`, () =>
      this.makeRequest<{ questions: number; studyTime: number; accuracy: number }>(`/study/goals/${userId}/weekly`)
    );
  }

  async updateWeeklyGoals(userId: string, goals: { questions?: number; studyTime?: number; accuracy?: number }): Promise<ApiResponse<void>> {
    await this.cache.delete(`weekly_goals_${userId}`);
    return this.makeRequest<void>(`/study/goals/${userId}/weekly`, {
      method: 'PUT',
      body: JSON.stringify(goals),
    });
  }
}

// Question Service Template
export class QuestionService extends BaseService implements IQuestionService {
  async getQuestions(filters: {
    subject?: string;
    topic?: string;
    difficulty?: string;
    examType?: string;
    limit?: number;
    offset?: number;
  }): Promise<ApiResponse<Question[]>> {
    const params = new URLSearchParams();
    Object.entries(filters).forEach(([key, value]) => {
      if (value) params.append(key, value.toString());
    });

    return this.getCached(`questions_${params.toString()}`, () =>
      this.makeRequest<Question[]>(`/questions?${params.toString()}`)
    );
  }

  async getQuestionById(questionId: string): Promise<ApiResponse<Question>> {
    return this.getCached(`question_${questionId}`, () =>
      this.makeRequest<Question>(`/questions/${questionId}`)
    );
  }

  async submitAnswer(questionId: string, answer: number, userId: string): Promise<ApiResponse<{ correct: boolean; explanation: string }>> {
    return this.makeRequest<{ correct: boolean; explanation: string }>(`/questions/${questionId}/answer`, {
      method: 'POST',
      body: JSON.stringify({ answer, userId }),
    });
  }

  async getQuestionHistory(userId: string, limit?: number): Promise<ApiResponse<{ questionId: string; answer: number; correct: boolean; timestamp: Date }[]>> {
    const params = limit ? `?limit=${limit}` : '';
    return this.getCached(`question_history_${userId}_${limit || 'all'}`, () =>
      this.makeRequest<{ questionId: string; answer: number; correct: boolean; timestamp: Date }[]>(`/questions/history/${userId}${params}`)
    );
  }
}


// Leaderboard Service Template
export class LeaderboardService extends BaseService implements ILeaderboardService {
  async getLeaderboard(examType?: string, limit?: number): Promise<ApiResponse<LeaderboardEntry[]>> {
    const params = new URLSearchParams();
    if (examType) params.append('examType', examType);
    if (limit) params.append('limit', limit.toString());

    return this.getCached(`leaderboard_${params.toString()}`, () =>
      this.makeRequest<LeaderboardEntry[]>(`/leaderboard?${params.toString()}`)
    );
  }

  async getUserRank(userId: string, examType?: string): Promise<ApiResponse<{ rank: number; totalUsers: number }>> {
    const params = examType ? `?examType=${examType}` : '';
    return this.getCached(`user_rank_${userId}_${examType || 'all'}`, () =>
      this.makeRequest<{ rank: number; totalUsers: number }>(`/leaderboard/rank/${userId}${params}`)
    );
  }

  async updateUserScore(userId: string, score: number): Promise<ApiResponse<void>> {
    await this.cache.delete(`leaderboard_`);
    await this.cache.delete(`user_rank_${userId}`);
    return this.makeRequest<void>(`/leaderboard/score`, {
      method: 'POST',
      body: JSON.stringify({ userId, score }),
    });
  }

  async getWeeklyLeaderboard(examType?: string): Promise<ApiResponse<LeaderboardEntry[]>> {
    const params = examType ? `?examType=${examType}` : '';
    return this.getCached(`weekly_leaderboard_${examType || 'all'}`, () =>
      this.makeRequest<LeaderboardEntry[]>(`/leaderboard/weekly${params}`)
    );
  }
}

// Achievement Service Template
export class AchievementService extends BaseService implements IAchievementService {
  async getUserAchievements(userId: string): Promise<ApiResponse<Achievement[]>> {
    return this.getCached(`user_achievements_${userId}`, () =>
      this.makeRequest<Achievement[]>(`/achievements/user/${userId}`)
    );
  }

  async checkAchievements(userId: string, action: string, value: number): Promise<ApiResponse<Achievement[]>> {
    return this.makeRequest<Achievement[]>(`/achievements/check`, {
      method: 'POST',
      body: JSON.stringify({ userId, action, value }),
    });
  }

  async unlockAchievement(userId: string, achievementId: string): Promise<ApiResponse<void>> {
    await this.cache.delete(`user_achievements_${userId}`);
    return this.makeRequest<void>(`/achievements/unlock`, {
      method: 'POST',
      body: JSON.stringify({ userId, achievementId }),
    });
  }

  async getAchievementCategories(): Promise<ApiResponse<{ category: string; count: number }[]>> {
    return this.getCached('achievement_categories', () =>
      this.makeRequest<{ category: string; count: number }[]>('/achievements/categories')
    );
  }
}

// Pomodoro Service Template
export class PomodoroService extends BaseService implements IPomodoroService {
  async getPomodoroSettings(userId: string): Promise<ApiResponse<PomodoroSettings>> {
    return this.getCached(`pomodoro_settings_${userId}`, () =>
      this.makeRequest<PomodoroSettings>(`/pomodoro/settings/${userId}`)
    );
  }

  async updatePomodoroSettings(userId: string, settings: Partial<PomodoroSettings>): Promise<ApiResponse<PomodoroSettings>> {
    await this.cache.delete(`pomodoro_settings_${userId}`);
    return this.makeRequest<PomodoroSettings>(`/pomodoro/settings/${userId}`, {
      method: 'PUT',
      body: JSON.stringify(settings),
    });
  }

  async startPomodoroSession(userId: string, type: 'work' | 'break'): Promise<ApiResponse<PomodoroSession>> {
    return this.makeRequest<PomodoroSession>(`/pomodoro/sessions`, {
      method: 'POST',
      body: JSON.stringify({ userId, type }),
    });
  }

  async completePomodoroSession(sessionId: string): Promise<ApiResponse<void>> {
    return this.makeRequest<void>(`/pomodoro/sessions/${sessionId}/complete`, {
      method: 'POST',
    });
  }

  async getPomodoroHistory(userId: string, dateRange?: { start: Date; end: Date }): Promise<ApiResponse<PomodoroSession[]>> {
    const params = dateRange ? 
      `?start=${dateRange.start.toISOString()}&end=${dateRange.end.toISOString()}` : '';
    
    return this.getCached(`pomodoro_history_${userId}_${params}`, () =>
      this.makeRequest<PomodoroSession[]>(`/pomodoro/history/${userId}${params}`)
    );
  }

  async getPomodoroStatistics(userId: string): Promise<ApiResponse<{ totalSessions: number; totalWorkTime: number; totalBreakTime: number; averageSessionLength: number }>> {
    return this.getCached(`pomodoro_stats_${userId}`, () =>
      this.makeRequest<{ totalSessions: number; totalWorkTime: number; totalBreakTime: number; averageSessionLength: number }>(`/pomodoro/statistics/${userId}`)
    );
  }
}

// Chat Service Template
export class ChatService extends BaseService implements IChatService {
  async getChatSessions(userId: string): Promise<ApiResponse<ChatSession[]>> {
    return this.getCached(`chat_sessions_${userId}`, () =>
      this.makeRequest<ChatSession[]>(`/chat/sessions/${userId}`)
    );
  }

  async createChatSession(userId: string, title?: string): Promise<ApiResponse<ChatSession>> {
    return this.makeRequest<ChatSession>(`/chat/sessions`, {
      method: 'POST',
      body: JSON.stringify({ userId, title }),
    });
  }

  async getChatMessages(sessionId: string, limit?: number, offset?: number): Promise<ApiResponse<ChatMessage[]>> {
    const params = new URLSearchParams();
    if (limit) params.append('limit', limit.toString());
    if (offset) params.append('offset', offset.toString());

    return this.getCached(`chat_messages_${sessionId}_${params.toString()}`, () =>
      this.makeRequest<ChatMessage[]>(`/chat/sessions/${sessionId}/messages?${params.toString()}`)
    );
  }

  async sendMessage(sessionId: string, content: string, messageType?: 'text' | 'image' | 'question'): Promise<ApiResponse<ChatMessage>> {
    return this.makeRequest<ChatMessage>(`/chat/sessions/${sessionId}/messages`, {
      method: 'POST',
      body: JSON.stringify({ content, messageType }),
    });
  }

  async deleteChatSession(sessionId: string): Promise<ApiResponse<void>> {
    await this.cache.delete(`chat_sessions_`);
    await this.cache.delete(`chat_messages_${sessionId}`);
    return this.makeRequest<void>(`/chat/sessions/${sessionId}`, {
      method: 'DELETE',
    });
  }

  async getAIResponse(messageId: string): Promise<ApiResponse<{ content: string; responseType: string }>> {
    return this.makeRequest<{ content: string; responseType: string }>(`/chat/ai-response/${messageId}`);
  }
}

// Notification Service Template
export class NotificationService extends BaseService implements INotificationService {
  async getUserNotifications(userId: string, unreadOnly?: boolean): Promise<ApiResponse<Notification[]>> {
    const params = unreadOnly ? '?unreadOnly=true' : '';
    return this.getCached(`notifications_${userId}_${unreadOnly || false}`, () =>
      this.makeRequest<Notification[]>(`/notifications/${userId}${params}`)
    );
  }

  async markNotificationAsRead(notificationId: string): Promise<ApiResponse<void>> {
    await this.cache.delete(`notifications_`);
    return this.makeRequest<void>(`/notifications/${notificationId}/read`, {
      method: 'POST',
    });
  }

  async markAllNotificationsAsRead(userId: string): Promise<ApiResponse<void>> {
    await this.cache.delete(`notifications_${userId}`);
    return this.makeRequest<void>(`/notifications/${userId}/read-all`, {
      method: 'POST',
    });
  }

  async createNotification(userId: string, notification: Omit<Notification, 'id' | 'createdAt'>): Promise<ApiResponse<Notification>> {
    return this.makeRequest<Notification>(`/notifications`, {
      method: 'POST',
      body: JSON.stringify({ ...notification, userId }),
    });
  }

  async deleteNotification(notificationId: string): Promise<ApiResponse<void>> {
    await this.cache.delete(`notifications_`);
    return this.makeRequest<void>(`/notifications/${notificationId}`, {
      method: 'DELETE',
    });
  }

  async getNotificationSettings(userId: string): Promise<ApiResponse<{ studyReminders: boolean; achievements: boolean; dailyGoals: boolean; weeklyReports: boolean }>> {
    return this.getCached(`notification_settings_${userId}`, () =>
      this.makeRequest<{ studyReminders: boolean; achievements: boolean; dailyGoals: boolean; weeklyReports: boolean }>(`/notifications/settings/${userId}`)
    );
  }

  async updateNotificationSettings(userId: string, settings: { studyReminders?: boolean; achievements?: boolean; dailyGoals?: boolean; weeklyReports?: boolean }): Promise<ApiResponse<void>> {
    await this.cache.delete(`notification_settings_${userId}`);
    return this.makeRequest<void>(`/notifications/settings/${userId}`, {
      method: 'PUT',
      body: JSON.stringify(settings),
    });
  }
}

// Badge Service Template
export class BadgeService extends BaseService implements IBadgeService {
  // Badge Yönetimi
  async getAllBadges(): Promise<ApiResponse<Badge[]>> {
    return this.getCached('all_badges', () =>
      this.makeRequest<Badge[]>('/badges')
    );
  }

  async getBadgeById(badgeId: string): Promise<ApiResponse<Badge>> {
    return this.getCached(`badge_${badgeId}`, () =>
      this.makeRequest<Badge>(`/badges/${badgeId}`)
    );
  }

  async getBadgeCategories(): Promise<ApiResponse<BadgeCategory[]>> {
    return this.getCached('badge_categories', () =>
      this.makeRequest<BadgeCategory[]>('/badges/categories')
    );
  }

  // Kullanıcı Badge'leri
  async getUserBadges(userId: string): Promise<ApiResponse<Badge[]>> {
    return this.getCached(`user_badges_${userId}`, () =>
      this.makeRequest<Badge[]>(`/badges/user/${userId}`)
    );
  }

  async getUserBadgeHistory(userId: string): Promise<ApiResponse<UserBadge[]>> {
    return this.getCached(`user_badge_history_${userId}`, () =>
      this.makeRequest<UserBadge[]>(`/badges/user/${userId}/history`)
    );
  }

  async earnBadge(userId: string, badgeId: string): Promise<ApiResponse<Badge>> {
    await this.cache.delete(`user_badges_${userId}`);
    await this.cache.delete(`user_badge_history_${userId}`);
    return this.makeRequest<Badge>(`/badges/user/${userId}/earn`, {
      method: 'POST',
      body: JSON.stringify({ badgeId }),
    });
  }

  async activateBadge(userId: string, badgeId: string): Promise<ApiResponse<Badge>> {
    await this.cache.delete(`user_badges_${userId}`);
    return this.makeRequest<Badge>(`/badges/user/${userId}/activate`, {
      method: 'POST',
      body: JSON.stringify({ badgeId }),
    });
  }

  async deactivateBadge(userId: string, badgeId: string): Promise<ApiResponse<Badge>> {
    await this.cache.delete(`user_badges_${userId}`);
    return this.makeRequest<Badge>(`/badges/user/${userId}/deactivate`, {
      method: 'POST',
      body: JSON.stringify({ badgeId }),
    });
  }

  // Badge Puanlama
  async calculateUserScore(userId: string): Promise<ApiResponse<LeaderboardScore>> {
    return this.getCached(`user_score_${userId}`, () =>
      this.makeRequest<LeaderboardScore>(`/badges/user/${userId}/score`)
    );
  }

  async getBadgePoints(badgeId: string): Promise<ApiResponse<number>> {
    return this.getCached(`badge_points_${badgeId}`, () =>
      this.makeRequest<number>(`/badges/${badgeId}/points`)
    );
  }

  async updateBadgePoints(badgeId: string, points: number): Promise<ApiResponse<Badge>> {
    await this.cache.delete(`badge_${badgeId}`);
    await this.cache.delete(`badge_points_${badgeId}`);
    return this.makeRequest<Badge>(`/badges/${badgeId}/points`, {
      method: 'PUT',
      body: JSON.stringify({ points }),
    });
  }

  // Liderlik
  async getLeaderboardByBadges(examType?: string, limit?: number): Promise<ApiResponse<LeaderboardScore[]>> {
    const params = new URLSearchParams();
    if (examType) params.append('examType', examType);
    if (limit) params.append('limit', limit.toString());
    const queryString = params.toString();
    
    return this.getCached(`leaderboard_badges_${examType || 'all'}_${limit || 50}`, () =>
      this.makeRequest<LeaderboardScore[]>(`/badges/leaderboard${queryString ? `?${queryString}` : ''}`)
    );
  }

  async getUserRank(userId: string, examType?: string): Promise<ApiResponse<number>> {
    const params = examType ? `?examType=${examType}` : '';
    return this.getCached(`user_rank_${userId}_${examType || 'all'}`, () =>
      this.makeRequest<number>(`/badges/user/${userId}/rank${params}`)
    );
  }
}

// Test Service Template
export class TestService extends BaseService implements ITestService {
  // Test Yönetimi
  async createTestSession(testData: TestFormData): Promise<ApiResponse<TestSession>> {
    return this.makeRequest<TestSession>('/tests/sessions', {
      method: 'POST',
      body: JSON.stringify(testData)
    });
  }

  async getTestSessions(userId: string, examType?: string): Promise<ApiResponse<TestSession[]>> {
    const params = new URLSearchParams();
    if (examType) params.append('examType', examType);
    const queryString = params.toString();
    
    return this.getCached(`test_sessions_${userId}_${examType || 'all'}`, () =>
      this.makeRequest<TestSession[]>(`/tests/sessions/user/${userId}${queryString ? `?${queryString}` : ''}`)
    );
  }

  async getTestSessionById(sessionId: string): Promise<ApiResponse<TestSession>> {
    return this.getCached(`test_session_${sessionId}`, () =>
      this.makeRequest<TestSession>(`/tests/sessions/${sessionId}`)
    );
  }

  async updateTestSession(sessionId: string, testData: Partial<TestFormData>): Promise<ApiResponse<TestSession>> {
    return this.makeRequest<TestSession>(`/tests/sessions/${sessionId}`, {
      method: 'PUT',
      body: JSON.stringify(testData)
    });
  }

  async deleteTestSession(sessionId: string): Promise<ApiResponse<void>> {
    return this.makeRequest<void>(`/tests/sessions/${sessionId}`, {
      method: 'DELETE'
    });
  }

  // Deneme Yönetimi
  async createDenemeSession(denemeData: DenemeFormData): Promise<ApiResponse<DenemeSession>> {
    return this.makeRequest<DenemeSession>('/denemes/sessions', {
      method: 'POST',
      body: JSON.stringify(denemeData)
    });
  }

  async getDenemeSessions(userId: string, examType?: string): Promise<ApiResponse<DenemeSession[]>> {
    const params = new URLSearchParams();
    if (examType) params.append('examType', examType);
    const queryString = params.toString();
    
    return this.getCached(`deneme_sessions_${userId}_${examType || 'all'}`, () =>
      this.makeRequest<DenemeSession[]>(`/denemes/sessions/user/${userId}${queryString ? `?${queryString}` : ''}`)
    );
  }

  async getDenemeSessionById(sessionId: string): Promise<ApiResponse<DenemeSession>> {
    return this.getCached(`deneme_session_${sessionId}`, () =>
      this.makeRequest<DenemeSession>(`/denemes/sessions/${sessionId}`)
    );
  }

  async updateDenemeSession(sessionId: string, denemeData: Partial<DenemeFormData>): Promise<ApiResponse<DenemeSession>> {
    return this.makeRequest<DenemeSession>(`/denemes/sessions/${sessionId}`, {
      method: 'PUT',
      body: JSON.stringify(denemeData)
    });
  }

  async deleteDenemeSession(sessionId: string): Promise<ApiResponse<void>> {
    return this.makeRequest<void>(`/denemes/sessions/${sessionId}`, {
      method: 'DELETE'
    });
  }

  // Ders ve Konu Yönetimi
  async getSubjects(examType?: string): Promise<ApiResponse<Subject[]>> {
    const params = examType ? `?examType=${examType}` : '';
    return this.getCached(`subjects_${examType || 'all'}`, () =>
      this.makeRequest<Subject[]>(`/subjects${params}`)
    );
  }

  async getSubjectById(subjectId: string): Promise<ApiResponse<Subject>> {
    return this.getCached(`subject_${subjectId}`, () =>
      this.makeRequest<Subject>(`/subjects/${subjectId}`)
    );
  }

  async getTopics(subjectId: string): Promise<ApiResponse<Topic[]>> {
    return this.getCached(`topics_${subjectId}`, () =>
      this.makeRequest<Topic[]>(`/subjects/${subjectId}/topics`)
    );
  }

  async getTopicById(topicId: string): Promise<ApiResponse<Topic>> {
    return this.getCached(`topic_${topicId}`, () =>
      this.makeRequest<Topic>(`/topics/${topicId}`)
    );
  }

  // İstatistikler
  async getTestStatistics(userId: string, examType?: string): Promise<ApiResponse<{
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
  }>> {
    const params = examType ? `?examType=${examType}` : '';
    return this.getCached(`test_stats_${userId}_${examType || 'all'}`, () =>
      this.makeRequest(`/tests/statistics/user/${userId}${params}`)
    );
  }
}
