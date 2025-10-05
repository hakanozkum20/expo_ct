import { supabase } from '@infra/supabase/supabase';

// Not: Uygulama genelinde tek bir Supabase client kullanılır (Expo + PKCE + AsyncStorage)
// Bu dosya, merkezi client'ı yeniden kullanır.

// Database tabloları için yardımcı fonksiyonlar
export const db = {
  // Kullanıcı işlemleri
  users: supabase.from('users'),
  
  // Onboarding işlemleri
  onboarding: supabase.from('onboarding_data'),
  
  // İstatistik işlemleri
  userStats: supabase.from('user_stats'),
  
  // Liderlik tablosu
  leaderboard: supabase.from('leaderboard'),
  
  // Rozet ve başarılar
  achievements: supabase.from('achievements'),
  badges: supabase.from('badges'),
  userBadges: supabase.from('user_badges'),
  
  // Pomodoro
  pomodoroSessions: supabase.from('pomodoro_sessions'),
  
  // Test ve denemeler
  tests: supabase.from('tests'),
  testAttempts: supabase.from('test_attempts'),
  
  // Chat
  chatSessions: supabase.from('chat_sessions'),
  
  // Bildirimler
  notifications: supabase.from('notifications'),
};

// Real-time subscription yardımcıları
export const subscribeToTable = (table: string, callback: (payload: any) => void) => {
  return supabase
    .channel(`${table}_changes`)
    .on('postgres_changes', { event: '*', schema: 'public', table }, callback)
    .subscribe();
};

// Auth yardımcıları
export const auth = {
  signUp: (email: string, password: string, metadata?: any) => 
    supabase.auth.signUp({ email, password, options: { data: metadata } }),
  
  signIn: (email: string, password: string) => 
    supabase.auth.signInWithPassword({ email, password }),
  
  signOut: () => supabase.auth.signOut(),
  
  getCurrentUser: () => supabase.auth.getUser(),
  
  onAuthStateChange: (callback: (event: string, session: any) => void) =>
    supabase.auth.onAuthStateChange(callback),
};

// Storage yardımcıları
export const storage = {
  uploadFile: (bucket: string, path: string, file: File | Blob) =>
    supabase.storage.from(bucket).upload(path, file),
  
  downloadFile: (bucket: string, path: string) =>
    supabase.storage.from(bucket).download(path),
  
  getPublicUrl: (bucket: string, path: string) =>
    supabase.storage.from(bucket).getPublicUrl(path),
  
  deleteFile: (bucket: string, path: string) =>
    supabase.storage.from(bucket).remove([path]),
};

// Error handling yardımcısı
export const handleSupabaseError = (error: any): string => {
  if (error?.message) {
    return error.message;
  }
  
  if (error?.details) {
    return error.details;
  }
  
  if (typeof error === 'string') {
    return error;
  }
  
  return 'Bilinmeyen bir hata oluştu';
};

// Database bağlantı durumu kontrolü
export const checkConnection = async (): Promise<boolean> => {
  try {
    const { data, error } = await supabase.from('users').select('count').limit(1);
    return !error;
  } catch {
    return false;
  }
};
