// CoachTale - Database Schema Interface'leri (Supabase)

import { Database } from './index';

// Supabase Database Types
export type Tables = Database['public']['Tables'];
// Note: Views, Functions, and Enums will be added when Supabase schema is created
// export type Views = Database['public']['Views'];
// export type Functions = Database['public']['Functions'];
// export type Enums = Database['public']['Enums'];

// Table Row Types
export type UserRow = Tables['users']['Row'];
export type UserStatsRow = Tables['user_stats']['Row'];
export type LeaderboardRow = Tables['leaderboard']['Row'];
export type AchievementRow = Tables['achievements']['Row'];
export type BadgeRow = Tables['badges']['Row'];
export type BadgeCategoryRow = Tables['badge_categories']['Row'];
export type UserBadgeRow = Tables['user_badges']['Row'];
export type PomodoroSessionRow = Tables['pomodoro_sessions']['Row'];
export type TestRow = Tables['tests']['Row'];
export type TestAttemptRow = Tables['test_attempts']['Row'];
export type ChatSessionRow = Tables['chat_sessions']['Row'];
export type NotificationRow = Tables['notifications']['Row'];
export type TestSessionRow = Tables['test_sessions']['Row'];
export type DenemeSessionRow = Tables['deneme_sessions']['Row'];
export type SubjectRow = Tables['subjects']['Row'];
export type TopicRow = Tables['topics']['Row'];

// Table Insert Types
export type UserInsert = Tables['users']['Insert'];
export type UserStatsInsert = Tables['user_stats']['Insert'];
export type LeaderboardInsert = Tables['leaderboard']['Insert'];
export type AchievementInsert = Tables['achievements']['Insert'];
export type BadgeInsert = Tables['badges']['Insert'];
export type BadgeCategoryInsert = Tables['badge_categories']['Insert'];
export type UserBadgeInsert = Tables['user_badges']['Insert'];
export type PomodoroSessionInsert = Tables['pomodoro_sessions']['Insert'];
export type TestInsert = Tables['tests']['Insert'];
export type TestAttemptInsert = Tables['test_attempts']['Insert'];
export type ChatSessionInsert = Tables['chat_sessions']['Insert'];
export type NotificationInsert = Tables['notifications']['Insert'];
export type TestSessionInsert = Tables['test_sessions']['Insert'];
export type DenemeSessionInsert = Tables['deneme_sessions']['Insert'];
export type SubjectInsert = Tables['subjects']['Insert'];
export type TopicInsert = Tables['topics']['Insert'];

// Table Update Types
export type UserUpdate = Tables['users']['Update'];
export type UserStatsUpdate = Tables['user_stats']['Update'];
export type LeaderboardUpdate = Tables['leaderboard']['Update'];
export type AchievementUpdate = Tables['achievements']['Update'];
export type BadgeUpdate = Tables['badges']['Update'];
export type BadgeCategoryUpdate = Tables['badge_categories']['Update'];
export type UserBadgeUpdate = Tables['user_badges']['Update'];
export type PomodoroSessionUpdate = Tables['pomodoro_sessions']['Update'];
export type TestUpdate = Tables['tests']['Update'];
export type TestAttemptUpdate = Tables['test_attempts']['Update'];
export type ChatSessionUpdate = Tables['chat_sessions']['Update'];
export type NotificationUpdate = Tables['notifications']['Update'];
export type TestSessionUpdate = Tables['test_sessions']['Update'];
export type DenemeSessionUpdate = Tables['deneme_sessions']['Update'];
export type SubjectUpdate = Tables['subjects']['Update'];
export type TopicUpdate = Tables['topics']['Update'];

// Database Functions
export interface DatabaseFunctions {
  // User Functions
  get_user_profile: {
    Args: { user_id: string };
    Returns: UserRow;
  };
  
  update_user_stats: {
    Args: { 
      user_id: string; 
      questions_solved: number; 
      study_time: number; 
      accuracy: number;
    };
    Returns: UserStatsRow;
  };
  
  get_user_leaderboard_rank: {
    Args: { user_id: string; exam_type?: string };
    Returns: { rank: number; total_users: number };
  };
  
  // Study Functions
  get_study_plan: {
    Args: { user_id: string; week?: number };
    Returns: {
      id: string;
      user_id: string;
      week: number;
      subjects: any[];
      created_at: string;
      updated_at: string;
    };
  };
  
  update_topic_progress: {
    Args: { 
      user_id: string; 
      topic_id: string; 
      progress: number;
    };
    Returns: void;
  };
  
  // Question Functions
  get_questions_by_filters: {
    Args: {
      subject?: string;
      topic?: string;
      difficulty?: string;
      exam_type?: string;
      limit?: number;
      offset?: number;
    };
    Returns: any[];
  };
  
  submit_question_answer: {
    Args: {
      question_id: string;
      user_id: string;
      answer: number;
    };
    Returns: {
      correct: boolean;
      explanation: string;
      points: number;
    };
  };
  
  // Test Functions
  start_test_attempt: {
    Args: { test_id: string; user_id: string };
    Returns: {
      attempt_id: string;
      questions: any[];
    };
  };
  
  submit_test_attempt: {
    Args: {
      attempt_id: string;
      answers: number[];
    };
    Returns: TestAttemptRow;
  };
  
  // Pomodoro Functions
  get_pomodoro_statistics: {
    Args: { user_id: string; date_range?: { start: string; end: string } };
    Returns: {
      total_sessions: number;
      total_work_time: number;
      total_break_time: number;
      average_session_length: number;
    };
  };
  
  // Chat Functions
  get_chat_messages: {
    Args: { session_id: string; limit?: number; offset?: number };
    Returns: any[];
  };
  
  send_chat_message: {
    Args: {
      session_id: string;
      content: string;
      message_type?: string;
    };
    Returns: any;
  };
  
  // Analytics Functions
  get_user_analytics: {
    Args: { 
      user_id: string; 
      period: 'daily' | 'weekly' | 'monthly';
    };
    Returns: {
      study_time: number;
      questions_solved: number;
      accuracy: number;
      subjects: any[];
      trends: any[];
    };
  };
  
  get_subject_analytics: {
    Args: { user_id: string; subject_id: string };
    Returns: {
      total_questions: number;
      correct_answers: number;
      accuracy: number;
      study_time: number;
      progress: number;
      weak_topics: string[];
      strong_topics: string[];
    };
  };
  
  // Achievement Functions
  check_achievements: {
    Args: { 
      user_id: string; 
      action: string; 
      value: number;
    };
    Returns: AchievementRow[];
  };
  
  unlock_achievement: {
    Args: { user_id: string; achievement_id: string };
    Returns: AchievementRow;
  };
  
  // Notification Functions
  get_user_notifications: {
    Args: { 
      user_id: string; 
      unread_only?: boolean;
      limit?: number;
      offset?: number;
    };
    Returns: NotificationRow[];
  };
  
  mark_notification_as_read: {
    Args: { notification_id: string };
    Returns: void;
  };
  
  // Leaderboard Functions
  get_leaderboard: {
    Args: { 
      exam_type?: string; 
      limit?: number; 
      offset?: number;
    };
    Returns: LeaderboardRow[];
  };
  
  update_leaderboard: {
    Args: { user_id: string; score: number };
    Returns: void;
  };
}

// Database Views (will be implemented when Supabase schema is created)
export interface DatabaseViews {
  user_leaderboard_view: {
    Row: {
      user_id: string;
      name: string;
      avatar: string;
      score: number;
      rank: number;
      weekly_progress: number;
      level: number;
      exam_type: string;
      updated_at: string;
    };
  };
  
  user_achievements_view: {
    Row: {
      user_id: string;
      achievement_id: string;
      name: string;
      description: string;
      icon: string;
      category: string;
      is_unlocked: boolean;
      unlocked_at: string | null;
    };
  };
  
  study_progress_view: {
    Row: {
      user_id: string;
      subject_id: string;
      subject_name: string;
      total_questions: number;
      correct_answers: number;
      accuracy: number;
      study_time: number;
      progress: number;
    };
  };
  
  weekly_stats_view: {
    Row: {
      user_id: string;
      week: number;
      year: number;
      total_study_time: number;
      total_questions: number;
      average_accuracy: number;
      subjects: any[];
    };
  };
}

// Database Enums
export interface DatabaseEnums {
  exam_type: 'TYT' | 'AYT' | 'YDS' | 'LGS';
  difficulty_level: 'easy' | 'medium' | 'hard';
  subscription_plan: 'free' | 'standard' | 'premium';
  message_type: 'text' | 'image' | 'question';
  notification_type: 'study_reminder' | 'achievement' | 'goal_completed' | 'streak_warning' | 'general';
  achievement_category: 'study' | 'streak' | 'accuracy' | 'speed' | 'social';
  pomodoro_type: 'work' | 'break';
  study_priority: 'high' | 'medium' | 'low';
  theme_mode: 'light' | 'dark' | 'system';
  language_code: 'tr' | 'en';
}

// Database Constraints
export interface DatabaseConstraints {
  users: {
    email_unique: 'users_email_key';
    username_unique: 'users_username_key';
  };
  user_stats: {
    user_date_unique: 'user_stats_user_id_date_key';
  };
  leaderboard: {
    user_exam_unique: 'leaderboard_user_id_exam_type_key';
  };
  achievements: {
    user_achievement_unique: 'user_achievements_user_id_achievement_id_key';
  };
  pomodoro_sessions: {
    user_session_unique: 'pomodoro_sessions_user_id_started_at_key';
  };
  test_attempts: {
    user_test_unique: 'test_attempts_user_id_test_id_key';
  };
  chat_sessions: {
    user_title_unique: 'chat_sessions_user_id_title_key';
  };
  notifications: {
    user_type_unique: 'notifications_user_id_type_key';
  };
}

// Database Indexes
export interface DatabaseIndexes {
  users: [
    'idx_users_email',
    'idx_users_exam_type',
    'idx_users_created_at'
  ];
  user_stats: [
    'idx_user_stats_user_id',
    'idx_user_stats_date',
    'idx_user_stats_user_id_date'
  ];
  leaderboard: [
    'idx_leaderboard_exam_type',
    'idx_leaderboard_score',
    'idx_leaderboard_rank'
  ];
  achievements: [
    'idx_achievements_category',
    'idx_achievements_user_id',
    'idx_achievements_unlocked'
  ];
  pomodoro_sessions: [
    'idx_pomodoro_sessions_user_id',
    'idx_pomodoro_sessions_started_at',
    'idx_pomodoro_sessions_type'
  ];
  tests: [
    'idx_tests_subject',
    'idx_tests_exam_type',
    'idx_tests_difficulty',
    'idx_tests_created_at'
  ];
  test_attempts: [
    'idx_test_attempts_user_id',
    'idx_test_attempts_test_id',
    'idx_test_attempts_completed_at'
  ];
  chat_sessions: [
    'idx_chat_sessions_user_id',
    'idx_chat_sessions_created_at',
    'idx_chat_sessions_is_active'
  ];
  notifications: [
    'idx_notifications_user_id',
    'idx_notifications_type',
    'idx_notifications_created_at',
    'idx_notifications_is_read'
  ];
}

// Database Triggers
export interface DatabaseTriggers {
  update_user_stats_trigger: {
    table: 'user_stats';
    action: 'INSERT' | 'UPDATE';
    function: 'update_user_leaderboard';
  };
  update_leaderboard_trigger: {
    table: 'leaderboard';
    action: 'INSERT' | 'UPDATE';
    function: 'recalculate_leaderboard_ranks';
  };
  check_achievements_trigger: {
    table: 'user_stats';
    action: 'INSERT' | 'UPDATE';
    function: 'check_user_achievements';
  };
  send_notification_trigger: {
    table: 'achievements';
    action: 'INSERT';
    function: 'send_achievement_notification';
  };
}

// Database Policies (RLS)
export interface DatabasePolicies {
  users: {
    select: 'users can view their own profile';
    update: 'users can update their own profile';
    delete: 'users can delete their own account';
  };
  user_stats: {
    select: 'users can view their own stats';
    insert: 'users can insert their own stats';
    update: 'users can update their own stats';
  };
  leaderboard: {
    select: 'all users can view leaderboard';
    insert: 'system can insert leaderboard entries';
    update: 'system can update leaderboard entries';
  };
  achievements: {
    select: 'users can view all achievements';
    insert: 'system can insert achievements';
    update: 'system can update achievements';
  };
  tests: {
    select: 'all users can view tests';
    insert: 'admins can insert tests';
    update: 'admins can update tests';
  };
  test_attempts: {
    select: 'users can view their own attempts';
    insert: 'users can insert their own attempts';
    update: 'users can update their own attempts';
  };
  chat_sessions: {
    select: 'users can view their own sessions';
    insert: 'users can create their own sessions';
    update: 'users can update their own sessions';
    delete: 'users can delete their own sessions';
  };
  notifications: {
    select: 'users can view their own notifications';
    insert: 'system can insert notifications';
    update: 'users can update their own notifications';
  };
  test_sessions: {
    select: 'users can view their own test sessions';
    insert: 'users can create their own test sessions';
    update: 'users can update their own test sessions';
    delete: 'users can delete their own test sessions';
  };
  deneme_sessions: {
    select: 'users can view their own deneme sessions';
    insert: 'users can create their own deneme sessions';
    update: 'users can update their own deneme sessions';
    delete: 'users can delete their own deneme sessions';
  };
  subjects: {
    select: 'authenticated users can view subjects';
    insert: 'admin can insert subjects';
    update: 'admin can update subjects';
  };
  topics: {
    select: 'authenticated users can view topics';
    insert: 'admin can insert topics';
    update: 'admin can update topics';
  };
}
