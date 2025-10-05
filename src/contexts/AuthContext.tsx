import { User } from '@/types';
import { generateDefaultAvatarUrl } from '@/utils/avatarUtils';
import { supabase } from '@infra/supabase/supabase';
import * as AuthSession from 'expo-auth-session';
import * as WebBrowser from 'expo-web-browser';
import React, { createContext, ReactNode, useContext, useEffect, useState } from 'react';

// WebBrowser'ı auth session için yapılandır
WebBrowser.maybeCompleteAuthSession();

export type UserRole = 'student' | 'parent';

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  loginWithGoogle: () => Promise<void>;
  logout: () => void;
  register: (email: string, password: string, name: string) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Auth durumunu kontrol et
  useEffect(() => {
    let isMounted = true;

    // İlk yükleme
    const checkAuth = async () => {
      try {
        const { data } = await supabase.auth.getUser();
        if (isMounted) {
          if (data.user) {
            setUser(mapSupabaseUserToUser(data.user));
          }
          setIsLoading(false);
        }
      } catch (error) {
        if (isMounted) {
          console.error('Auth check failed:', error);
          setIsLoading(false);
        }
      }
    };

    checkAuth();

    // Auth değişikliklerini dinle
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (event, session) => {
        if (!isMounted) return;
        
        if (session?.user) {
          setUser(mapSupabaseUserToUser(session.user));
        } else {
          setUser(null);
        }
        setIsLoading(false);
      }
    );

    return () => {
      isMounted = false;
      subscription.unsubscribe();
    };
  }, []);

  const login = async (email: string, password: string) => {
    setIsLoading(true);
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      
      if (error) {
        console.error('Login error:', error.message);
        throw new Error(error.message);
      }
      
      if (!data.user) {
        throw new Error('Giriş başarısız');
      }
      
    } catch (error) {
      console.error('Login failed:', error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const loginWithGoogle = async () => {
    setIsLoading(true);
    try {
      // Supabase OAuth'u basit şekilde kullan (PKCE + deep link)
      const redirectUri = AuthSession.makeRedirectUri({
        scheme: 'coachexpo',
        path: 'auth-callback',
      });

      const { data, error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: redirectUri,
          skipBrowserRedirect: true,
          queryParams: {
            access_type: 'offline',
            prompt: 'consent',
          },
        },
      });

      if (error) {
        console.error('OAuth error:', error);
        throw new Error(error.message);
      }

      if (!data?.url) {
        throw new Error('OAuth URL alınamadı');
      }

      const authResult = await WebBrowser.openAuthSessionAsync(
        data.url,
        redirectUri,
        {
          showInRecents: true,
          preferEphemeralSession: false,
        }
      );

      if (authResult.type === 'cancel') {
        throw new Error('Giriş iptal edildi');
      }

      // PKCE akışında: callback URL'indeki code'u Supabase'e takas ettir
      if (authResult.type === 'success' && authResult.url) {
        try {
          const url = new URL(authResult.url);
          const code = url.searchParams.get('code');
          if (code) {
            const { data: exchangeData, error: exchangeError } = await supabase.auth.exchangeCodeForSession({ code });
            if (exchangeError) {
              console.error('Code exchange error:', exchangeError);
              throw new Error('Oturum kurulamadı');
            }
            if (exchangeData?.session?.user) {
              // onAuthStateChange yine tetiklenecek; burada ek işlem gerekmiyor
            }
          }
        } catch (e) {
          console.error('Exchange handling failed:', e);
          throw e;
        }
      }

      // Not: Session deep link ile otomatik ayarlanır, onAuthStateChange tetiklenir
    } catch (error) {
      console.error('Google login failed:', error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const register = async (email: string, password: string, name: string) => {
    setIsLoading(true);
    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            full_name: name,
          },
        },
      });
      
      if (error) {
        console.error('Register error:', error.message);
        throw new Error(error.message);
      }
      
      if (!data.user) {
        throw new Error('Kayıt başarısız');
      }
      
    } catch (error) {
      console.error('Register failed:', error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = async () => {
    try {
      await supabase.auth.signOut();
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  // Gereksiz fonksiyonlar kaldırıldı - sadece temel auth işlemleri

  // Supabase kullanıcı bilgisini app User tipine çevirir
  const mapSupabaseUserToUser = (sbUser: any): User => {
    const email = sbUser.email as string;
    const displayName = sbUser.user_metadata?.full_name || 
      sbUser.user_metadata?.name || 
      email?.split('@')[0] || 
      'Kullanıcı';
    const googleAvatar = sbUser.user_metadata?.avatar_url || sbUser.user_metadata?.picture;
    const avatar = googleAvatar || generateDefaultAvatarUrl(displayName);
    
    return {
      id: sbUser.id,
      email,
      name: displayName,
      avatar,
      avatarSource: googleAvatar ? 'google' : 'default',
      googleId: sbUser.user_metadata?.sub,
      examType: 'TYT',
      isParentAccount: false,
      studyStreak: 0,
      totalStudyTime: 0,
      totalQuestionsSolved: 0,
      averageAccuracy: 0,
      level: 1,
      xp: 0,
      createdAt: new Date(),
      updatedAt: new Date(),
    } as User;
  };

  const value: AuthContextType = {
    user,
    isLoading,
    isAuthenticated: !!user,
    login,
    loginWithGoogle,
    logout,
    register,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

