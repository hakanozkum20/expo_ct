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

interface RegisterFormData {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
}

export default function RegisterScreen() {
  const [formData, setFormData] = useState<RegisterFormData>({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });

  const { register, loginWithGoogle, isLoading, isAuthenticated } = useAuth();
  const { theme } = useTheme();

  const handleInputChange = (field: keyof RegisterFormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const validateForm = (): boolean => {
    if (!formData.name.trim()) {
      Alert.alert('Hata', 'Lütfen adınızı girin');
      return false;
    }
    
    if (!formData.email.trim()) {
      Alert.alert('Hata', 'Lütfen e-posta adresinizi girin');
      return false;
    }
    
    if (!formData.email.includes('@')) {
      Alert.alert('Hata', 'Lütfen geçerli bir e-posta adresi girin');
      return false;
    }
    
    if (!formData.password) {
      Alert.alert('Hata', 'Lütfen şifrenizi girin');
      return false;
    }
    
    if (formData.password.length < 6) {
      Alert.alert('Hata', 'Şifre en az 6 karakter olmalıdır');
      return false;
    }
    
    if (formData.password !== formData.confirmPassword) {
      Alert.alert('Hata', 'Şifreler eşleşmiyor');
      return false;
    }
    
    return true;
  };

  const handleRegister = async () => {
    if (!validateForm()) return;

    try {
      await register(formData.email, formData.password, formData.name);
      Alert.alert('Başarılı', 'Hesabınız oluşturuldu! Giriş yapabilirsiniz.');
      // AuthGuard otomatik yönlendirecek
    } catch (error: any) {
      console.error('Register error:', error);
      
      // Supabase hata mesajlarını Türkçe'ye çevir
      let errorMessage = 'Kayıt olunamadı. Lütfen tekrar deneyin.';
      
      if (error.message) {
        if (error.message.includes('User already registered')) {
          errorMessage = 'Bu e-posta adresi ile zaten kayıtlı bir hesap var.';
        } else if (error.message.includes('Password should be at least')) {
          errorMessage = 'Şifre en az 6 karakter olmalıdır.';
        } else if (error.message.includes('Invalid email')) {
          errorMessage = 'Geçerli bir e-posta adresi girin.';
        } else if (error.message.includes('Signup is disabled')) {
          errorMessage = 'Kayıt işlemi şu anda devre dışı.';
        } else if (error.message.includes('Email rate limit exceeded')) {
          errorMessage = 'Çok fazla e-posta gönderildi. Lütfen bir süre bekleyin.';
        } else {
          errorMessage = error.message;
        }
      }
      
      Alert.alert('Kayıt Hatası', errorMessage);
    }
  };

  const handleGoogleLogin = async () => {
    try {
      console.log('🔵 Google login button pressed');
      await loginWithGoogle();
      console.log('✅ Google login call completed');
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
                Hesap Oluştur
              </Text>
              <Text className="text-sm" style={{ color: theme.colors.textMuted }}>
                Eğitim yolculuğunuza başlayın
              </Text>
            </View>
          </View>

          {/* Register Form */}
          <View className="p-5 rounded-2xl mb-8" style={{ backgroundColor: theme.colors.cardBackground }}>
            <View className="flex-row items-center mb-5">
              <Text className="text-xl mr-3">👤</Text>
              <Text className="text-lg font-bold" style={{ color: theme.colors.text }}>Kişisel Bilgiler</Text>
            </View>

            <View className="mb-4">
              <Text className="text-sm font-medium mb-2" style={{ color: theme.colors.text }}>Ad Soyad</Text>
              <View 
                className="flex-row items-center border rounded-lg px-3 py-3"
                style={{ backgroundColor: theme.colors.inputBackground, borderColor: theme.colors.border }}
              >
                <Text className="text-base mr-3" style={{ color: theme.colors.textMuted }}>👤</Text>
                <TextInput
                  className="flex-1 text-base"
                  style={{ color: theme.colors.text }}
                  value={formData.name}
                  onChangeText={(value) => handleInputChange('name', value)}
                  placeholder="Adınız ve soyadınız"
                  placeholderTextColor={theme.colors.textMuted}
                  autoCapitalize="words"
                />
              </View>
            </View>

            <View className="mb-4">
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

            <View className="mb-4">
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
                  placeholder="En az 6 karakter"
                  placeholderTextColor={theme.colors.textMuted}
                  secureTextEntry
                />
              </View>
            </View>

            <View className="mb-5">
              <Text className="text-sm font-medium mb-2" style={{ color: theme.colors.text }}>Şifre Tekrar</Text>
              <View 
                className="flex-row items-center border rounded-lg px-3 py-3"
                style={{ backgroundColor: theme.colors.inputBackground, borderColor: theme.colors.border }}
              >
                <Text className="text-base mr-3" style={{ color: theme.colors.textMuted }}>🔒</Text>
                <TextInput
                  className="flex-1 text-base"
                  style={{ color: theme.colors.text }}
                  value={formData.confirmPassword}
                  onChangeText={(value) => handleInputChange('confirmPassword', value)}
                  placeholder="Şifrenizi tekrar girin"
                  placeholderTextColor={theme.colors.textMuted}
                  secureTextEntry
                />
              </View>
            </View>

            <TouchableOpacity 
              className="flex-row items-center justify-center py-4 pt-6 mt-4 rounded-lg mb-4"
              style={{ backgroundColor: theme.colors.primary }}
              onPress={handleRegister}
              disabled={isLoading}
            >
              <Text className="text-base font-bold text-white">
                {isLoading ? 'Hesap Oluşturuluyor...' : 'Hesap Oluştur'}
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
                {isLoading ? 'Bağlanıyor...' : 'Google ile Kayıt Ol'}
              </Text>
            </TouchableOpacity>
          </View>

          {/* Login Link */}
          <View className="flex-row justify-center items-center mb-8">
            <Text className="text-sm" style={{ color: theme.colors.textMuted }}>Zaten hesabınız var mı? </Text>
            <TouchableOpacity onPress={() => router.back()}>
              <Text className="text-sm font-bold" style={{ color: theme.colors.primary }}>Giriş Yap</Text>
            </TouchableOpacity>
          </View>

          {/* Özellik Kartları */}
          <View className="flex-row flex-wrap justify-between mb-8">
            <View className="w-48 p-4 rounded-xl mb-3 items-center" style={{ backgroundColor: theme.colors.cardBackground }}>
              <Text className="text-2xl mb-2">🎯</Text>
              <Text className="text-sm font-bold mb-1 text-center" style={{ color: theme.colors.text }}>Kişisel Plan</Text>
              <Text className="text-xs text-center leading-4" style={{ color: theme.colors.textMuted }}>
                Size özel çalışma programı
              </Text>
            </View>
            <View className="w-48 p-4 rounded-xl mb-3 items-center" style={{ backgroundColor: theme.colors.cardBackground }}>
              <Text className="text-2xl mb-2">🤖</Text>
              <Text className="text-sm font-bold mb-1 text-center" style={{ color: theme.colors.text }}>AI Mentor</Text>
              <Text className="text-xs text-center leading-4" style={{ color: theme.colors.textMuted }}>
                7/24 yapay zeka desteği
              </Text>
            </View>
            <View className="w-48 p-4 rounded-xl mb-3 items-center" style={{ backgroundColor: theme.colors.cardBackground }}>
              <Text className="text-2xl mb-2">📊</Text>
              <Text className="text-sm font-bold mb-1 text-center" style={{ color: theme.colors.text }}>Analiz</Text>
              <Text className="text-xs text-center leading-4" style={{ color: theme.colors.textMuted }}>
                Detaylı performans takibi
              </Text>
            </View>
            <View className="w-48 p-4 rounded-xl mb-3 items-center" style={{ backgroundColor: theme.colors.cardBackground }}>
              <Text className="text-2xl mb-2">🏆</Text>
              <Text className="text-sm font-bold mb-1 text-center" style={{ color: theme.colors.text }}>Başarı</Text>
              <Text className="text-xs text-center leading-4" style={{ color: theme.colors.textMuted }}>
                Hedeflerinize ulaşın
              </Text>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
