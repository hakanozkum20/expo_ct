import { useThemeColor } from '@/hooks/use-theme-color';
import React from 'react';
import { Linking, StyleSheet, Text, TouchableOpacity } from 'react-native';

interface ExternalLinkProps {
  href: string;
  children: React.ReactNode;
}

export function ExternalLink({ href, children }: ExternalLinkProps) {
  const textColor = useThemeColor({}, 'text');

  const handlePress = async () => {
    try {
      await Linking.openURL(href);
    } catch (error) {
      console.error('Failed to open URL:', error);
    }
  };

  return (
    <TouchableOpacity onPress={handlePress} style={styles.link}>
      <Text style={[styles.linkText, { color: textColor }]}>
        {children}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  link: {
    marginVertical: 4,
  },
  linkText: {
    color: '#3B82F6',
    textDecorationLine: 'underline',
  },
});