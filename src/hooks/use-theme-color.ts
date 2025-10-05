/**
 * Learn more about light and dark modes:
 * https://docs.expo.dev/guides/color-schemes/
 */

import { darkTheme, lightTheme } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

export function useThemeColor(
  props: { light?: string; dark?: string },
  colorName: keyof typeof lightTheme.colors
) {
  const theme = useColorScheme() ?? 'light';
  const colorFromProps = props[theme];

  if (colorFromProps) {
    return colorFromProps;
  } else {
    // Doğru tema objesini seç
    const themeColors = theme === 'dark' ? darkTheme.colors : lightTheme.colors;
    
    if (themeColors && themeColors[colorName]) {
      return themeColors[colorName];
    }
    // Fallback değer
    return '#000000';
  }
}
