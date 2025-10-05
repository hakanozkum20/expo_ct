// CoachTale - Badge Utility Fonksiyonları

import { Badge, BadgeCategory, LeaderboardScore, UserBadge } from '@/types';

// Badge Puanlama Hesaplama
export const calculateBadgePoints = (badge: Badge, category: BadgeCategory): number => {
  return Math.round(badge.points * category.multiplier);
};

// Kullanıcı Toplam Puanı Hesaplama
export const calculateUserTotalPoints = (userBadges: UserBadge[], badges: Badge[], categories: BadgeCategory[]): number => {
  return userBadges.reduce((total, userBadge) => {
    const badge = badges.find(b => b.id === userBadge.badgeId);
    const category = categories.find(c => c.id === badge?.category);
    
    if (badge && category && userBadge.isActive) {
      return total + calculateBadgePoints(badge, category);
    }
    
    return total;
  }, 0);
};

// Badge Rarity Renkleri
export const getBadgeRarityColor = (rarity: Badge['rarity']): string => {
  switch (rarity) {
    case 'common':
      return '#6B7280'; // Gri
    case 'rare':
      return '#3B82F6'; // Mavi
    case 'epic':
      return '#8B5CF6'; // Mor
    case 'legendary':
      return '#F59E0B'; // Altın
    default:
      return '#6B7280';
  }
};

// Badge Rarity İkonları
export const getBadgeRarityIcon = (rarity: Badge['rarity']): string => {
  switch (rarity) {
    case 'common':
      return '🥉';
    case 'rare':
      return '🥈';
    case 'epic':
      return '🥇';
    case 'legendary':
      return '💎';
    default:
      return '🥉';
  }
};

// Liderlik Sıralaması
export const sortLeaderboardByPoints = (scores: LeaderboardScore[]): LeaderboardScore[] => {
  return scores.sort((a, b) => {
    // Önce toplam puan
    if (b.totalPoints !== a.totalPoints) {
      return b.totalPoints - a.totalPoints;
    }
    
    // Sonra badge sayısı
    if (b.badgeCount !== a.badgeCount) {
      return b.badgeCount - a.badgeCount;
    }
    
    // Son olarak son aktivite tarihi
    return new Date(b.lastActivity).getTime() - new Date(a.lastActivity).getTime();
  });
};

// Badge Kategorisi Filtreleme
export const filterBadgesByCategory = (badges: Badge[], category: string): Badge[] => {
  return badges.filter(badge => badge.category === category);
};

// Kullanıcı Badge İlerlemesi
export const calculateBadgeProgress = (userStats: any, badge: Badge): number => {
  switch (badge.category) {
    case 'study':
      return Math.min((userStats.totalQuestionsSolved || 0) / badge.requirement, 1);
    case 'streak':
      return Math.min((userStats.studyStreak || 0) / badge.requirement, 1);
    case 'accuracy':
      return Math.min((userStats.averageAccuracy || 0) / badge.requirement, 1);
    case 'speed':
      // Hız hesaplaması için özel logic gerekebilir
      return 0;
    case 'social':
      // Sosyal etkileşim için özel logic gerekebilir
      return 0;
    case 'special':
      // Özel durumlar için özel logic gerekebilir
      return 0;
    default:
      return 0;
  }
};

// Badge Kazanma Kontrolü
export const checkBadgeEligibility = (userStats: any, badge: Badge): boolean => {
  const progress = calculateBadgeProgress(userStats, badge);
  return progress >= 1 && !badge.isUnlocked;
};

// Kullanıcı Seviye Hesaplama
export const calculateUserLevel = (totalPoints: number): number => {
  // Her 100 puan = 1 seviye
  return Math.floor(totalPoints / 100) + 1;
};

// Seviye İçin Gerekli Puan
export const getPointsForNextLevel = (currentLevel: number): number => {
  return currentLevel * 100;
};

// Badge Kategorisi İstatistikleri
export const getBadgeCategoryStats = (badges: Badge[], categories: BadgeCategory[]) => {
  return categories.map(category => {
    const categoryBadges = filterBadgesByCategory(badges, category.id);
    const unlockedBadges = categoryBadges.filter(badge => badge.isUnlocked);
    
    return {
      category,
      totalBadges: categoryBadges.length,
      unlockedBadges: unlockedBadges.length,
      totalPoints: unlockedBadges.reduce((sum, badge) => sum + calculateBadgePoints(badge, category), 0),
      progress: (unlockedBadges.length / categoryBadges.length) * 100
    };
  });
};

// Badge Arama ve Filtreleme
export const searchBadges = (badges: Badge[], query: string): Badge[] => {
  const lowercaseQuery = query.toLowerCase();
  return badges.filter(badge => 
    badge.name.toLowerCase().includes(lowercaseQuery) ||
    badge.description.toLowerCase().includes(lowercaseQuery)
  );
};

// Badge Sıralama
export const sortBadges = (badges: Badge[], sortBy: 'name' | 'points' | 'rarity' | 'category'): Badge[] => {
  return badges.sort((a, b) => {
    switch (sortBy) {
      case 'name':
        return a.name.localeCompare(b.name);
      case 'points':
        return b.points - a.points;
      case 'rarity':
        const rarityOrder = { legendary: 4, epic: 3, rare: 2, common: 1 };
        return rarityOrder[b.rarity] - rarityOrder[a.rarity];
      case 'category':
        return a.category.localeCompare(b.category);
      default:
        return 0;
    }
  });
};

