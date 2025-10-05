import Logo from '@/components/customs/Logo';
import { useAuth } from '@/contexts/AuthContext';
import { useTheme } from '@/contexts/ThemeContext';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React, { useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

interface LoginFormData {
  email: string;
  password: string;
}

export default function LoginScreen() {
  const [formData, setFormData] = useState<LoginFormData>({
    email: '',
    password: '',
  });

  const { login, loginWithGoogle, isLoading, isAuthenticated } = useAuth();
  const { theme } = useTheme();

  const handleInputChange = (field: keyof LoginFormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleLogin = async () => {
    if (!formData.email || !formData.password) {
      Alert.alert('Hata', 'Lütfen tüm alanları doldurun');
      return;
    }

    try {
      await login(formData.email, formData.password);
      // Login başarılı olduğunda AuthGuard otomatik yönlendirecek
      // Burada manuel yönlendirme yapmıyoruz
    } catch (error: any) {
      console.error('Login error:', error);
      
      // Supabase hata mesajlarını Türkçe'ye çevir
      let errorMessage = 'Giriş yapılamadı. Lütfen bilgilerinizi kontrol edin.';
      
      if (error.message) {
        if (error.message.includes('Invalid login credentials')) {
          errorMessage = 'E-posta veya şifre hatalı.';
        } else if (error.message.includes('Email not confirmed')) {
          errorMessage = 'E-posta adresinizi doğrulamanız gerekiyor.';
        } else if (error.message.includes('Too many requests')) {
          errorMessage = 'Çok fazla deneme yapıldı. Lütfen bir süre bekleyin.';
        } else if (error.message.includes('User not found')) {
          errorMessage = 'Bu e-posta adresi ile kayıtlı kullanıcı bulunamadı.';
        } else {
          errorMessage = error.message;
        }
      }
      
      Alert.alert('Giriş Hatası', errorMessage);
    }
  };

  const handleGoogleLogin = async () => {
    try {
      console.log('🔵 Google login button pressed');
      await loginWithGoogle();
      console.log('✅ Google login call completed');
      // Not: OAuth tarayıcı açar, dönüşte onAuthStateChange tetiklenir.
      // Yönlendirmeyi AuthGuard yapacak.
    } catch (error: any) {
      console.error('❌ Google login error:', error);
      
      let errorMessage = 'Google ile giriş yapılamadı.';
      
      if (error.message) {
        if (error.message.includes('Giriş iptal edildi')) {
          errorMessage = 'Giriş iptal edildi.';
        } else if (error.message.includes('OAuth URL alınamadı')) {
          errorMessage = 'Google bağlantısı kurulamadı. Lütfen tekrar deneyin.';
        } else if (error.message.includes('Oturum oluşturulamadı')) {
          errorMessage = 'Oturum oluşturulamadı. Lütfen tekrar deneyin.';
        } else {
          errorMessage = error.message;
        }
      }
      
      Alert.alert('Google Giriş Hatası', errorMessage);
    }
  };

  // AuthGuard otomatik yönlendirme yapacak, burada gerek yok

  const handleForgotPassword = () => {
    Alert.alert('Şifre Sıfırlama', 'Şifre sıfırlama özelliği yakında eklenecek.');
  };

  return (
    <SafeAreaView className="flex-1" style={{ backgroundColor: theme.colors.background }}>
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        className="flex-1"
        style={{ backgroundColor: theme.colors.background }}
      >
        <ScrollView 
          className="flex-1 px-5 pb-5"
          contentContainerStyle={{ flexGrow: 1 }}
          showsVerticalScrollIndicator={false}
          style={{ backgroundColor: theme.colors.background }}
        >
          {/* Header */}
          <View className="items-center mt-5 mb-8">
            <View className="items-center">
              <View className="w-15 h-15 rounded-2xl justify-center items-center mb-4" style={{ backgroundColor: '#E6F4FE' }}>
                <Logo size={40} />
              </View>
              <Text className="text-3xl font-bold mb-2" style={{ color: theme.colors.text }}>CoachTale</Text>
              <Text className="text-base mb-1" style={{ color: theme.colors.text }}>
                Profesyonel Öğrenme Platformu
              </Text>
              <Text className="text-sm" style={{ color: theme.colors.textMuted }}>
                • Yapay Zeka Destekli Eğitim Sistemi
              </Text>
            </View>
          </View>

          {/* İstatistik Kartları */}
          <View className="flex-row justify-between mb-8">
            <View className="flex-1 mx-1 p-4 rounded-xl items-center" style={{ backgroundColor: theme.colors.cardBackground }}>
              <Text className="text-2xl mb-2">👥</Text>
              <Text className="text-lg font-bold mb-1" style={{ color: theme.colors.text }}>50K+</Text>
              <Text className="text-xs text-center" style={{ color: theme.colors.textMuted }}>Aktif Öğrenci</Text>
            </View>
            <View className="flex-1 mx-1 p-4 rounded-xl items-center" style={{ backgroundColor: theme.colors.cardBackground }}>
              <Text className="text-2xl mb-2">🏆</Text>
              <Text className="text-lg font-bold mb-1" style={{ color: theme.colors.text }}>1M+</Text>
              <Text className="text-xs text-center" style={{ color: theme.colors.textMuted }}>Çözülen Soru</Text>
            </View>
            <View className="flex-1 mx-1 p-4 rounded-xl items-center" style={{ backgroundColor: theme.colors.cardBackground }}>
              <Text className="text-2xl mb-2">⏰</Text>
              <Text className="text-lg font-bold mb-1" style={{ color: theme.colors.text }}>24/7</Text>
              <Text className="text-xs text-center" style={{ color: theme.colors.textMuted }}>AI Destek</Text>
            </View>
          </View>

          {/* Login Form */}
          <View className="p-5 rounded-2xl mb-8" style={{ backgroundColor: theme.colors.cardBackground }}>
            <View className="flex-row items-center mb-5">
              <Text className="text-xl mr-3">🛡️</Text>
              <Text className="text-lg font-bold" style={{ color: theme.colors.text }}>Güvenli Giriş</Text>
            </View>

            <View className="mb-5">
              <Text className="text-sm font-medium mb-2" style={{ color: theme.colors.text }}>E-posta Adresi</Text>
              <View 
                className="flex-row items-center border rounded-lg px-3 py-3"
                style={{ backgroundColor: theme.colors.inputBackground, borderColor: theme.colors.border }}
              >
                <Text className="text-base mr-3" style={{ color: theme.colors.textMuted }}>✉️</Text>
                <TextInput
                  className="flex-1 text-base"
                  style={{ color: theme.colors.text }}
                  value={formData.email}
                  onChangeText={(value) => handleInputChange('email', value)}
                  placeholder="email@example.com"
                  placeholderTextColor={theme.colors.textMuted}
                  keyboardType="email-address"
                  autoCapitalize="none"
                />
              </View>
            </View>

            <View className="mb-5">
              <Text className="text-sm font-medium mb-2" style={{ color: theme.colors.text }}>Şifre</Text>
              <View 
                className="flex-row items-center border rounded-lg px-3 py-3"
                style={{ backgroundColor: theme.colors.inputBackground, borderColor: theme.colors.border }}
              >
                <Text className="text-base mr-3" style={{ color: theme.colors.textMuted }}>🔒</Text>
                <TextInput
                  className="flex-1 text-base"
                  style={{ color: theme.colors.text }}
                  value={formData.password}
                  onChangeText={(value) => handleInputChange('password', value)}
                  placeholder="Şifrenizi girin"
                  placeholderTextColor={theme.colors.textMuted}
                  secureTextEntry
                />
                <TouchableOpacity>
                  <Text className="text-base ml-3" style={{ color: theme.colors.textMuted }}>👁️</Text>
                </TouchableOpacity>
              </View>
            </View>

            <TouchableOpacity 
              className="flex-row items-center justify-center py-4 pt-6 mt-4 rounded-lg mb-4"
              style={{ backgroundColor: theme.colors.primary }}
              onPress={handleLogin}
              disabled={isLoading}
            >
              <Text className="text-base font-bold text-white">
                {isLoading ? 'Giriş yapılıyor...' : 'Giriş Yap'}
              </Text>
            </TouchableOpacity>

            <Text className="text-center mb-4 text-sm" style={{ color: theme.colors.textMuted }}>veya</Text>

            <TouchableOpacity 
              className="flex-row items-center justify-center py-4 rounded-lg"
              style={{ backgroundColor: '#4285F4' }}
              onPress={handleGoogleLogin}
              disabled={isLoading}
            >
              <Ionicons name="logo-google" size={24} color="#EA4335" style={{ marginRight: 12 }} />
              <Text className="text-base font-medium text-white">
                {isLoading ? 'Bağlanıyor...' : 'Google ile Bağlan'}
              </Text>
            </TouchableOpacity>
          </View>

          {/* Özellik Kartları */}
          <View className="flex-row flex-wrap justify-between mb-8">
            <View className="w-48 p-4 rounded-xl mb-3 items-center" style={{ backgroundColor: theme.colors.cardBackground }}>
              <Text className="text-2xl mb-2">🧠</Text>
              <Text className="text-sm font-bold mb-1 text-center" style={{ color: theme.colors.text }}>AI Mentor</Text>
              <Text className="text-xs text-center leading-4" style={{ color: theme.colors.textMuted }}>
                Yapay zeka destekli öğrenme sistemi
              </Text>
            </View>
            <View className="w-48 p-4 rounded-xl mb-3 items-center" style={{ backgroundColor: theme.colors.cardBackground }}>
              <Text className="text-2xl mb-2">🎯</Text>
              <Text className="text-sm font-bold mb-1 text-center" style={{ color: theme.colors.text }}>Akıllı Analiz</Text>
              <Text className="text-xs text-center leading-4" style={{ color: theme.colors.textMuted }}>
                Detaylı soru ve test çözümleri
              </Text>
            </View>
            <View className="w-48 p-4 rounded-xl mb-3 items-center" style={{ backgroundColor: theme.colors.cardBackground }}>
              <Text className="text-2xl mb-2">🏆</Text>
              <Text className="text-sm font-bold mb-1 text-center" style={{ color: theme.colors.text }}>Başarı Takibi</Text>
              <Text className="text-xs text-center leading-4" style={{ color: theme.colors.textMuted }}>
                İlerleme ve performans analizi
              </Text>
            </View>
            <View className="w-48 p-4 rounded-xl mb-3 items-center" style={{ backgroundColor: theme.colors.cardBackground }}>
              <Text className="text-2xl mb-2">🚀</Text>
              <Text className="text-sm font-bold mb-1 text-center" style={{ color: theme.colors.text }}>Kişisel Plan</Text>
              <Text className="text-xs text-center leading-4" style={{ color: theme.colors.textMuted }}>
                Özelleştirilmiş çalışma programı
              </Text>
            </View>
          </View>

          {/* Register Link */}
          <View className="flex-row justify-center items-center mb-6">
            <Text className="text-sm" style={{ color: theme.colors.textMuted }}>Hesabınız yok mu? </Text>
            <TouchableOpacity onPress={() => router.push('/(auth)/register')}>
              <Text className="text-sm font-bold" style={{ color: theme.colors.primary }}>Kayıt Ol</Text>
            </TouchableOpacity>
          </View>

        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
