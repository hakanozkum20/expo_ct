// Avatar Utility Functions

export interface AvatarConfig {
  source: 'google' | 'default' | 'custom';
  url?: string;
  name?: string;
  size?: number;
}

// Default avatar renkleri
const DEFAULT_AVATAR_COLORS = [
  '#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FFEAA7',
  '#DDA0DD', '#98D8C8', '#F7DC6F', '#BB8FCE', '#85C1E9',
  '#F8C471', '#82E0AA', '#F1948A', '#85C1E9', '#D7BDE2'
];

// İsimden renk seç
export const getAvatarColor = (name: string): string => {
  if (!name) return DEFAULT_AVATAR_COLORS[0];
  
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  
  const index = Math.abs(hash) % DEFAULT_AVATAR_COLORS.length;
  return DEFAULT_AVATAR_COLORS[index];
};

// İsimden baş harfler al
export const getInitials = (name: string): string => {
  if (!name) return 'U';
  
  const words = name.trim().split(' ');
  if (words.length === 1) {
    return words[0].charAt(0).toUpperCase();
  }
  
  return (words[0].charAt(0) + words[words.length - 1].charAt(0)).toUpperCase();
};

// Default avatar URL oluştur (DiceBear API kullanarak)
export const generateDefaultAvatarUrl = (name: string, size: number = 150): string => {
  const initials = getInitials(name);
  const backgroundColor = getAvatarColor(name).replace('#', '');
  
  return `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(initials)}&backgroundColor=${backgroundColor}&size=${size}`;
};

// Google profil resmi URL'sini optimize et
export const optimizeGoogleAvatarUrl = (url: string, size: number = 150): string => {
  if (!url) return '';
  
  // Google profil resmi URL'sini optimize et
  if (url.includes('googleusercontent.com')) {
    // Mevcut boyut parametrelerini kaldır ve yeni boyut ekle
    const baseUrl = url.split('=')[0];
    return `${baseUrl}=s${size}-c`;
  }
  
  return url;
};

// Avatar URL'sini al (kaynağa göre)
export const getAvatarUrl = (config: AvatarConfig): string => {
  switch (config.source) {
    case 'google':
      return config.url ? optimizeGoogleAvatarUrl(config.url, config.size) : '';
    case 'custom':
      return config.url || '';
    case 'default':
    default:
      return config.name ? generateDefaultAvatarUrl(config.name, config.size) : '';
  }
};

// Avatar yapılandırması oluştur
export const createAvatarConfig = (
  source: 'google' | 'default' | 'custom',
  url?: string,
  name?: string,
  size: number = 150
): AvatarConfig => {
  return {
    source,
    url,
    name,
    size
  };
};
