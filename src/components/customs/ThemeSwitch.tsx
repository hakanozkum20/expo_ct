import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import { useTheme } from '../../contexts/ThemeContext';

interface ThemeSwitchProps {
  size?: 'sm' | 'md' | 'lg';
}

export default function ThemeSwitch({ size = 'md' }: ThemeSwitchProps) {
  const { isDark, toggleTheme, theme } = useTheme();

  const sizeConfig = {
    sm: { width: 40, height: 20, thumbSize: 16 },
    md: { width: 50, height: 24, thumbSize: 20 },
    lg: { width: 60, height: 28, thumbSize: 24 },
  };

  const config = sizeConfig[size];

  return (
    <TouchableOpacity
      onPress={toggleTheme}
      style={{
        width: config.width,
        height: config.height,
        backgroundColor: isDark ? theme.colors.primary : theme.colors.border,
        borderRadius: config.height / 2,
        padding: 2,
        justifyContent: 'center',
        alignItems: isDark ? 'flex-end' : 'flex-start',
        shadowColor: theme.colors.shadow,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 2,
      }}
    >
      <View
        style={{
          width: config.thumbSize,
          height: config.thumbSize,
          backgroundColor: '#FFFFFF',
          borderRadius: config.thumbSize / 2,
          shadowColor: theme.colors.shadow,
          shadowOffset: { width: 0, height: 1 },
          shadowOpacity: 0.2,
          shadowRadius: 2,
          elevation: 1,
        }}
      />
    </TouchableOpacity>
  );
}
