import ThemeSwitch from '@/components/customs/ThemeSwitch';
import { useTheme } from '@/contexts/ThemeContext';
import React, { useEffect, useState } from 'react';
import { Alert, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

type TimerMode = 'work' | 'break';

interface TimerSettings {
  work: number;
  break: number;
}

export default function PomodoroScreen() {
  const { theme } = useTheme();
  const [timeLeft, setTimeLeft] = useState(25 * 60); // 25 dakika
  const [isRunning, setIsRunning] = useState(false);
  const [mode, setMode] = useState<TimerMode>('work');
  const [settings, setSettings] = useState<TimerSettings>({
    work: 25,
    break: 5,
  });

  useEffect(() => {
    let interval: NodeJS.Timeout;
    
    if (isRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(timeLeft - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      // Timer bitti
      Alert.alert(
        mode === 'work' ? 'Çalışma Süresi Bitti!' : 'Mola Süresi Bitti!',
        mode === 'work' ? 'Mola zamanı!' : 'Çalışmaya devam edin!'
      );
      
      // Mode değiştir
      if (mode === 'work') {
        setMode('break');
        setTimeLeft(settings.break * 60);
      } else {
        setMode('work');
        setTimeLeft(settings.work * 60);
      }
      setIsRunning(false);
    }
    
    return () => clearInterval(interval);
  }, [isRunning, timeLeft, mode, settings]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const toggleTimer = () => {
    setIsRunning(!isRunning);
  };

  const resetTimer = () => {
    setIsRunning(false);
    setTimeLeft(mode === 'work' ? settings.work * 60 : settings.break * 60);
  };

  const updateSettings = (type: 'work' | 'break', value: number) => {
    setSettings(prev => ({
      ...prev,
      [type]: value
    }));
    
    if (mode === type) {
      setTimeLeft(value * 60);
    }
  };

  return (
    <SafeAreaView className="flex-1" style={{ backgroundColor: theme.colors.background }}>
      <View className="flex-1 px-5">
        {/* Header */}
        <View className="pt-5 pb-6">
          <View className="flex-row justify-between items-center">
            <View>
              <Text 
                className="text-2xl font-bold"
                style={{ color: theme.colors.text }}
              >
                Pomodoro Timer
              </Text>
              <Text 
                className="text-sm mt-1"
                style={{ color: theme.colors.textMuted }}
              >
                Odaklan ve verimli çalış
              </Text>
            </View>
            <ThemeSwitch size="sm" />
          </View>
        </View>

        {/* Timer Circle */}
        <View className="items-center mb-8">
          <View 
            className="w-64 h-64 rounded-full justify-center items-center mb-6"
            style={{ 
              backgroundColor: theme.colors.cardBackground,
              borderWidth: 4,
              borderColor: mode === 'work' ? theme.colors.primary : theme.colors.success
            }}
          >
            <Text 
              className="text-5xl font-bold mb-2"
              style={{ color: theme.colors.text }}
            >
              {formatTime(timeLeft)}
            </Text>
            <Text 
              className="text-lg"
              style={{ color: theme.colors.textMuted }}
            >
              {mode === 'work' ? 'Çalışma' : 'Mola'}
            </Text>
          </View>
        </View>

        {/* Controls */}
        <View className="flex-row justify-center mb-8">
          <TouchableOpacity
            className="px-8 py-4 rounded-2xl mr-4"
            style={{ 
              backgroundColor: isRunning ? theme.colors.error : theme.colors.success
            }}
            onPress={toggleTimer}
          >
            <Text 
              className="font-bold text-lg"
              style={{ color: theme.colors.text }}
            >
              {isRunning ? 'Duraklat' : 'Başlat'}
            </Text>
          </TouchableOpacity>
          
          <TouchableOpacity
            className="px-8 py-4 rounded-2xl"
            style={{ backgroundColor: theme.colors.border }}
            onPress={resetTimer}
          >
            <Text 
              className="font-bold text-lg"
              style={{ color: theme.colors.text }}
            >
              Sıfırla
            </Text>
          </TouchableOpacity>
        </View>

        {/* Settings */}
        <View 
          className="p-5 rounded-2xl mb-6"
          style={{ backgroundColor: theme.colors.cardBackground }}
        >
          <Text 
            className="text-lg font-bold mb-4"
            style={{ color: theme.colors.text }}
          >
            Ayarlar
          </Text>
          
          {/* Work Time */}
          <View className="flex-row items-center justify-between mb-4">
            <Text 
              className="text-white"
              style={{ color: theme.colors.text }}
            >
              Çalışma Süresi (dakika)
            </Text>
            <View className="flex-row items-center">
              <TouchableOpacity
                className="w-8 h-8 rounded-full justify-center items-center mr-3"
                style={{ backgroundColor: theme.colors.border }}
                onPress={() => updateSettings('work', Math.max(1, settings.work - 5))}
              >
                <Text 
                  className="font-bold"
                  style={{ color: theme.colors.text }}
                >
                  -
                </Text>
              </TouchableOpacity>
              <Text 
                className="font-bold text-lg w-8 text-center"
                style={{ color: theme.colors.text }}
              >
                {settings.work}
              </Text>
              <TouchableOpacity
                className="w-8 h-8 rounded-full justify-center items-center ml-3"
                style={{ backgroundColor: theme.colors.border }}
                onPress={() => updateSettings('work', Math.min(60, settings.work + 5))}
              >
                <Text 
                  className="font-bold"
                  style={{ color: theme.colors.text }}
                >
                  +
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Break Time */}
          <View className="flex-row items-center justify-between">
            <Text 
              className="text-white"
              style={{ color: theme.colors.text }}
            >
              Mola Süresi (dakika)
            </Text>
            <View className="flex-row items-center">
              <TouchableOpacity
                className="w-8 h-8 rounded-full justify-center items-center mr-3"
                style={{ backgroundColor: theme.colors.border }}
                onPress={() => updateSettings('break', Math.max(1, settings.break - 1))}
              >
                <Text 
                  className="font-bold"
                  style={{ color: theme.colors.text }}
                >
                  -
                </Text>
              </TouchableOpacity>
              <Text 
                className="font-bold text-lg w-8 text-center"
                style={{ color: theme.colors.text }}
              >
                {settings.break}
              </Text>
              <TouchableOpacity
                className="w-8 h-8 rounded-full justify-center items-center ml-3"
                style={{ backgroundColor: theme.colors.border }}
                onPress={() => updateSettings('break', Math.min(30, settings.break + 1))}
              >
                <Text 
                  className="font-bold"
                  style={{ color: theme.colors.text }}
                >
                  +
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Stats */}
        <View 
          className="p-5 rounded-2xl"
          style={{ backgroundColor: theme.colors.cardBackground }}
        >
          <Text 
            className="text-lg font-bold mb-4"
            style={{ color: theme.colors.text }}
          >
            Bugünkü İstatistikler
          </Text>
          <View className="flex-row justify-between">
            <View className="items-center">
              <Text 
                className="text-2xl font-bold"
                style={{ color: theme.colors.primary }}
              >
                4
              </Text>
              <Text 
                className="text-sm"
                style={{ color: theme.colors.textMuted }}
              >
                Pomodoro
              </Text>
            </View>
            <View className="items-center">
              <Text 
                className="text-2xl font-bold"
                style={{ color: theme.colors.success }}
              >
                2h
              </Text>
              <Text 
                className="text-sm"
                style={{ color: theme.colors.textMuted }}
              >
                Çalışma
              </Text>
            </View>
            <View className="items-center">
              <Text 
                className="text-2xl font-bold"
                style={{ color: theme.colors.accent }}
              >
                20m
              </Text>
              <Text 
                className="text-sm"
                style={{ color: theme.colors.textMuted }}
              >
                Mola
              </Text>
            </View>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}