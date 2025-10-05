import { useTheme } from '@/contexts/ThemeContext';
import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import {
    Animated,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

interface CollapsibleSectionProps {
  title: string;
  icon: string;
  children: React.ReactNode;
  isExpanded?: boolean;
  onToggle?: (expanded: boolean) => void;
  badge?: string | number;
  rightElement?: React.ReactNode;
}

export default function CollapsibleSection({
  title,
  icon,
  children,
  isExpanded: controlledExpanded,
  onToggle,
  badge,
  rightElement,
}: CollapsibleSectionProps) {
  const { theme } = useTheme();
  const [internalExpanded, setInternalExpanded] = useState(false);
  
  const isExpanded = controlledExpanded !== undefined ? controlledExpanded : internalExpanded;
  
  const handleToggle = () => {
    const newExpanded = !isExpanded;
    if (controlledExpanded === undefined) {
      setInternalExpanded(newExpanded);
    }
    onToggle?.(newExpanded);
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.cardBackground }]}>
      <TouchableOpacity
        style={[
          styles.header,
          {
            borderBottomColor: theme.colors.border,
            borderBottomWidth: isExpanded ? 1 : 0,
          }
        ]}
        onPress={handleToggle}
        activeOpacity={0.7}
      >
        <View style={styles.headerLeft}>
          <View style={[styles.iconContainer, { backgroundColor: theme.colors.primary + '20' }]}>
            <Ionicons
              name={icon as any}
              size={20}
              color={theme.colors.primary}
            />
          </View>
          <View style={styles.titleContainer}>
            <Text style={[styles.title, { color: theme.colors.text }]}>
              {title}
            </Text>
            {badge && (
              <View style={[styles.badge, { backgroundColor: theme.colors.primary }]}>
                <Text style={[styles.badgeText, { color: '#FFFFFF' }]}>
                  {badge}
                </Text>
              </View>
            )}
          </View>
        </View>
        
        <View style={styles.headerRight}>
          {rightElement}
          <Animated.View
            style={{
              transform: [{
                rotate: isExpanded ? '180deg' : '0deg'
              }]
            }}
          >
            <Ionicons
              name="chevron-down"
              size={20}
              color={theme.colors.textMuted}
            />
          </Animated.View>
        </View>
      </TouchableOpacity>
      
      {isExpanded && (
        <Animated.View style={styles.content}>
          {children}
        </Animated.View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 12,
    marginBottom: 12,
    overflow: 'hidden',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  titleContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    flex: 1,
  },
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
    marginLeft: 8,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '600',
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  content: {
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
});
