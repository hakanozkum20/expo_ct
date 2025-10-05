import {
  BarChart3,
  Camera,
  FileText,
  Home,
  MessageCircle,
  Timer,
  Trophy,
  User
} from 'lucide-react-native';
import React from 'react';
import { Dimensions, Platform, Text, TouchableOpacity, View } from 'react-native';
// import Animated, {
//     useAnimatedStyle,
//     useSharedValue,
//     withSpring
// } from 'react-native-reanimated';
import { useBadge } from '../../contexts/BadgeContext';
import { useTheme } from '../../contexts/ThemeContext';

const { width } = Dimensions.get('window');

interface TabItem {
  name: string;
  title: string;
  icon: string;
  badge?: number;
  isSpecial?: boolean;
}

// Lucide React Native ikonları - Profesyonel ve modern
const getIconComponent = (iconName: string, isFocused: boolean, isSpecial: boolean, theme: any) => {
  const iconSize = isSpecial ? 24 : 20;
  const iconColor = isFocused ? (theme?.colors?.iconActive || '#3B82F6') : (theme?.colors?.iconInactive || '#94A3B8');
  const strokeWidth = isFocused ? 2.5 : 2;
  
  switch (iconName) {
    case 'home':
      return (
        <Home 
          size={iconSize} 
          color={iconColor} 
          strokeWidth={strokeWidth}
        />
      );
    case 'chat':
      return (
        <MessageCircle 
          size={iconSize} 
          color={iconColor} 
          strokeWidth={strokeWidth}
        />
      );
    case 'document':
      return (
        <FileText 
          size={iconSize} 
          color={iconColor} 
          strokeWidth={strokeWidth}
        />
      );
    case 'camera':
      return (
        <Camera 
          size={iconSize} 
          color={iconColor} 
          strokeWidth={strokeWidth}
        />
      );
    case 'timer':
      return (
        <Timer 
          size={iconSize} 
          color={iconColor} 
          strokeWidth={strokeWidth}
        />
      );
    case 'trophy':
      return (
        <Trophy 
          size={iconSize} 
          color={iconColor} 
          strokeWidth={strokeWidth}
        />
      );
    case 'chart':
      return (
        <BarChart3 
          size={iconSize} 
          color={iconColor} 
          strokeWidth={strokeWidth}
        />
      );
    case 'profile':
      return (
        <User 
          size={iconSize} 
          color={iconColor} 
          strokeWidth={strokeWidth}
        />
      );
    default:
      return (
        <Home 
          size={iconSize} 
          color={iconColor} 
          strokeWidth={strokeWidth}
        />
      );
  }
};

interface CustomTabBarProps {
  state: any;
  descriptors: any;
  navigation: any;
}

// Tab items will be created dynamically with badge count

export default function CustomTabBar({ state, descriptors, navigation }: CustomTabBarProps) {
  const { theme } = useTheme();
  const { chatBadgeCount } = useBadge();
  // const animatedValue = useSharedValue(0);

  // Dynamic tab items with badge count
  const tabs: TabItem[] = [
    { name: 'index', title: 'Ana Sayfa', icon: 'home' },
    { name: 'chat', title: 'AI Chat', icon: 'chat', badge: chatBadgeCount },
    { name: 'test', title: 'Test/Deneme', icon: 'document' },
    { name: 'camera', title: 'Soru Çek', icon: 'camera', isSpecial: true },
    { name: 'pomodoro', title: 'Pomodoro', icon: 'timer' },
    { name: 'leaderboard', title: 'Liderlik', icon: 'trophy' },
    { name: 'stats', title: 'İstatistikler', icon: 'chart' },
  ];

  // Fallback theme if context is not available
  const safeTheme = theme || {
    colors: {
      cardBackground: '#1A1F2E',
      primary: '#3B82F6',
      secondary: '#10B981',
      error: '#EF4444',
      text: '#FFFFFF',
      textMuted: '#94A3B8',
      iconActive: '#3B82F6',
      iconInactive: '#94A3B8',
      border: 'rgba(255, 255, 255, 0.1)',
      shadow: '#000000',
    }
  };

  // React.useEffect(() => {
  //   animatedValue.value = withSpring(state.index, {
  //     damping: 15,
  //     stiffness: 150,
  //   });
  // }, [state.index]);

  // const animatedStyle = useAnimatedStyle(() => {
  //   const translateX = (width / tabs.length) * animatedValue.value;
  //   return {
  //     transform: [{ translateX }],
  //   };
  // });

  return (
    <View style={{
      position: 'absolute',
      bottom: 0,
      left: 0,
      right: 0,
      height: Platform.OS === 'ios' ? 95 : 80,
      backgroundColor: safeTheme.colors.cardBackground,
      borderTopLeftRadius: 25,
      borderTopRightRadius: 25,
      paddingTop: 8,
      paddingBottom: Platform.OS === 'ios' ? 25 : 15,
      paddingHorizontal: 12,
      elevation: 20,
      shadowColor: safeTheme.colors.shadow,
      shadowOffset: { width: 0, height: -5 },
      shadowOpacity: 0.3,
      shadowRadius: 12,
      borderTopWidth: 1,
      borderTopColor: safeTheme.colors.border,
    }}>
      {/* Active Indicator */}
      <View
        style={{
          position: 'absolute',
          top: 6,
          left: 12 + (state.index * (width / tabs.length)),
          width: width / tabs.length - 24,
          height: 3,
          backgroundColor: safeTheme.colors.primary,
          borderRadius: 1.5,
          zIndex: 1,
        }}
      />

      {/* Tab Items */}
      <View style={{
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'center',
        flex: 1,
      }}>
        {tabs.map((tab, index) => {
          const isFocused = state.index === index;
          const route = state.routes[index];
          const { options } = descriptors[route.key];

          const onPress = () => {
            const event = navigation.emit({
              type: 'tabPress',
              target: route.key,
              canPreventDefault: true,
            });

            if (!isFocused && !event.defaultPrevented) {
              navigation.navigate(route.name);
            }
          };

          return (
            <TouchableOpacity
              key={tab.name}
              onPress={onPress}
              style={{
                flex: 1,
                alignItems: 'center',
                justifyContent: 'center',
                paddingVertical: 8,
              }}
            >
              <View style={{
                width: tab.isSpecial ? 55 : 45,
                height: tab.isSpecial ? 55 : 45,
                borderRadius: tab.isSpecial ? 27.5 : 22.5,
                backgroundColor: isFocused 
                  ? (tab.isSpecial ? safeTheme.colors.secondary : `${safeTheme.colors.primary}20`)
                  : 'transparent',
                justifyContent: 'center',
                alignItems: 'center',
                marginTop: tab.isSpecial ? -12 : 0,
                elevation: tab.isSpecial ? 6 : 0,
                shadowColor: tab.isSpecial ? safeTheme.colors.secondary : 'transparent',
                shadowOffset: { width: 0, height: 3 },
                shadowOpacity: 0.25,
                shadowRadius: 6,
                position: 'relative',
              }}>
                {getIconComponent(tab.icon, isFocused, tab.isSpecial || false, safeTheme)}
                
                {/* Badge */}
                {tab.badge && tab.badge > 0 && (
                  <View style={{
                    position: 'absolute',
                    top: 5,
                    right: 5,
                    minWidth: 18,
                    height: 18,
                    borderRadius: 9,
                    backgroundColor: safeTheme.colors.error,
                    justifyContent: 'center',
                    alignItems: 'center',
                    paddingHorizontal: 4,
                  }}>
                    <Text style={{
                      color: safeTheme.colors.text,
                      fontSize: 10,
                      fontWeight: 'bold',
                    }}>
                      {tab.badge > 99 ? '99+' : tab.badge}
                    </Text>
                  </View>
                )}
              </View>
              
              <Text style={{
                fontSize: 9,
                fontWeight: isFocused ? '600' : '400',
                color: isFocused ? safeTheme.colors.primary : safeTheme.colors.textMuted,
                marginTop: 3,
                textAlign: 'center',
              }}>
                {tab.title}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}
