// CoachTale - API Response Interface'leri

import {
  Achievement,
  ChatMessage,
  ChatSession,
  LeaderboardEntry,
  Notification,
  PomodoroSession,
  PomodoroSettings,
  Question,
  StudyPlan,
  Subject,
  Test,
  TestAttempt,
  Topic,
  User,
  UserStats
} from './index';

// Genel API Response
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
  timestamp: string;
  requestId?: string;
}

// Paginated Response
export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasNext: boolean;
    hasPrev: boolean;
  };
}

// Authentication API Responses
export interface LoginResponse {
  user: User;
  token: string;
  refreshToken: string;
  expiresIn: number;
  sessionId: string;
}

export interface RegisterResponse {
  user: User;
  token: string;
  refreshToken: string;
  expiresIn: number;
  verificationRequired: boolean;
}

export interface RefreshTokenResponse {
  token: string;
  refreshToken: string;
  expiresIn: number;
}

// User API Responses
export interface UserProfileResponse {
  user: User;
  stats: {
    totalStudyTime: number;
    totalQuestions: number;
    averageAccuracy: number;
    currentStreak: number;
    level: number;
    xp: number;
  };
  achievements: Achievement[];
  recentActivity: {
    type: 'question' | 'test' | 'study' | 'achievement';
    description: string;
    timestamp: Date;
  }[];
}

export interface UserStatsResponse {
  daily: UserStats[];
  weekly: {
    week: number;
    totalStudyTime: number;
    totalQuestions: number;
    averageAccuracy: number;
    subjects: {
      name: string;
      progress: number;
      time: number;
    }[];
  };
  monthly: {
    month: number;
    year: number;
    totalStudyTime: number;
    totalQuestions: number;
    averageAccuracy: number;
    trends: {
      date: string;
      value: number;
    }[];
  };
}

// Study API Responses
export interface StudyPlanResponse {
  plan: StudyPlan;
  recommendations: {
    subject: string;
    priority: 'high' | 'medium' | 'low';
    reason: string;
  }[];
  progress: {
    completed: number;
    total: number;
    percentage: number;
  };
}

export interface SubjectResponse {
  subjects: Subject[];
  totalCount: number;
  categories: {
    name: string;
    count: number;
  }[];
}

export interface TopicResponse {
  topics: Topic[];
  subject: {
    id: string;
    name: string;
    description: string;
  };
  progress: {
    completed: number;
    total: number;
    percentage: number;
  };
}

// Question API Responses
export interface QuestionResponse {
  question: Question;
  relatedQuestions: Question[];
  difficulty: {
    level: string;
    description: string;
  };
  hints: string[];
}

export interface QuestionListResponse {
  questions: Question[];
  filters: {
    subject: string[];
    topic: string[];
    difficulty: string[];
    examType: string[];
  };
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface AnswerSubmissionResponse {
  correct: boolean;
  explanation: string;
  correctAnswer: number;
  userAnswer: number;
  points: number;
  xpGained: number;
  nextQuestion?: Question;
  achievements: Achievement[];
}

// Test API Responses
export interface TestResponse {
  test: Test;
  questions: Question[];
  timeLimit: number;
  instructions: string[];
  rules: string[];
}

export interface TestListResponse {
  tests: Test[];
  categories: {
    subject: string;
    count: number;
    difficulty: {
      easy: number;
      medium: number;
      hard: number;
    };
  }[];
  filters: {
    subject: string[];
    difficulty: string[];
    examType: string[];
    isCompleted: boolean;
  };
}

export interface TestAttemptResponse {
  attempt: TestAttempt;
  results: {
    score: number;
    accuracy: number;
    timeSpent: number;
    correctAnswers: number;
    wrongAnswers: number;
    skipped: number;
  };
  analysis: {
    strongTopics: string[];
    weakTopics: string[];
    recommendations: string[];
  };
  achievements: Achievement[];
  xpGained: number;
}

// Leaderboard API Responses
export interface LeaderboardResponse {
  entries: LeaderboardEntry[];
  userRank: {
    rank: number;
    totalUsers: number;
    percentile: number;
  };
  period: 'daily' | 'weekly' | 'monthly' | 'all';
  examType: string;
  lastUpdated: Date;
}

// Achievement API Responses
export interface AchievementResponse {
  achievements: Achievement[];
  categories: {
    category: string;
    count: number;
    unlocked: number;
  }[];
  userProgress: {
    totalUnlocked: number;
    totalAvailable: number;
    nextAchievement?: Achievement;
  };
}

export interface AchievementUnlockResponse {
  achievement: Achievement;
  xpGained: number;
  levelUp?: {
    newLevel: number;
    xpRequired: number;
    xpCurrent: number;
  };
  celebration: {
    message: string;
    animation: string;
  };
}

// Chat API Responses
export interface ChatSessionResponse {
  session: ChatSession;
  messages: ChatMessage[];
  aiStatus: {
    isOnline: boolean;
    responseTime: number;
    lastActivity: Date;
  };
}

export interface ChatMessageResponse {
  message: ChatMessage;
  aiResponse?: {
    content: string;
    responseType: 'text' | 'question' | 'motivation' | 'study_plan';
    confidence: number;
    processingTime: number;
  };
  suggestions?: string[];
}

// Pomodoro API Responses
export interface PomodoroSettingsResponse {
  settings: PomodoroSettings;
  statistics: {
    totalSessions: number;
    totalWorkTime: number;
    totalBreakTime: number;
    averageSessionLength: number;
    longestStreak: number;
    currentStreak: number;
  };
}

export interface PomodoroSessionResponse {
  session: PomodoroSession;
  nextSession?: {
    type: 'work' | 'break' | 'long_break';
    duration: number;
    scheduledAt: Date;
  };
  statistics: {
    sessionsToday: number;
    workTimeToday: number;
    breakTimeToday: number;
  };
}

// Notification API Responses
export interface NotificationResponse {
  notifications: Notification[];
  unreadCount: number;
  categories: {
    type: string;
    count: number;
    unread: number;
  }[];
}

export interface NotificationSettingsResponse {
  settings: {
    studyReminders: boolean;
    achievements: boolean;
    dailyGoals: boolean;
    weeklyReports: boolean;
  };
  preferences: {
    quietHours: {
      start: string;
      end: string;
      enabled: boolean;
    };
    frequency: 'immediate' | 'hourly' | 'daily';
  };
}

// Analytics API Responses
export interface AnalyticsResponse {
  period: 'daily' | 'weekly' | 'monthly';
  data: {
    studyTime: number;
    questionsSolved: number;
    accuracy: number;
    subjects: {
      name: string;
      progress: number;
      time: number;
      accuracy: number;
    }[];
    trends: {
      date: string;
      value: number;
    }[];
  };
  insights: {
    strengths: string[];
    weaknesses: string[];
    recommendations: string[];
    nextGoals: string[];
  };
  comparisons: {
    vsLastPeriod: {
      studyTime: number;
      questionsSolved: number;
      accuracy: number;
    };
    vsAverage: {
      studyTime: number;
      questionsSolved: number;
      accuracy: number;
    };
  };
}

// Error Responses
export interface ErrorResponse {
  success: false;
  error: {
    code: string;
    message: string;
    details?: any;
    field?: string;
  };
  timestamp: string;
  requestId: string;
}

// File Upload Responses
export interface FileUploadResponse {
  file: {
    id: string;
    fileName: string;
    fileType: string;
    fileSize: number;
    fileUrl: string;
    thumbnailUrl?: string;
  };
  processing: {
    status: 'pending' | 'processing' | 'completed' | 'failed';
    progress: number;
    estimatedTime?: number;
  };
}

// OCR API Responses
export interface OCRResponse {
  result: {
    id: string;
    extractedText: string;
    confidence: number;
    questions: Question[];
    processingTime: number;
  };
  suggestions: {
    improveImage: string[];
    retry: boolean;
  };
}

// Search API Responses
export interface SearchResponse<T> {
  results: T[];
  query: string;
  filters: Record<string, any>;
  suggestions: string[];
  totalResults: number;
  searchTime: number;
}

// Export/Import Responses
export interface ExportResponse {
  data: any;
  format: 'json' | 'csv' | 'pdf';
  fileName: string;
  downloadUrl: string;
  expiresAt: Date;
}

export interface ImportResponse {
  success: boolean;
  imported: number;
  failed: number;
  errors: {
    row: number;
    error: string;
  }[];
  summary: {
    totalRows: number;
    processed: number;
    skipped: number;
  };
}

