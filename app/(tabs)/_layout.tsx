import CustomTabBar from '@/components/customs/CustomTabBar';
import { Tabs } from 'expo-router';
import React from 'react';

export default function TabLayout() {
  return (
    <Tabs
      tabBar={(props) => <CustomTabBar {...props} />}
      screenOptions={{
        headerShown: false,
      }}>
      <Tabs.Screen name="index" />
      <Tabs.Screen name="chat" />
      <Tabs.Screen name="test" />
      <Tabs.Screen name="camera" />
      <Tabs.Screen name="pomodoro" />
      <Tabs.Screen name="leaderboard" />
      <Tabs.Screen name="stats" />
    </Tabs>
  );
}