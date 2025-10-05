// CoachTale - Badge Hook'u

import { mockBadgeCategories, mockBadges, mockLeaderboardScores, mockUserBadges } from '@/constants/mockData';
import { Badge, BadgeCategory, LeaderboardScore, UserBadge } from '@/types';
import {
  calculateUserLevel,
  calculateUserTotalPoints,
  getBadgeCategoryStats,
  sortLeaderboardByPoints
} from '@/utils/badgeUtils';
import { useEffect, useState } from 'react';

export const useBadges = (userId: string) => {
  const [badges, setBadges] = useState<Badge[]>([]);
  const [categories, setCategories] = useState<BadgeCategory[]>([]);
  const [userBadges, setUserBadges] = useState<UserBadge[]>([]);
  const [leaderboard, setLeaderboard] = useState<LeaderboardScore[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Mock data yükleme
  useEffect(() => {
    const loadBadgeData = async () => {
      try {
        setLoading(true);
        
        // Mock data'yı yükle
        setBadges(mockBadges);
        setCategories(mockBadgeCategories);
        setUserBadges(mockUserBadges.filter(ub => ub.userId === userId));
        setLeaderboard(sortLeaderboardByPoints(mockLeaderboardScores));
        
        setError(null);
      } catch (err) {
        setError('Badge verileri yüklenirken hata oluştu');
        console.error('Badge data loading error:', err);
      } finally {
        setLoading(false);
      }
    };

    loadBadgeData();
  }, [userId]);

  // Kullanıcı toplam puanı
  const totalPoints = calculateUserTotalPoints(userBadges, badges, categories);
  
  // Kullanıcı seviyesi
  const userLevel = calculateUserLevel(totalPoints);
  
  // Kullanıcı sıralaması
  const userRank = leaderboard.findIndex(score => score.userId === userId) + 1;
  
  // Kullanıcı badge'leri
  const userBadgeList = badges.filter(badge => 
    userBadges.some(ub => ub.badgeId === badge.id && ub.isActive)
  );
  
  // Kategori istatistikleri
  const categoryStats = getBadgeCategoryStats(badges, categories);
  
  // Badge kazanma
  const earnBadge = (badgeId: string) => {
    const badge = badges.find(b => b.id === badgeId);
    if (badge && !badge.isUnlocked) {
      // Badge'i kazan
      const newUserBadge: UserBadge = {
        id: Date.now().toString(),
        userId,
        badgeId,
        earnedAt: new Date(),
        points: badge.points,
        isActive: true
      };
      
      setUserBadges(prev => [...prev, newUserBadge]);
      setBadges(prev => prev.map(b => 
        b.id === badgeId ? { ...b, isUnlocked: true, unlockedAt: new Date() } : b
      ));
    }
  };
  
  // Badge aktif/pasif yapma
  const toggleBadge = (badgeId: string) => {
    setUserBadges(prev => prev.map(ub => 
      ub.badgeId === badgeId ? { ...ub, isActive: !ub.isActive } : ub
    ));
  };
  
  // Badge arama
  const searchBadges = (query: string) => {
    return badges.filter(badge => 
      badge.name.toLowerCase().includes(query.toLowerCase()) ||
      badge.description.toLowerCase().includes(query.toLowerCase())
    );
  };
  
  // Kategoriye göre filtreleme
  const filterByCategory = (categoryId: string) => {
    return badges.filter(badge => badge.category === categoryId);
  };

  return {
    // Data
    badges,
    categories,
    userBadges,
    leaderboard,
    userBadgeList,
    categoryStats,
    
    // Loading states
    loading,
    error,
    
    // User stats
    totalPoints,
    userLevel,
    userRank,
    
    // Actions
    earnBadge,
    toggleBadge,
    searchBadges,
    filterByCategory,
    
    // Utils
    setError
  };
};

