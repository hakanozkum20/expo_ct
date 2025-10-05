import { Theme } from '@/types';

// CoachTale Tema Renkleri
export const lightTheme: Theme = {
  colors: {
    primary: '#3B82F6', // Mavi
    secondary: '#8B5CF6', // Mor
    background: '#FFFFFF',
    surface: '#F8FAFC',
    text: '#1E293B',
    textSecondary: '#64748B',
    textMuted: '#94A3B8',
    border: '#E2E8F0',
    error: '#EF4444',
    success: '#10B981',
    warning: '#F59E0B',
    // Yeni renkler
    cardBackground: '#FFFFFF',
    inputBackground: '#F8FAFC',
    gradientStart: '#3B82F6',
    gradientEnd: '#8B5CF6',
    accent: '#F59E0B',
    icon: '#64748B',
    iconActive: '#3B82F6',
    iconInactive: '#94A3B8',
    shadow: '#000000',
  },
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
  },
  typography: {
    h1: {
      fontSize: 32,
      fontWeight: 'bold',
      lineHeight: 40,
    },
    h2: {
      fontSize: 24,
      fontWeight: 'bold',
      lineHeight: 32,
    },
    h3: {
      fontSize: 20,
      fontWeight: '600',
      lineHeight: 28,
    },
    body: {
      fontSize: 16,
      fontWeight: 'normal',
      lineHeight: 24,
    },
    caption: {
      fontSize: 14,
      fontWeight: 'normal',
      lineHeight: 20,
    },
  },
};

export const darkTheme: Theme = {
  colors: {
    primary: '#60A5FA', // Açık Mavi
    secondary: '#A78BFA', // Açık Mor
    background: '#0A0E1A', // Çok koyu mavi/siyah - görüntüdeki gibi
    surface: '#1E293B',
    text: '#F1F5F9',
    textSecondary: '#94A3B8',
    textMuted: '#64748B',
    border: '#334155',
    error: '#F87171',
    success: '#34D399',
    warning: '#FBBF24',
    // Yeni renkler
    cardBackground: '#1A1F2E', // Biraz daha açık kart rengi
    inputBackground: '#0F172A',
    gradientStart: '#3B82F6',
    gradientEnd: '#8B5CF6',
    accent: '#F59E0B',
    icon: '#94A3B8',
    iconActive: '#60A5FA',
    iconInactive: '#64748B',
    shadow: '#000000',
  },
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
  },
  typography: {
    h1: {
      fontSize: 32,
      fontWeight: 'bold',
      lineHeight: 40,
    },
    h2: {
      fontSize: 24,
      fontWeight: 'bold',
      lineHeight: 32,
    },
    h3: {
      fontSize: 20,
      fontWeight: '600',
      lineHeight: 28,
    },
    body: {
      fontSize: 16,
      fontWeight: 'normal',
      lineHeight: 24,
    },
    caption: {
      fontSize: 14,
      fontWeight: 'normal',
      lineHeight: 20,
    },
  },
};

// Sınav Tiplerine Göre Renkler
export const examTypeColors = {
  TYT: '#3B82F6', // Mavi
  AYT: '#8B5CF6', // Mor
  YDS: '#10B981', // Yeşil
  LGS: '#F59E0B', // Turuncu
};

// Zorluk Seviyelerine Göre Renkler
export const difficultyColors = {
  easy: '#10B981', // Yeşil
  medium: '#F59E0B', // Turuncu
  hard: '#EF4444', // Kırmızı
};

// Abonelik Planları
export const subscriptionPlans = {
  free: {
    id: 'free' as const,
    name: 'Ücretsiz',
    price: 0,
    features: {
      chatLimit: 10,
      studyPlanRevisions: 1,
      questionAnalysis: 5,
      testAnalysis: false,
    },
  },
  standard: {
    id: 'standard' as const,
    name: 'Standart',
    price: 29.99,
    features: {
      chatLimit: 100,
      studyPlanRevisions: 5,
      questionAnalysis: 50,
      testAnalysis: true,
    },
  },
  premium: {
    id: 'premium' as const,
    name: 'Premium',
    price: 59.99,
    features: {
      chatLimit: 'unlimited' as const,
      studyPlanRevisions: 'unlimited' as const,
      questionAnalysis: 'unlimited' as const,
      testAnalysis: true,
    },
  },
};

// Font Aileleri
export const Fonts = {
  regular: 'Inter-Regular',
  medium: 'Inter-Medium',
  semiBold: 'Inter-SemiBold',
  bold: 'Inter-Bold',
  mono: 'JetBrainsMono-Regular',
  rounded: 'Inter-Rounded',
};

// Animasyon Süreleri
export const AnimationDurations = {
  fast: 200,
  normal: 300,
  slow: 500,
};

// Gölge Stilleri
export const Shadows = {
  small: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  medium: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 4,
  },
  large: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 8,
  },
};