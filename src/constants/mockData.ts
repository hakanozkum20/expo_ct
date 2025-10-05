import {
  Achievement,
  AppSettings,
  Badge,
  BadgeCategory,
  ChatMessage,
  ChatSession,
  LeaderboardEntry,
  LeaderboardScore,
  Notification,
  PomodoroSession,
  PomodoroSettings,
  Question,
  StudyPlan,
  Subject,
  Test,
  User,
  UserBadge,
  UserStats
} from '@/types';

// Mock Kullanıcı Verisi
export const mockUser: User = {
  id: '1',
  email: 'ahmet.yilmaz@example.com',
  name: 'Ahmet Yılmaz',
  avatar: 'https://via.placeholder.com/150',
  examType: 'TYT',
  subscriptionPlan: {
    id: 'free',
    name: 'Ücretsiz',
    price: 0,
    features: {
      chatLimit: 10,
      studyPlanRevisions: 1,
      questionAnalysis: 5,
      testAnalysis: false,
    },
  },
  parentEmail: 'veli@example.com',
  isParentAccount: false,
  studyStreak: 12,
  totalStudyTime: 1440, // 24 saat
  totalQuestionsSolved: 150,
  averageAccuracy: 80,
  level: 5,
  xp: 2500,
  createdAt: new Date('2024-01-15'),
  updatedAt: new Date('2024-01-20'),
};

// Mock Ders Konuları
export const mockSubjects: Subject[] = [
  {
    id: '1',
    name: 'Matematik',
    examType: 'TYT',
    topics: [
      { id: '1', name: 'Sayılar', subjectId: '1', difficulty: 'easy', progress: 75 },
      { id: '2', name: 'Cebir', subjectId: '1', difficulty: 'medium', progress: 60 },
      { id: '3', name: 'Geometri', subjectId: '1', difficulty: 'hard', progress: 40 },
    ],
  },
  {
    id: '2',
    name: 'Türkçe',
    examType: 'TYT',
    topics: [
      { id: '4', name: 'Dil Bilgisi', subjectId: '2', difficulty: 'easy', progress: 80 },
      { id: '5', name: 'Anlam Bilgisi', subjectId: '2', difficulty: 'medium', progress: 65 },
      { id: '6', name: 'Yazım Kuralları', subjectId: '2', difficulty: 'easy', progress: 90 },
    ],
  },
  {
    id: '3',
    name: 'Fen Bilimleri',
    examType: 'TYT',
    topics: [
      { id: '7', name: 'Fizik', subjectId: '3', difficulty: 'hard', progress: 30 },
      { id: '8', name: 'Kimya', subjectId: '3', difficulty: 'medium', progress: 55 },
      { id: '9', name: 'Biyoloji', subjectId: '3', difficulty: 'medium', progress: 70 },
    ],
  },
];

// Mock Sorular
export const mockQuestions: Question[] = [
  {
    id: '1',
    content: 'Aşağıdaki sayılardan hangisi 2 ile tam bölünür?',
    options: ['15', '23', '28', '31'],
    correctAnswer: 2,
    explanation: '28 sayısı 2 ile tam bölünür çünkü son rakamı çift sayıdır.',
    subject: 'Matematik',
    topic: 'Sayılar',
    difficulty: 'easy',
    examType: 'TYT',
    createdAt: new Date('2024-01-20'),
  },
  {
    id: '2',
    content: 'Aşağıdaki cümlelerden hangisinde yazım hatası vardır?',
    options: [
      'Yarın okula gideceğim.',
      'Bu kitabı okumak istiyorum.',
      'Dün akşam televizyon seyrettim.',
      'Sabah erken kalktım.',
    ],
    correctAnswer: 2,
    explanation: '"Televizyon seyrettim" yerine "televizyon izledim" denmelidir.',
    subject: 'Türkçe',
    topic: 'Dil Bilgisi',
    difficulty: 'medium',
    examType: 'TYT',
    createdAt: new Date('2024-01-20'),
  },
];

// Mock Çalışma Planı
export const mockStudyPlan: StudyPlan = {
  id: '1',
  userId: '1',
  week: 1,
  subjects: [
    {
      subjectId: '1',
      subjectName: 'Matematik',
      hours: 8,
      topics: ['Sayılar', 'Cebir'],
      priority: 'high',
    },
    {
      subjectId: '2',
      subjectName: 'Türkçe',
      hours: 6,
      topics: ['Dil Bilgisi', 'Anlam Bilgisi'],
      priority: 'medium',
    },
    {
      subjectId: '3',
      subjectName: 'Fen Bilimleri',
      hours: 4,
      topics: ['Fizik', 'Kimya'],
      priority: 'low',
    },
  ],
  createdAt: new Date('2024-01-20'),
  updatedAt: new Date('2024-01-20'),
};

// Mock Chat Mesajları
export const mockChatMessages: ChatMessage[] = [
  {
    id: '1',
    userId: '1',
    content: 'Merhaba! Bugün hangi konulara odaklanmalıyım?',
    isUser: true,
    timestamp: new Date('2024-01-20T10:00:00'),
    messageType: 'text',
  },
  {
    id: '2',
    userId: '1',
    content: 'Merhaba Ahmet! Bugün matematik konularına odaklanmanı öneriyorum. Özellikle sayılar konusunda %75 ilerleme kaydetmişsin, bu konuyu tamamlayabilirsin. Sonra cebir konusuna geçebiliriz.',
    isUser: false,
    timestamp: new Date('2024-01-20T10:01:00'),
    messageType: 'text',
  },
  {
    id: '3',
    userId: '1',
    content: 'Teşekkürler! Hangi soruları çözmeliyim?',
    isUser: true,
    timestamp: new Date('2024-01-20T10:02:00'),
    messageType: 'text',
  },
  {
    id: '4',
    userId: '1',
    content: 'Sayılar konusundan 10 soru, cebir konusundan 5 soru çözmeni öneriyorum. Bu şekilde hem konuları pekiştirmiş hem de eksiklerini görmüş olursun.',
    isUser: false,
    timestamp: new Date('2024-01-20T10:03:00'),
    messageType: 'text',
  },
];

// Mock Kullanıcı İstatistikleri
export const mockUserStats: UserStats = {
  id: '1',
  userId: '1',
  date: new Date('2024-01-20'),
  questionsSolved: 24,
  studyTime: 120, // 2 saat
  accuracy: 85,
  subjects: [
    {
      subjectId: '1',
      subjectName: 'Matematik',
      questionsSolved: 10,
      accuracy: 90,
      studyTime: 60,
      progress: 75
    },
    {
      subjectId: '2',
      subjectName: 'Türkçe',
      questionsSolved: 8,
      accuracy: 87.5,
      studyTime: 40,
      progress: 80
    },
    {
      subjectId: '3',
      subjectName: 'Fen Bilimleri',
      questionsSolved: 6,
      accuracy: 75,
      studyTime: 20,
      progress: 60
    }
  ],
  weeklyGoal: {
    questions: 100,
    studyTime: 600, // 10 saat
    accuracy: 80,
    completed: false
  },
  createdAt: new Date('2024-01-20'),
  updatedAt: new Date('2024-01-20')
};

// Mock Liderlik Tablosu
export const mockLeaderboard: LeaderboardEntry[] = [
  {
    id: '1',
    userId: '1',
    name: 'Ahmet Yılmaz',
    avatar: '🥇',
    score: 2450,
    rank: 1,
    isCurrentUser: false,
    weeklyProgress: 95,
    level: 8,
    examType: 'TYT',
    updatedAt: new Date('2024-01-20')
  },
  {
    id: '2',
    userId: '2',
    name: 'Ayşe Kaya',
    avatar: '🥈',
    score: 2380,
    rank: 2,
    isCurrentUser: true,
    weeklyProgress: 85,
    level: 7,
    examType: 'TYT',
    updatedAt: new Date('2024-01-20')
  },
  {
    id: '3',
    userId: '3',
    name: 'Mehmet Demir',
    avatar: '🥉',
    score: 2320,
    rank: 3,
    isCurrentUser: false,
    weeklyProgress: 78,
    level: 6,
    examType: 'TYT',
    updatedAt: new Date('2024-01-20')
  }
];

// Mock Başarı Rozetleri
export const mockAchievements: Achievement[] = [
  {
    id: '1',
    name: 'İlk Adım',
    description: 'İlk soruyu doğru cevapladın!',
    icon: '🎯',
    category: 'study',
    requirement: 1,
    reward: 10,
    isUnlocked: true,
    unlockedAt: new Date('2024-01-15')
  },
  {
    id: '2',
    name: 'Haftalık Şampiyon',
    description: 'Bu hafta 20 saat çalıştın!',
    icon: '🏆',
    category: 'streak',
    requirement: 20,
    reward: 100,
    isUnlocked: true,
    unlockedAt: new Date('2024-01-19')
  },
  {
    id: '3',
    name: 'Matematik Ustası',
    description: 'Matematik konularında %90 başarı!',
    icon: '🧮',
    category: 'accuracy',
    requirement: 90,
    reward: 150,
    isUnlocked: false
  },
  {
    id: '4',
    name: 'Ateşli Seri',
    description: '7 gün kesintisiz çalışma!',
    icon: '🔥',
    category: 'streak',
    requirement: 7,
    reward: 75,
    isUnlocked: true,
    unlockedAt: new Date('2024-01-20')
  }
];

// Mock Pomodoro Ayarları
export const mockPomodoroSettings: PomodoroSettings = {
  userId: '1',
  workDuration: 25,
  breakDuration: 5,
  longBreakDuration: 15,
  sessionsUntilLongBreak: 4,
  autoStartBreaks: false,
  autoStartPomodoros: false,
  soundEnabled: true,
  updatedAt: new Date('2024-01-20')
};

// Mock Pomodoro Oturumları
export const mockPomodoroSessions: PomodoroSession[] = [
  {
    id: '1',
    userId: '1',
    type: 'work',
    duration: 25,
    completed: true,
    startedAt: new Date('2024-01-20T09:00:00'),
    completedAt: new Date('2024-01-20T09:25:00')
  },
  {
    id: '2',
    userId: '1',
    type: 'break',
    duration: 5,
    completed: true,
    startedAt: new Date('2024-01-20T09:25:00'),
    completedAt: new Date('2024-01-20T09:30:00')
  }
];

// Mock Testler
export const mockTests: Test[] = [
  {
    id: '1',
    title: 'Matematik Testi',
    description: 'Temel matematik konuları',
    subject: 'Matematik',
    examType: 'TYT',
    questionCount: 40,
    duration: 60,
    difficulty: 'medium',
    isCompleted: false,
    averageScore: 75,
    createdAt: new Date('2024-01-20'),
    updatedAt: new Date('2024-01-20')
  },
  {
    id: '2',
    title: 'Türkçe Testi',
    description: 'Dil bilgisi ve anlam bilgisi',
    subject: 'Türkçe',
    examType: 'TYT',
    questionCount: 40,
    duration: 60,
    difficulty: 'easy',
    isCompleted: true,
    lastAttempt: new Date('2024-01-19'),
    averageScore: 88,
    createdAt: new Date('2024-01-20'),
    updatedAt: new Date('2024-01-20')
  }
];

// Mock Chat Oturumları
export const mockChatSessions: ChatSession[] = [
  {
    id: '1',
    userId: '1',
    title: 'Matematik Yardımı',
    messages: mockChatMessages,
    isActive: true,
    createdAt: new Date('2024-01-20'),
    updatedAt: new Date('2024-01-20')
  }
];

// Mock Bildirimler
export const mockNotifications: Notification[] = [
  {
    id: '1',
    userId: '1',
    title: 'Çalışma Hatırlatması',
    message: 'Bugün henüz çalışmadın. Hadi başlayalım!',
    type: 'study_reminder',
    isRead: false,
    createdAt: new Date('2024-01-20T18:00:00')
  },
  {
    id: '2',
    userId: '1',
    title: 'Başarı Rozeti Kazandın!',
    message: 'Ateşli Seri rozetini kazandın! 🔥',
    type: 'achievement',
    isRead: true,
    readAt: new Date('2024-01-20T10:30:00'),
    createdAt: new Date('2024-01-20T10:30:00')
  }
];

// Mock Uygulama Ayarları
export const mockAppSettings: AppSettings = {
  userId: '1',
  theme: 'dark',
  language: 'tr',
  notifications: {
    studyReminders: true,
    achievements: true,
    dailyGoals: true,
    weeklyReports: true
  },
  privacy: {
    showInLeaderboard: true,
    shareProgress: false,
    allowDataCollection: true
  },
  study: {
    dailyGoalQuestions: 20,
    dailyGoalTime: 120, // 2 saat
    preferredStudyTime: 'evening',
    breakReminders: true
  },
  updatedAt: new Date('2024-01-20')
};

// Mock Badge Kategorileri
export const mockBadgeCategories: BadgeCategory[] = [
  {
    id: 'study',
    name: 'Çalışma',
    description: 'Çalışma ile ilgili rozetler',
    color: '#3B82F6',
    multiplier: 1.0
  },
  {
    id: 'streak',
    name: 'Seri',
    description: 'Günlük çalışma serisi rozetleri',
    color: '#F59E0B',
    multiplier: 1.5
  },
  {
    id: 'accuracy',
    name: 'Doğruluk',
    description: 'Doğru cevap oranı rozetleri',
    color: '#10B981',
    multiplier: 1.2
  },
  {
    id: 'speed',
    name: 'Hız',
    description: 'Hızlı çözüm rozetleri',
    color: '#EF4444',
    multiplier: 1.3
  },
  {
    id: 'social',
    name: 'Sosyal',
    description: 'Sosyal etkileşim rozetleri',
    color: '#8B5CF6',
    multiplier: 1.1
  },
  {
    id: 'special',
    name: 'Özel',
    description: 'Özel durum rozetleri',
    color: '#F97316',
    multiplier: 2.0
  }
];

// Mock Badge'ler
export const mockBadges: Badge[] = [
  // Çalışma Rozetleri
  {
    id: 'first_question',
    name: 'İlk Adım',
    description: 'İlk sorunu çöz',
    icon: '🎯',
    category: 'study',
    points: 10,
    requirement: 1,
    rarity: 'common',
    isUnlocked: true,
    unlockedAt: new Date('2024-01-15'),
    userId: '1'
  },
  {
    id: 'hundred_questions',
    name: 'Soru Avcısı',
    description: '100 soru çöz',
    icon: '🏹',
    category: 'study',
    points: 50,
    requirement: 100,
    rarity: 'rare',
    isUnlocked: true,
    unlockedAt: new Date('2024-01-18'),
    userId: '1'
  },
  {
    id: 'thousand_questions',
    name: 'Soru Ustası',
    description: '1000 soru çöz',
    icon: '⚔️',
    category: 'study',
    points: 200,
    requirement: 1000,
    rarity: 'epic',
    isUnlocked: false,
    userId: '1'
  },
  
  // Seri Rozetleri
  {
    id: 'three_day_streak',
    name: 'Ateşli Seri',
    description: '3 gün üst üste çalış',
    icon: '🔥',
    category: 'streak',
    points: 30,
    requirement: 3,
    rarity: 'common',
    isUnlocked: true,
    unlockedAt: new Date('2024-01-19'),
    userId: '1'
  },
  {
    id: 'week_streak',
    name: 'Haftalık Şampiyon',
    description: '7 gün üst üste çalış',
    icon: '👑',
    category: 'streak',
    points: 100,
    requirement: 7,
    rarity: 'rare',
    isUnlocked: false,
    userId: '1'
  },
  
  // Doğruluk Rozetleri
  {
    id: 'perfect_score',
    name: 'Mükemmel',
    description: '10 soruda %100 doğruluk',
    icon: '💯',
    category: 'accuracy',
    points: 40,
    requirement: 10,
    rarity: 'rare',
    isUnlocked: true,
    unlockedAt: new Date('2024-01-20'),
    userId: '1'
  },
  
  // Hız Rozetleri
  {
    id: 'speed_demon',
    name: 'Hız Şeytanı',
    description: '1 dakikada 5 soru çöz',
    icon: '⚡',
    category: 'speed',
    points: 60,
    requirement: 5,
    rarity: 'epic',
    isUnlocked: false,
    userId: '1'
  },
  
  // Özel Rozetler
  {
    id: 'early_bird',
    name: 'Erken Kalkan',
    description: 'Sabah 6\'da çalışmaya başla',
    icon: '🌅',
    category: 'special',
    points: 80,
    requirement: 1,
    rarity: 'legendary',
    isUnlocked: false,
    userId: '1'
  }
];

// Mock Kullanıcı Badge Geçmişi
export const mockUserBadges: UserBadge[] = [
  {
    id: '1',
    userId: '1',
    badgeId: 'first_question',
    earnedAt: new Date('2024-01-15T10:30:00'),
    points: 10,
    isActive: true
  },
  {
    id: '2',
    userId: '1',
    badgeId: 'hundred_questions',
    earnedAt: new Date('2024-01-18T15:45:00'),
    points: 50,
    isActive: true
  },
  {
    id: '3',
    userId: '1',
    badgeId: 'three_day_streak',
    earnedAt: new Date('2024-01-19T20:00:00'),
    points: 30,
    isActive: true
  },
  {
    id: '4',
    userId: '1',
    badgeId: 'perfect_score',
    earnedAt: new Date('2024-01-20T14:20:00'),
    points: 40,
    isActive: false
  }
];

// Mock Liderlik Puanları
export const mockLeaderboardScores: LeaderboardScore[] = [
  {
    userId: '1',
    totalPoints: 130,
    badgeCount: 4,
    activeBadges: mockBadges.filter(b => b.isUnlocked && b.userId === '1'),
    rank: 1,
    level: 5,
    examType: 'TYT',
    lastActivity: new Date('2024-01-20T20:00:00')
  },
  {
    userId: '2',
    totalPoints: 95,
    badgeCount: 3,
    activeBadges: [],
    rank: 2,
    level: 4,
    examType: 'TYT',
    lastActivity: new Date('2024-01-20T18:30:00')
  },
  {
    userId: '3',
    totalPoints: 75,
    badgeCount: 2,
    activeBadges: [],
    rank: 3,
    level: 3,
    examType: 'TYT',
    lastActivity: new Date('2024-01-20T16:15:00')
  }
];

