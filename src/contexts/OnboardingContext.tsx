import OnboardingModal from '@/components/OnboardingModal';
import { useAuth } from '@/contexts/AuthContext';
import { useTheme } from '@/contexts/ThemeContext';
import { OnboardingData } from '@/types';
import { container } from '@core/di/container';
import React, { createContext, useContext, useEffect, useState } from 'react';
import { ActivityIndicator, Text, View } from 'react-native';

// AsyncStorage kullanmıyoruz, direkt Supabase kullanıyoruz

// OnboardingData interface'i artık types/index.ts'den import ediliyor

interface OnboardingContextType {
  isOnboardingCompleted: boolean;
  onboardingData: OnboardingData | null;
  completeOnboarding: (
    data: Omit<OnboardingData, 'id' | 'userId' | 'createdAt' | 'updatedAt'>
  ) => Promise<void>;
  resetOnboarding: () => Promise<void>;
  isLoading: boolean;
}

const OnboardingContext = createContext<OnboardingContextType | undefined>(undefined);

export const useOnboarding = () => {
  const context = useContext(OnboardingContext);
  if (!context) {
    throw new Error('useOnboarding must be used within an OnboardingProvider');
  }
  return context;
};

interface OnboardingProviderProps {
  children: React.ReactNode;
}

export const OnboardingProvider: React.FC<OnboardingProviderProps> = ({ children }) => {
  const { user, isAuthenticated, isLoading: authLoading } = useAuth();
  const { theme } = useTheme();
  const [isOnboardingCompleted, setIsOnboardingCompleted] = useState(false);
  const [onboardingData, setOnboardingData] = useState<OnboardingData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [showOnboardingModal, setShowOnboardingModal] = useState(false);

  useEffect(() => {
    if (authLoading) return;

    if (!isAuthenticated || !user) {
      setIsOnboardingCompleted(false);
      setIsLoading(false);
      return;
    }

    checkOnboardingStatus();
  }, [isAuthenticated, user, authLoading]);

  // Onboarding modal'ını göster/gizle
  useEffect(() => {
    if (isAuthenticated && !authLoading && !isLoading && !isOnboardingCompleted) {
      setShowOnboardingModal(true);
    } else {
      setShowOnboardingModal(false);
    }
  }, [isAuthenticated, authLoading, isLoading, isOnboardingCompleted]);

  const checkOnboardingStatus = async () => {
    if (!user) return;
    
    setIsLoading(true);
    
    try {
      const remote = await container.onboardingRepository.getByUserId(user.id);
      if (remote) {
        setOnboardingData(remote as any);
        setIsOnboardingCompleted(true);
      } else {
        setIsOnboardingCompleted(false);
      }
    } catch (error) {
      console.error('Error checking onboarding status:', error);
      setIsOnboardingCompleted(false);
    } finally {
      setIsLoading(false);
    }
  };

  const completeOnboarding = async (data: Omit<OnboardingData, 'id' | 'userId' | 'createdAt' | 'updatedAt'>) => {
    if (!user) {
      throw new Error('User must be authenticated to complete onboarding');
    }
    
    try {
      const saved = await container.onboardingRepository.save({
        id: 'onboarding_' + user.id + '_' + Date.now(),
        userId: user.id,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        ...data,
      } as any);
      
      setOnboardingData(saved as any);
      setIsOnboardingCompleted(true);
      setShowOnboardingModal(false);
    } catch (error) {
      console.error('Error completing onboarding:', error);
      throw error;
    }
  };

  const resetOnboarding = async () => {
    setOnboardingData(null);
    setIsOnboardingCompleted(false);
  };

  const handleOnboardingComplete = async (data: any) => {
    try {
      await completeOnboarding(data);
    } catch (error) {
      console.error('Error completing onboarding:', error);
    }
  };

  const value: OnboardingContextType = {
    isOnboardingCompleted,
    onboardingData,
    completeOnboarding,
    resetOnboarding,
    isLoading,
  };

  // Onboarding yükleniyor
  if (isLoading) {
    return (
      <View 
        className="flex-1 justify-center items-center"
        style={{ backgroundColor: theme.colors.background }}
      >
        <ActivityIndicator size="large" color={theme.colors.primary} />
        <Text 
          className="text-lg font-medium mt-4"
          style={{ color: theme.colors.text }}
        >
          Profil kontrol ediliyor...
        </Text>
      </View>
    );
  }

  return (
    <OnboardingContext.Provider value={value}>
      {children}
      <OnboardingModal
        visible={showOnboardingModal}
        onComplete={handleOnboardingComplete}
      />
    </OnboardingContext.Provider>
  );
};
