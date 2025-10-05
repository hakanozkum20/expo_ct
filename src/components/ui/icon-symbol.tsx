import { useThemeColor } from '@/hooks/use-theme-color';
import React from 'react';
import { StyleSheet, Text } from 'react-native';

interface IconSymbolProps {
  name: string;
  size?: number;
  color?: string;
}

export function IconSymbol({ name, size = 24, color }: IconSymbolProps) {
  const defaultColor = useThemeColor({}, 'text');
  const iconColor = color || defaultColor;

  // Basit emoji tabanlı icon sistemi
  const iconMap: Record<string, string> = {
    'home': '🏠',
    'search': '🔍',
    'user': '👤',
    'settings': '⚙️',
    'star': '⭐',
    'heart': '❤️',
    'bookmark': '🔖',
    'share': '📤',
    'download': '⬇️',
    'upload': '⬆️',
    'edit': '✏️',
    'delete': '🗑️',
    'add': '➕',
    'remove': '➖',
    'check': '✅',
    'close': '❌',
    'warning': '⚠️',
    'info': 'ℹ️',
    'question': '❓',
    'exclamation': '❗',
  };

  const icon = iconMap[name] || '❓';

  return (
    <Text style={[styles.icon, { fontSize: size, color: iconColor }]}>
      {icon}
    </Text>
  );
}

const styles = StyleSheet.create({
  icon: {
    textAlign: 'center',
  },
});