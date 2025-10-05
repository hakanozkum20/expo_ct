-- Auth to Users Table Trigger
-- Bu trigger auth.users'a yeni kullanıcı eklendiğinde otomatik olarak users tablosuna da ekler

-- Function to handle new user creation
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.users (
    id,
    email,
    name,
    avatar,
    avatar_source,
    google_id,
    exam_type,
    subscription_plan,
    is_parent_account,
    study_streak,
    total_study_time,
    total_questions_solved,
    average_accuracy,
    level,
    xp,
    created_at,
    updated_at
  ) VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'name', NEW.email),
    COALESCE(NEW.raw_user_meta_data->>'avatar_url', ''),
    CASE 
      WHEN NEW.raw_user_meta_data->>'avatar_url' IS NOT NULL THEN 'google'
      ELSE 'default'
    END,
    NEW.raw_user_meta_data->>'sub',
    COALESCE(NEW.raw_user_meta_data->>'exam_type', 'TYT'),
    '{"id": "free", "name": "Ücretsiz", "price": 0, "currency": "USD", "description": "Temel özelliklerle başlayın", "features": {"weeklyChatLimit": 5, "chatTokenLimit": 1000, "weeklyStudyPlanLimit": 1, "studyPlanRevisions": 0, "testUploadLimit": "unlimited", "denemeUploadLimit": "unlimited", "weeklyCameraQuestionLimit": 5, "useAdvancedModel": false, "fallbackToBasicModel": false}}',
    COALESCE((NEW.raw_user_meta_data->>'is_parent_account')::boolean, false),
    0,
    0,
    0,
    0.0,
    1,
    0,
    NOW(),
    NOW()
  );
  
  -- Default subscription plan oluştur
  INSERT INTO public.user_subscriptions (
    user_id,
    plan_id,
    status,
    billing_cycle,
    start_date,
    end_date,
    is_trial,
    created_at,
    updated_at
  ) VALUES (
    NEW.id,
    'free',
    'active',
    'monthly',
    NOW(),
    NOW() + INTERVAL '1 year', -- Free plan süresiz
    false,
    NOW(),
    NOW()
  );
  
  -- Default usage tracking oluştur
  INSERT INTO public.usage_tracking (
    user_id,
    week_start,
    week_end,
    created_at,
    updated_at
  ) VALUES (
    NEW.id,
    DATE_TRUNC('week', NOW()),
    DATE_TRUNC('week', NOW()) + INTERVAL '1 week' - INTERVAL '1 day',
    NOW(),
    NOW()
  );
  
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger to automatically create user record
CREATE OR REPLACE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION handle_new_user();

-- Function to handle user updates
CREATE OR REPLACE FUNCTION handle_user_update()
RETURNS TRIGGER AS $$
BEGIN
  UPDATE public.users SET
    email = NEW.email,
    name = COALESCE(NEW.raw_user_meta_data->>'name', NEW.email),
    avatar = COALESCE(NEW.raw_user_meta_data->>'avatar_url', ''),
    avatar_source = CASE 
      WHEN NEW.raw_user_meta_data->>'avatar_url' IS NOT NULL THEN 'google'
      ELSE 'default'
    END,
    google_id = NEW.raw_user_meta_data->>'sub',
    updated_at = NOW()
  WHERE id = NEW.id;
  
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger to handle user updates
CREATE OR REPLACE TRIGGER on_auth_user_updated
  AFTER UPDATE ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION handle_user_update();

-- Function to handle user deletion
CREATE OR REPLACE FUNCTION handle_user_delete()
RETURNS TRIGGER AS $$
BEGIN
  -- CASCADE ile otomatik silinecek, ama manuel de silebiliriz
  DELETE FROM public.users WHERE id = OLD.id;
  RETURN OLD;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger to handle user deletion
CREATE OR REPLACE TRIGGER on_auth_user_deleted
  AFTER DELETE ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION handle_user_delete();
