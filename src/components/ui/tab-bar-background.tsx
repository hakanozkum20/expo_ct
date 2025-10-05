import { BlurView } from 'expo-blur';
import { StyleSheet } from 'react-native';

import { useThemeColor } from '@/hooks/use-theme-color';

export default function TabBarBackground() {
  const backgroundColor = useThemeColor({}, 'background');

  return (
    <BlurView
      intensity={95}
      tint="dark"
      style={[StyleSheet.absoluteFillObject, { backgroundColor: '#0A0E1A' }]}
    />
  );
}

