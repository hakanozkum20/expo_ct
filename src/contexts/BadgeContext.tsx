// CoachTale - Badge Context

import React, { createContext, useContext, useState } from 'react';

interface BadgeContextType {
  chatBadgeCount: number;
  markChatAsRead: () => void;
  resetChatBadge: () => void;
}

const BadgeContext = createContext<BadgeContextType | undefined>(undefined);

export const useBadge = () => {
  const context = useContext(BadgeContext);
  if (!context) {
    throw new Error('useBadge must be used within a BadgeProvider');
  }
  return context;
};

interface BadgeProviderProps {
  children: React.ReactNode;
}

export const BadgeProvider: React.FC<BadgeProviderProps> = ({ children }) => {
  const [chatBadgeCount, setChatBadgeCount] = useState(3); // Başlangıçta 3 badge
  const [isChatRead, setIsChatRead] = useState(false);

  // Chat sayfasına girildiğinde badge'i sıfırla
  const markChatAsRead = () => {
    if (!isChatRead) {
      setChatBadgeCount(0);
      setIsChatRead(true);
    }
  };

  // Badge'i sıfırla (test için)
  const resetChatBadge = () => {
    setChatBadgeCount(3);
    setIsChatRead(false);
  };

  return (
    <BadgeContext.Provider value={{
      chatBadgeCount,
      markChatAsRead,
      resetChatBadge
    }}>
      {children}
    </BadgeContext.Provider>
  );
};

