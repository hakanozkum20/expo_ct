-- CoachTale Database Schema
-- Supabase PostgreSQL Schema

-- Custom Users Table (extends auth.users)
CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email VARCHAR(255) NOT NULL UNIQUE,
  name VARCHAR(255) NOT NULL,
  avatar TEXT,
  avatar_source VARCHAR(20) NOT NULL DEFAULT 'default' CHECK (avatar_source IN ('google', 'default', 'custom')),
  google_id VARCHAR(255) UNIQUE,
  exam_type VARCHAR(10) NOT NULL DEFAULT 'TYT' CHECK (exam_type IN ('TYT', 'AYT', 'LGS', 'YDS')),
  subscription_plan JSONB NOT NULL DEFAULT '{"id": "free", "name": "Ücretsiz", "price": 0, "currency": "USD", "description": "Temel özelliklerle başlayın", "features": {"weeklyChatLimit": 5, "chatTokenLimit": 1000, "weeklyStudyPlanLimit": 1, "studyPlanRevisions": 0, "testUploadLimit": "unlimited", "denemeUploadLimit": "unlimited", "weeklyCameraQuestionLimit": 5, "useAdvancedModel": false, "fallbackToBasicModel": false}}',
  parent_email VARCHAR(255),
  is_parent_account BOOLEAN NOT NULL DEFAULT false,
  study_streak INTEGER NOT NULL DEFAULT 0,
  total_study_time INTEGER NOT NULL DEFAULT 0,
  total_questions_solved INTEGER NOT NULL DEFAULT 0,
  average_accuracy DECIMAL(5,2) NOT NULL DEFAULT 0.0,
  level INTEGER NOT NULL DEFAULT 1,
  xp INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- User Subscriptions Table
CREATE TABLE IF NOT EXISTS user_subscriptions (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  plan_id VARCHAR(20) NOT NULL CHECK (plan_id IN ('free', 'standard', 'premium')),
  status VARCHAR(20) NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'cancelled', 'expired', 'past_due')),
  billing_cycle VARCHAR(10) NOT NULL DEFAULT 'monthly' CHECK (billing_cycle IN ('monthly', 'yearly')),
  start_date TIMESTAMP WITH TIME ZONE NOT NULL,
  end_date TIMESTAMP WITH TIME ZONE NOT NULL,
  next_billing_date TIMESTAMP WITH TIME ZONE,
  stripe_subscription_id VARCHAR(255) UNIQUE,
  stripe_customer_id VARCHAR(255),
  is_trial BOOLEAN NOT NULL DEFAULT false,
  trial_ends_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Usage Tracking Table
CREATE TABLE IF NOT EXISTS usage_tracking (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  week_start TIMESTAMP WITH TIME ZONE NOT NULL,
  week_end TIMESTAMP WITH TIME ZONE NOT NULL,
  
  -- Chat kullanımı
  chat_messages_used INTEGER NOT NULL DEFAULT 0,
  chat_tokens_used INTEGER NOT NULL DEFAULT 0,
  
  -- Çalışma programı kullanımı
  study_plans_generated INTEGER NOT NULL DEFAULT 0,
  study_plan_revisions_used INTEGER NOT NULL DEFAULT 0,
  
  -- Test/Deneme kullanımı
  tests_uploaded INTEGER NOT NULL DEFAULT 0,
  denemes_uploaded INTEGER NOT NULL DEFAULT 0,
  
  -- Kamera kullanımı
  camera_questions_used INTEGER NOT NULL DEFAULT 0,
  
  -- AI model kullanımı
  advanced_model_calls INTEGER NOT NULL DEFAULT 0,
  basic_model_calls INTEGER NOT NULL DEFAULT 0,
  
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  
  -- Haftalık kullanım takibi için unique constraint
  UNIQUE(user_id, week_start)
);

-- Onboarding Data Table
CREATE TABLE IF NOT EXISTS onboarding_data (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  exam_type VARCHAR(10) NOT NULL CHECK (exam_type IN ('TYT', 'AYT', 'LGS', 'YDS')),
  strong_subjects TEXT[] NOT NULL DEFAULT '{}',
  weak_subjects TEXT[] NOT NULL DEFAULT '{}',
  strong_subject_topics JSONB NOT NULL DEFAULT '{}',
  weak_subject_topics JSONB NOT NULL DEFAULT '{}',
  personality_answers JSONB NOT NULL DEFAULT '{}',
  parent_email VARCHAR(255),
  parent_name VARCHAR(255),
  is_completed BOOLEAN NOT NULL DEFAULT false,
  completed_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Indexes for better performance
CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
CREATE INDEX IF NOT EXISTS idx_users_google_id ON users(google_id);
CREATE INDEX IF NOT EXISTS idx_users_exam_type ON users(exam_type);
CREATE INDEX IF NOT EXISTS idx_users_level ON users(level);

CREATE INDEX IF NOT EXISTS idx_user_subscriptions_user_id ON user_subscriptions(user_id);
CREATE INDEX IF NOT EXISTS idx_user_subscriptions_plan_id ON user_subscriptions(plan_id);
CREATE INDEX IF NOT EXISTS idx_user_subscriptions_status ON user_subscriptions(status);
CREATE INDEX IF NOT EXISTS idx_user_subscriptions_stripe_id ON user_subscriptions(stripe_subscription_id);

CREATE INDEX IF NOT EXISTS idx_usage_tracking_user_id ON usage_tracking(user_id);
CREATE INDEX IF NOT EXISTS idx_usage_tracking_week_start ON usage_tracking(week_start);
CREATE INDEX IF NOT EXISTS idx_usage_tracking_week_end ON usage_tracking(week_end);
CREATE INDEX IF NOT EXISTS idx_usage_tracking_user_week ON usage_tracking(user_id, week_start);

CREATE INDEX IF NOT EXISTS idx_onboarding_data_user_id ON onboarding_data(user_id);
CREATE INDEX IF NOT EXISTS idx_onboarding_data_exam_type ON onboarding_data(exam_type);
CREATE INDEX IF NOT EXISTS idx_onboarding_data_is_completed ON onboarding_data(is_completed);

-- RLS (Row Level Security) Policies
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_subscriptions ENABLE ROW LEVEL SECURITY;
ALTER TABLE usage_tracking ENABLE ROW LEVEL SECURITY;
ALTER TABLE onboarding_data ENABLE ROW LEVEL SECURITY;

-- Users table policies
CREATE POLICY "Users can view own profile" ON users
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update own profile" ON users
  FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Users can insert own profile" ON users
  FOR INSERT WITH CHECK (auth.uid() = id);

-- User subscriptions table policies
CREATE POLICY "Users can view own subscriptions" ON user_subscriptions
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can update own subscriptions" ON user_subscriptions
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own subscriptions" ON user_subscriptions
  FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Usage tracking table policies
CREATE POLICY "Users can view own usage tracking" ON usage_tracking
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can update own usage tracking" ON usage_tracking
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own usage tracking" ON usage_tracking
  FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Users can only access their own onboarding data
CREATE POLICY "Users can view own onboarding data" ON onboarding_data
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own onboarding data" ON onboarding_data
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own onboarding data" ON onboarding_data
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own onboarding data" ON onboarding_data
  FOR DELETE USING (auth.uid() = user_id);

-- Function to automatically update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ language 'plpgsql';

-- Trigger to automatically update updated_at
CREATE TRIGGER update_onboarding_data_updated_at
  BEFORE UPDATE ON onboarding_data
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- AI Chat Sessions Table (for storing AI conversations)
CREATE TABLE IF NOT EXISTS ai_chat_sessions (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  session_name VARCHAR(255) NOT NULL,
  personality_context JSONB NOT NULL DEFAULT '{}',
  conversation_history JSONB NOT NULL DEFAULT '[]',
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- AI Chat Messages Table
CREATE TABLE IF NOT EXISTS ai_chat_messages (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  session_id UUID NOT NULL REFERENCES ai_chat_sessions(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  content TEXT NOT NULL,
  is_user BOOLEAN NOT NULL,
  message_type VARCHAR(20) NOT NULL DEFAULT 'text' CHECK (message_type IN ('text', 'image', 'question')),
  ai_response_metadata JSONB DEFAULT '{}',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Study Plans Table (AI generated personalized study plans)
CREATE TABLE IF NOT EXISTS study_plans (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  plan_name VARCHAR(255) NOT NULL,
  exam_type VARCHAR(10) NOT NULL CHECK (exam_type IN ('TYT', 'AYT', 'LGS', 'YDS')),
  weekly_plan JSONB NOT NULL DEFAULT '{}',
  personality_factors JSONB NOT NULL DEFAULT '{}',
  recommendations JSONB NOT NULL DEFAULT '[]',
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- User Performance Analytics Table
CREATE TABLE IF NOT EXISTS user_performance_analytics (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  date DATE NOT NULL,
  questions_solved INTEGER NOT NULL DEFAULT 0,
  study_time_minutes INTEGER NOT NULL DEFAULT 0,
  accuracy_percentage DECIMAL(5,2) NOT NULL DEFAULT 0,
  subjects_performance JSONB NOT NULL DEFAULT '{}',
  ai_insights JSONB NOT NULL DEFAULT '{}',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- AI Recommendations Table
CREATE TABLE IF NOT EXISTS ai_recommendations (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  recommendation_type VARCHAR(50) NOT NULL,
  title VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  priority VARCHAR(10) NOT NULL DEFAULT 'medium' CHECK (priority IN ('low', 'medium', 'high')),
  is_implemented BOOLEAN NOT NULL DEFAULT false,
  ai_confidence DECIMAL(3,2) NOT NULL DEFAULT 0.5,
  metadata JSONB DEFAULT '{}',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  implemented_at TIMESTAMP WITH TIME ZONE
);

-- Indexes for AI-related tables
CREATE INDEX IF NOT EXISTS idx_ai_chat_sessions_user_id ON ai_chat_sessions(user_id);
CREATE INDEX IF NOT EXISTS idx_ai_chat_messages_session_id ON ai_chat_messages(session_id);
CREATE INDEX IF NOT EXISTS idx_ai_chat_messages_user_id ON ai_chat_messages(user_id);
CREATE INDEX IF NOT EXISTS idx_study_plans_user_id ON study_plans(user_id);
CREATE INDEX IF NOT EXISTS idx_user_performance_analytics_user_id ON user_performance_analytics(user_id);
CREATE INDEX IF NOT EXISTS idx_user_performance_analytics_date ON user_performance_analytics(date);
CREATE INDEX IF NOT EXISTS idx_ai_recommendations_user_id ON ai_recommendations(user_id);

-- RLS Policies for AI tables
ALTER TABLE ai_chat_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE ai_chat_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE study_plans ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_performance_analytics ENABLE ROW LEVEL SECURITY;
ALTER TABLE ai_recommendations ENABLE ROW LEVEL SECURITY;

-- AI Chat Sessions Policies
CREATE POLICY "Users can view own AI chat sessions" ON ai_chat_sessions
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own AI chat sessions" ON ai_chat_sessions
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own AI chat sessions" ON ai_chat_sessions
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own AI chat sessions" ON ai_chat_sessions
  FOR DELETE USING (auth.uid() = user_id);

-- AI Chat Messages Policies
CREATE POLICY "Users can view own AI chat messages" ON ai_chat_messages
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own AI chat messages" ON ai_chat_messages
  FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Study Plans Policies
CREATE POLICY "Users can view own study plans" ON study_plans
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own study plans" ON study_plans
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own study plans" ON study_plans
  FOR UPDATE USING (auth.uid() = user_id);

-- Performance Analytics Policies
CREATE POLICY "Users can view own performance analytics" ON user_performance_analytics
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own performance analytics" ON user_performance_analytics
  FOR INSERT WITH CHECK (auth.uid() = user_id);

-- AI Recommendations Policies
CREATE POLICY "Users can view own AI recommendations" ON ai_recommendations
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own AI recommendations" ON ai_recommendations
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own AI recommendations" ON ai_recommendations
  FOR UPDATE USING (auth.uid() = user_id);

-- Views for easier querying
CREATE OR REPLACE VIEW user_onboarding_summary AS
SELECT 
  od.user_id,
  od.exam_type,
  od.strong_subjects,
  od.weak_subjects,
  od.personality_answers,
  od.is_completed,
  od.completed_at,
  u.name as user_name,
  u.email as user_email
FROM onboarding_data od
JOIN auth.users u ON od.user_id = u.id;

CREATE OR REPLACE VIEW user_ai_insights AS
SELECT 
  u.id as user_id,
  u.name as user_name,
  od.exam_type,
  od.personality_answers,
  sp.plan_name as current_study_plan,
  COUNT(acm.id) as total_chat_messages,
  AVG(upa.accuracy_percentage) as avg_accuracy,
  SUM(upa.study_time_minutes) as total_study_time
FROM auth.users u
LEFT JOIN onboarding_data od ON u.id = od.user_id
LEFT JOIN study_plans sp ON u.id = sp.user_id AND sp.is_active = true
LEFT JOIN ai_chat_sessions acs ON u.id = acs.user_id
LEFT JOIN ai_chat_messages acm ON acs.id = acm.session_id
LEFT JOIN user_performance_analytics upa ON u.id = upa.user_id
GROUP BY u.id, u.name, od.exam_type, od.personality_answers, sp.plan_name;

-- Functions for AI integration
CREATE OR REPLACE FUNCTION get_user_personality_profile(user_uuid UUID)
RETURNS JSONB AS $$
BEGIN
  RETURN (
    SELECT personality_answers 
    FROM onboarding_data 
    WHERE user_id = user_uuid 
    AND is_completed = true
  );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE OR REPLACE FUNCTION get_user_study_preferences(user_uuid UUID)
RETURNS JSONB AS $$
BEGIN
  RETURN (
    SELECT jsonb_build_object(
      'exam_type', exam_type,
      'strong_subjects', strong_subjects,
      'weak_subjects', weak_subjects,
      'strong_topics', strong_subject_topics,
      'weak_topics', weak_subject_topics
    )
    FROM onboarding_data 
    WHERE user_id = user_uuid 
    AND is_completed = true
  );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Grant necessary permissions
GRANT USAGE ON SCHEMA public TO authenticated;
GRANT ALL ON ALL TABLES IN SCHEMA public TO authenticated;
GRANT ALL ON ALL SEQUENCES IN SCHEMA public TO authenticated;
GRANT EXECUTE ON ALL FUNCTIONS IN SCHEMA public TO authenticated;
