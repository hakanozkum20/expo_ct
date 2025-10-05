import ThemeSwitch from '@/components/customs/ThemeSwitch';
import { useTheme } from '@/contexts/ThemeContext';
import { CameraView, useCameraPermissions } from 'expo-camera';
import React, { useState } from 'react';
import { Alert, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function CameraScreen() {
  const { theme } = useTheme();
  const [permission, requestPermission] = useCameraPermissions();
  const [isActive, setIsActive] = useState(false);

  if (!permission) {
    return <View />;
  }

  if (!permission.granted) {
    return (
      <SafeAreaView className="flex-1 justify-center items-center" style={{ backgroundColor: theme.colors.background }}>
        <Text 
          className="text-lg mb-4 text-center"
          style={{ color: theme.colors.text }}
        >
          Kameraya erişim için izin gerekli
        </Text>
        <TouchableOpacity 
          className="px-6 py-3 rounded-xl"
          style={{ backgroundColor: theme.colors.primary }}
          onPress={requestPermission}
        >
          <Text 
            className="font-bold"
            style={{ color: theme.colors.text }}
          >
            İzin Ver
          </Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  const takePicture = () => {
    Alert.alert('Fotoğraf Çekildi', 'Soru analiz ediliyor...');
  };

  return (
    <SafeAreaView className="flex-1" style={{ backgroundColor: theme.colors.background }}>
      <View className="flex-1">
        {/* Header */}
        <View className="px-5 pt-5 pb-4">
          <View className="flex-row justify-between items-center">
            <View>
              <Text 
                className="text-2xl font-bold"
                style={{ color: theme.colors.text }}
              >
                Soru Çek
              </Text>
              <Text 
                className="text-sm mt-1"
                style={{ color: theme.colors.textMuted }}
              >
                Kamerayı soruya yöneltin
              </Text>
            </View>
            <ThemeSwitch size="sm" />
          </View>
        </View>

        {/* Camera View */}
        <View className="flex-1 mx-5 rounded-2xl overflow-hidden mb-6" style={{ 
          shadowColor: theme.colors.shadow,
          shadowOffset: { width: 0, height: 4 },
          shadowOpacity: 0.3,
          shadowRadius: 8,
          elevation: 8
        }}>
          <CameraView
            style={{ flex: 1 }}
            facing="back"
          >
            {/* Overlay with better green transparent background */}
            <View className="flex-1 justify-center items-center">
              {/* Top overlay */}
              <View 
                className="absolute top-0 left-0 right-0 h-32"
                style={{ 
                  backgroundColor: 'rgba(16, 185, 129, 0.12)',
                  backdropFilter: 'blur(3px)'
                }}
              />
              
              {/* Left overlay */}
              <View 
                className="absolute top-32 bottom-32 left-0 w-16"
                style={{ 
                  backgroundColor: 'rgba(16, 185, 129, 0.12)',
                  backdropFilter: 'blur(3px)'
                }}
              />
              
              {/* Right overlay */}
              <View 
                className="absolute top-32 bottom-32 right-0 w-16"
                style={{ 
                  backgroundColor: 'rgba(16, 185, 129, 0.12)',
                  backdropFilter: 'blur(3px)'
                }}
              />
              
              {/* Center focus area with gradient */}
              <View 
                className="w-80 h-48 rounded-2xl border-2 border-dashed"
                style={{ 
                  borderColor: theme.colors.secondary,
                  backgroundColor: 'rgba(16, 185, 129, 0.06)',
                  backdropFilter: 'blur(1px)',
                  shadowColor: theme.colors.secondary,
                  shadowOffset: { width: 0, height: 2 },
                  shadowOpacity: 0.3,
                  shadowRadius: 4,
                  elevation: 4
                }}
              >
                <View className="flex-1 justify-center items-center">
                  <Text 
                    className="text-lg font-bold text-center px-4"
                    style={{ color: theme.colors.text }}
                  >
                    Soruyu bu alana hizalayın
                  </Text>
                  <Text 
                    className="text-sm text-center px-4 mt-2"
                    style={{ color: theme.colors.textMuted }}
                  >
                    📱 Metinler net görünmeli
                  </Text>
                </View>
              </View>
              
              {/* Bottom overlay */}
              <View 
                className="absolute bottom-0 left-0 right-0 h-32"
                style={{ 
                  backgroundColor: 'rgba(16, 185, 129, 0.12)',
                  backdropFilter: 'blur(3px)'
                }}
              />
            </View>

            {/* Capture Button */}
            <View className="absolute bottom-8 left-0 right-0 items-center">
              <TouchableOpacity
                className="w-20 h-20 rounded-full justify-center items-center"
                style={{ 
                  backgroundColor: theme.colors.secondary,
                  shadowColor: theme.colors.secondary,
                  shadowOffset: { width: 0, height: 6 },
                  shadowOpacity: 0.5,
                  shadowRadius: 12,
                  elevation: 12
                }}
                onPress={takePicture}
              >
                <View 
                  className="w-16 h-16 rounded-full justify-center items-center"
                  style={{ 
                    backgroundColor: 'rgba(255, 255, 255, 0.15)',
                    borderWidth: 2,
                    borderColor: 'rgba(255, 255, 255, 0.3)'
                  }}
                >
                  <View 
                    className="w-12 h-12 rounded-full justify-center items-center"
                    style={{ 
                      backgroundColor: 'rgba(255, 255, 255, 0.95)',
                      shadowColor: '#000',
                      shadowOffset: { width: 0, height: 2 },
                      shadowOpacity: 0.2,
                      shadowRadius: 4,
                      elevation: 4
                    }}
                  >
                    <View 
                      className="w-8 h-8 rounded-full"
                      style={{ backgroundColor: theme.colors.secondary }}
                    />
                  </View>
                </View>
              </TouchableOpacity>
            </View>
          </CameraView>
        </View>

        {/* Instructions */}
        <View className="px-5 mb-6">
          <View 
            className="p-4 rounded-2xl"
            style={{ backgroundColor: theme.colors.cardBackground }}
          >
            <Text 
              className="font-bold mb-2"
              style={{ color: theme.colors.text }}
            >
              💡 İpucu:
            </Text>
            <Text 
              className="text-sm leading-5"
              style={{ color: theme.colors.textMuted }}
            >
              • Soruyu net bir şekilde çerçeveleyin{'\n'}
              • Işığın yeterli olduğundan emin olun{'\n'}
              • Metinlerin okunabilir olduğunu kontrol edin
            </Text>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}