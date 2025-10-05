import PaymentForm from '@/components/PaymentForm';
import CollapsibleSection from '@/components/ui/CollapsibleSection';
import Dropdown from '@/components/ui/Dropdown';
import { useAuth } from '@/contexts/AuthContext';
import { useTheme } from '@/contexts/ThemeContext';
import { getAvatarColor, getAvatarUrl, getInitials } from '@/utils/avatarUtils';
import { Ionicons } from '@expo/vector-icons';
import { PLAN_PRICING } from '@infra/stripe/stripeService';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
    Alert,
    Image,
    Modal,
    SafeAreaView,
    ScrollView,
    Switch,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';

export default function ProfileModal() {
  const { theme, themeMode, setThemeMode } = useTheme();
  const { user, updateAvatar, updateSubscriptionPlan, updateProfile } = useAuth();
  const router = useRouter();
  const [isEditing, setIsEditing] = useState(false);
  const [showAvatarOptions, setShowAvatarOptions] = useState(false);
  const [showSubscriptionModal, setShowSubscriptionModal] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<'standard' | 'premium'>('standard');
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly');
  
  const userData = user ? {
    name: user.name,
    email: user.email,
    examType: user.examType,
    avatar: user.avatar,
    avatarSource: user.avatarSource,
    subscription: user.subscriptionPlan.name,
    joinDate: user.createdAt instanceof Date ? user.createdAt.toLocaleDateString('tr-TR') : new Date(user.createdAt).toLocaleDateString('tr-TR'),
  } : {
    name: 'Kullanıcı',
    email: 'user@coachtale.com',
    examType: 'TYT',
    avatar: '',
    avatarSource: 'default' as const,
    subscription: 'Ücretsiz',
    joinDate: 'Bilinmiyor',
  };

  const [formData, setFormData] = useState(userData);
  const [expandedSections, setExpandedSections] = useState({
    profile: true,
    education: false,
    theme: false,
    account: false,
    notifications: false,
    security: false,
    dangerous: false,
  });

  const handleSave = async () => {
    try {
      await updateProfile({
        name: formData.name,
        email: formData.email,
        examType: formData.examType as any,
      });
      setIsEditing(false);
      Alert.alert('Başarılı', 'Profil bilgileriniz güncellendi!');
    } catch (error) {
      console.error('Profile save error:', error);
      Alert.alert('Hata', 'Profil güncellenirken bir hata oluştu.');
    }
  };

  const handleCancel = () => {
    setFormData(userData);
    setIsEditing(false);
  };

  const handleAvatarChange = async (source: 'google' | 'default' | 'custom', url?: string) => {
    try {
      if (source === 'default') {
        const defaultUrl = getAvatarUrl({ source: 'default', name: userData.name });
        await updateAvatar(defaultUrl, 'default');
      } else if (source === 'custom' && url) {
        await updateAvatar(url, 'custom');
      }
      setShowAvatarOptions(false);
      Alert.alert('Başarılı', 'Profil fotoğrafınız güncellendi!');
    } catch (error) {
      console.error('Avatar update error:', error);
      Alert.alert('Hata', 'Profil fotoğrafı güncellenirken bir hata oluştu.');
    }
  };

  const handleSubscriptionChange = () => {
    setShowSubscriptionModal(true);
  };

  const handlePlanSelect = (planId: 'standard' | 'premium') => {
    setSelectedPlan(planId);
  };

  const handleBillingCycleChange = (cycle: 'monthly' | 'yearly') => {
    setBillingCycle(cycle);
  };

  const handleSubscriptionUpgrade = () => {
    setShowSubscriptionModal(false);
    setShowPaymentModal(true);
  };

  const handlePaymentSuccess = async (paymentData: any) => {
    try {
      console.log('Payment successful:', paymentData);
      console.log('Upgrading subscription:', { selectedPlan, billingCycle });
      
      const pricing = PLAN_PRICING[selectedPlan];
      const amount = billingCycle === 'yearly' ? pricing.yearly : pricing.monthly;
      
      // Mock subscription upgrade
      await new Promise(resolve => setTimeout(resolve, 2000));
      // Kullanıcının planını anında güncelle
      await updateSubscriptionPlan(selectedPlan);
      
      setShowPaymentModal(false);
      Alert.alert(
        'Başarılı!', 
        `${selectedPlan === 'standard' ? 'Standart' : 'Premium'} planına başarıyla geçtiniz!\n\nÖdenen tutar: $${amount} ${billingCycle === 'yearly' ? '/yıl' : '/ay'}`
      );
    } catch (error) {
      console.error('Subscription upgrade error:', error);
      Alert.alert('Hata', 'Abonelik güncellenirken bir hata oluştu.');
    }
  };

  const handleLogout = async () => {
    Alert.alert(
      'Çıkış Yap',
      'Hesabınızdan çıkış yapmak istediğinizden emin misiniz?',
      [
        { text: 'İptal', style: 'cancel' },
        { text: 'Çıkış Yap', style: 'destructive', onPress: async () => {
          try {
            await logout();
            router.replace('/(auth)/login');
          } catch (error) {
            console.error('Logout error:', error);
            Alert.alert('Hata', 'Çıkış yapılırken bir hata oluştu.');
          }
        }}
      ]
    );
  };

  const handleDeleteAccount = () => {
    Alert.alert(
      'Hesabı Sil',
      'Hesabınızı kalıcı olarak silmek istediğinizden emin misiniz? Bu işlem geri alınamaz!',
      [
        { text: 'İptal', style: 'cancel' },
        { text: 'Sil', style: 'destructive', onPress: () => {
          // Delete account logic here
          console.log('Account deleted');
          router.back();
        }}
      ]
    );
  };

  const toggleSection = (section: keyof typeof expandedSections) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  const themeOptions = [
    { 
      value: 'system', 
      label: 'Sistem Teması', 
      icon: 'phone-portrait', 
      description: 'Cihaz ayarını takip et' 
    },
    { 
      value: 'light', 
      label: 'Açık Tema', 
      icon: 'sunny', 
      description: 'Her zaman açık tema kullan' 
    },
    { 
      value: 'dark', 
      label: 'Koyu Tema', 
      icon: 'moon', 
      description: 'Her zaman koyu tema kullan' 
    },
  ];

  const ProfileSection = ({ title, children, icon }: { title: string; children: React.ReactNode; icon: string }) => (
    <View 
      className="p-5 rounded-2xl border mb-4"
      style={{ 
        backgroundColor: theme.colors.cardBackground,
        borderColor: theme.colors.border 
      }}
    >
      <View className="flex-row items-center mb-4">
        <Ionicons 
          name={icon as any} 
          size={20} 
          color={theme.colors.primary} 
          style={{ marginRight: 8 }}
        />
        <Text className="text-lg font-bold" style={{ color: theme.colors.text }}>
          {title}
        </Text>
      </View>
      {children}
    </View>
  );

  const ProfileField = ({ label, value, onChangeText, editable = true, keyboardType = 'default' }: {
    label: string;
    value: string;
    onChangeText?: (text: string) => void;
    editable?: boolean;
    keyboardType?: 'default' | 'email-address' | 'phone-pad' | 'numeric';
  }) => (
    <View className="mb-4">
      <Text className="text-sm font-medium mb-2" style={{ color: theme.colors.text }}>
        {label}
      </Text>
      {isEditing && editable ? (
        <TextInput
          className="p-3 rounded-xl border"
          style={{ 
            backgroundColor: theme.colors.inputBackground,
            borderColor: theme.colors.border,
            color: theme.colors.text
          }}
          value={value}
          onChangeText={onChangeText}
          keyboardType={keyboardType}
          placeholderTextColor={theme.colors.textMuted}
        />
      ) : (
        <Text className="text-sm p-3 rounded-xl" style={{ 
          backgroundColor: theme.colors.inputBackground,
          color: theme.colors.text 
        }}>
          {value}
        </Text>
      )}
    </View>
  );

  return (
    <Modal
      visible={true}
      animationType="slide"
      presentationStyle="pageSheet"
    >
      <SafeAreaView className="flex-1" style={{ backgroundColor: theme.colors.background }}>
        {/* Header */}
        <View 
          className="px-5 py-4 border-b flex-row items-center justify-between"
          style={{ borderBottomColor: theme.colors.border }}
        >
          <TouchableOpacity
            onPress={() => router.back()}
            className="p-2 rounded-full"
            style={{ backgroundColor: theme.colors.inputBackground }}
          >
            <Ionicons name="close" size={24} color={theme.colors.text} />
          </TouchableOpacity>
          <Text className="text-lg font-bold" style={{ color: theme.colors.text }}>
            Profil
          </Text>
          <View style={{ width: 40 }} />
        </View>

        <ScrollView 
          className="flex-1 px-5"
          contentContainerStyle={{ paddingBottom: 120 }}
          showsVerticalScrollIndicator={false}
        >
          {/* Profil Fotoğrafı ve Temel Bilgiler */}
          <CollapsibleSection
            title="Profil Bilgileri"
            icon="person-circle"
            isExpanded={expandedSections.profile}
            onToggle={(expanded) => toggleSection('profile')}
            badge={isEditing ? "Düzenle" : undefined}
          >
            <View className="items-center mb-6">
              <TouchableOpacity
                onPress={() => setShowAvatarOptions(true)}
                className="relative"
              >
                <View 
                  className="w-24 h-24 rounded-full items-center justify-center mb-2"
                  style={{ 
                    backgroundColor: userData.avatarSource === 'default' 
                      ? getAvatarColor(userData.name) 
                      : theme.colors.primary 
                  }}
                >
                  {userData.avatar && userData.avatarSource !== 'default' ? (
                    <Image
                      source={{ uri: userData.avatar }}
                      className="w-24 h-24 rounded-full"
                      style={{ width: 96, height: 96 }}
                    />
                  ) : (
                    <Text className="text-2xl font-bold" style={{ color: '#FFFFFF' }}>
                      {getInitials(userData.name)}
                    </Text>
                  )}
                </View>
                <View 
                  className="absolute -bottom-1 -right-1 w-8 h-8 rounded-full items-center justify-center"
                  style={{ backgroundColor: theme.colors.primary }}
                >
                  <Ionicons name="camera" size={16} color="#FFFFFF" />
                </View>
              </TouchableOpacity>
              <Text className="text-lg font-bold" style={{ color: theme.colors.text }}>
                {userData.name}
              </Text>
              <Text className="text-sm" style={{ color: theme.colors.textMuted }}>
                {userData.examType}
              </Text>
              <View 
                className="px-3 py-1 rounded-full mt-2"
                style={{ backgroundColor: theme.colors.primary }}
              >
                <Text className="text-xs font-bold" style={{ color: '#FFFFFF' }}>
                  {userData.subscription}
                </Text>
              </View>
            </View>

            <ProfileField
              label="Ad Soyad"
              value={formData.name}
              onChangeText={(text) => setFormData({ ...formData, name: text })}
            />
            <ProfileField
              label="E-posta"
              value={formData.email}
              onChangeText={(text) => setFormData({ ...formData, email: text })}
              keyboardType="email-address"
            />
            <ProfileField
              label="Telefon"
              value={formData.phone}
              onChangeText={(text) => setFormData({ ...formData, phone: text })}
              keyboardType="phone-pad"
            />
          </CollapsibleSection>

          {/* Eğitim Bilgileri */}
          <CollapsibleSection
            title="Eğitim Bilgileri"
            icon="school"
            isExpanded={expandedSections.education}
            onToggle={(expanded) => toggleSection('education')}
          >
            <ProfileField
              label="Sınav Türü"
              value={formData.examType}
              onChangeText={(text) => setFormData({ ...formData, examType: text })}
            />
            <ProfileField
              label="Sınıf"
              value={formData.grade}
              onChangeText={(text) => setFormData({ ...formData, grade: text })}
            />
            <ProfileField
              label="Okul"
              value={formData.school}
              onChangeText={(text) => setFormData({ ...formData, school: text })}
            />
          </CollapsibleSection>

          {/* Tema Ayarları */}
          <CollapsibleSection
            title="Tema Ayarları"
            icon="color-palette"
            isExpanded={expandedSections.theme}
            onToggle={(expanded) => toggleSection('theme')}
          >
            <View className="mb-4">
              <Text className="text-sm font-medium mb-3" style={{ color: theme.colors.text }}>
                Tema Tercihi
              </Text>
              <Dropdown
                options={themeOptions}
                selectedValue={themeMode}
                onSelect={(value) => setThemeMode(value as any)}
                placeholder="Tema seçiniz"
              />
            </View>
          </CollapsibleSection>

          {/* Hesap Bilgileri */}
          <CollapsibleSection
            title="Hesap Bilgileri"
            icon="settings"
            isExpanded={expandedSections.account}
            onToggle={(expanded) => toggleSection('account')}
          >
            <ProfileField
              label="Üyelik Türü"
              value={formData.subscription}
              editable={false}
            />
            <ProfileField
              label="Katılım Tarihi"
              value={formData.joinDate}
              editable={false}
            />
            <ProfileField
              label="Veli E-posta"
              value={formData.parentEmail}
              onChangeText={(text) => setFormData({ ...formData, parentEmail: text })}
              keyboardType="email-address"
            />
            
            {/* Paket Değişikliği */}
            <TouchableOpacity 
              className="flex-row items-center justify-between p-4 rounded-xl mt-4"
              style={{ backgroundColor: theme.colors.primary + '20' }}
              onPress={handleSubscriptionChange}
            >
              <View className="flex-row items-center">
                <Ionicons name="card" size={20} color={theme.colors.primary} style={{ marginRight: 12 }} />
                <View>
                  <Text className="text-sm font-medium" style={{ color: theme.colors.text }}>
                    Paket Değiştir
                  </Text>
                  <Text className="text-xs" style={{ color: theme.colors.textMuted }}>
                    Standart veya Premium plana geç
                  </Text>
                </View>
              </View>
              <Ionicons name="chevron-forward" size={20} color={theme.colors.primary} />
            </TouchableOpacity>
          </CollapsibleSection>

          {/* Bildirim Ayarları */}
          <CollapsibleSection
            title="Bildirim Ayarları"
            icon="notifications"
            isExpanded={expandedSections.notifications}
            onToggle={(expanded) => toggleSection('notifications')}
          >
            <View className="flex-row justify-between items-center mb-4">
              <View className="flex-1">
                <Text className="text-sm font-medium" style={{ color: theme.colors.text }}>
                  Push Bildirimleri
                </Text>
                <Text className="text-xs" style={{ color: theme.colors.textMuted }}>
                  Test hatırlatmaları ve güncellemeler
                </Text>
              </View>
              <Switch
                value={true}
                onValueChange={() => {}}
                trackColor={{ false: theme.colors.border, true: theme.colors.primary }}
                thumbColor={theme.colors.background}
              />
            </View>
            
            <View className="flex-row justify-between items-center mb-4">
              <View className="flex-1">
                <Text className="text-sm font-medium" style={{ color: theme.colors.text }}>
                  E-posta Bildirimleri
                </Text>
                <Text className="text-xs" style={{ color: theme.colors.textMuted }}>
                  Haftalık raporlar ve duyurular
                </Text>
              </View>
              <Switch
                value={true}
                onValueChange={() => {}}
                trackColor={{ false: theme.colors.border, true: theme.colors.primary }}
                thumbColor={theme.colors.background}
              />
            </View>

            <View className="flex-row justify-between items-center">
              <View className="flex-1">
                <Text className="text-sm font-medium" style={{ color: theme.colors.text }}>
                  Veli Bildirimleri
                </Text>
                <Text className="text-xs" style={{ color: theme.colors.textMuted }}>
                  Velilere performans raporları
                </Text>
              </View>
              <Switch
                value={false}
                onValueChange={() => {}}
                trackColor={{ false: theme.colors.border, true: theme.colors.primary }}
                thumbColor={theme.colors.background}
              />
            </View>
          </CollapsibleSection>

          {/* Güvenlik */}
          <CollapsibleSection
            title="Güvenlik"
            icon="shield-checkmark"
            isExpanded={expandedSections.security}
            onToggle={(expanded) => toggleSection('security')}
          >
            <TouchableOpacity 
              className="flex-row items-center justify-between p-4 rounded-xl mb-3"
              style={{ backgroundColor: theme.colors.inputBackground }}
            >
              <View className="flex-row items-center">
                <Ionicons name="key" size={20} color={theme.colors.primary} style={{ marginRight: 12 }} />
                <View>
                  <Text className="text-sm font-medium" style={{ color: theme.colors.text }}>
                    Şifre Değiştir
                  </Text>
                  <Text className="text-xs" style={{ color: theme.colors.textMuted }}>
                    Hesap güvenliğiniz için
                  </Text>
                </View>
              </View>
              <Ionicons name="chevron-forward" size={20} color={theme.colors.textMuted} />
            </TouchableOpacity>

            <TouchableOpacity 
              className="flex-row items-center justify-between p-4 rounded-xl"
              style={{ backgroundColor: theme.colors.inputBackground }}
            >
              <View className="flex-row items-center">
                <Ionicons name="finger-print" size={20} color={theme.colors.primary} style={{ marginRight: 12 }} />
                <View>
                  <Text className="text-sm font-medium" style={{ color: theme.colors.text }}>
                    Biyometrik Giriş
                  </Text>
                  <Text className="text-xs" style={{ color: theme.colors.textMuted }}>
                    Parmak izi ile hızlı giriş
                  </Text>
                </View>
              </View>
              <Switch
                value={false}
                onValueChange={() => {}}
                trackColor={{ false: theme.colors.border, true: theme.colors.primary }}
                thumbColor={theme.colors.background}
              />
            </TouchableOpacity>
          </CollapsibleSection>

          {/* Düzenleme Butonları */}
          <View className="mb-6">
            {isEditing ? (
              <View className="flex-row space-x-3">
                <TouchableOpacity
                  className="flex-1 py-4 rounded-2xl border"
                  style={{ borderColor: theme.colors.border }}
                  onPress={handleCancel}
                >
                  <Text className="text-center font-bold" style={{ color: theme.colors.text }}>
                    İptal
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  className="flex-1 py-4 rounded-2xl"
                  style={{ backgroundColor: theme.colors.primary }}
                  onPress={handleSave}
                >
                  <Text className="text-center font-bold" style={{ color: '#FFFFFF' }}>
                    Kaydet
                  </Text>
                </TouchableOpacity>
              </View>
            ) : (
              <TouchableOpacity
                className="py-4 rounded-2xl border"
                style={{ 
                  backgroundColor: theme.colors.primary,
                  borderColor: theme.colors.primary 
                }}
                onPress={() => setIsEditing(true)}
              >
                <Text className="text-center font-bold" style={{ color: '#FFFFFF' }}>
                  Profili Düzenle
                </Text>
              </TouchableOpacity>
            )}
          </View>

          {/* Tehlikeli İşlemler */}
          <CollapsibleSection
            title="Tehlikeli İşlemler"
            icon="warning"
            isExpanded={expandedSections.dangerous}
            onToggle={(expanded) => toggleSection('dangerous')}
          >
            <TouchableOpacity 
              className="flex-row items-center justify-between p-4 rounded-xl mb-3"
              style={{ backgroundColor: theme.colors.error + '20' }}
              onPress={handleLogout}
            >
              <View className="flex-row items-center">
                <Ionicons name="log-out" size={20} color={theme.colors.error} style={{ marginRight: 12 }} />
                <Text className="text-sm font-medium" style={{ color: theme.colors.error }}>
                  Çıkış Yap
                </Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color={theme.colors.error} />
            </TouchableOpacity>

            <TouchableOpacity 
              className="flex-row items-center justify-between p-4 rounded-xl"
              style={{ backgroundColor: theme.colors.error + '20' }}
              onPress={handleDeleteAccount}
            >
              <View className="flex-row items-center">
                <Ionicons name="trash" size={20} color={theme.colors.error} style={{ marginRight: 12 }} />
                <Text className="text-sm font-medium" style={{ color: theme.colors.error }}>
                  Hesabı Sil
                </Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color={theme.colors.error} />
            </TouchableOpacity>
          </CollapsibleSection>
        </ScrollView>

        {/* Paket Değişikliği Modal */}
        <Modal
          visible={showSubscriptionModal}
          transparent={true}
          animationType="slide"
        >
          <View className="flex-1 justify-end" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
            <View 
              className="rounded-t-3xl p-6"
              style={{ backgroundColor: theme.colors.background }}
            >
              {/* Header */}
              <View className="flex-row items-center justify-between mb-6">
                <Text className="text-xl font-bold" style={{ color: theme.colors.text }}>
                  Paket Değiştir
                </Text>
                <TouchableOpacity
                  onPress={() => setShowSubscriptionModal(false)}
                  className="p-2 rounded-full"
                  style={{ backgroundColor: theme.colors.inputBackground }}
                >
                  <Ionicons name="close" size={24} color={theme.colors.text} />
                </TouchableOpacity>
              </View>

              {/* Plan Seçimi */}
              <View className="mb-6">
                <Text className="text-lg font-semibold mb-4" style={{ color: theme.colors.text }}>
                  Plan Seçin
                </Text>
                
                {/* Standard Plan */}
                <TouchableOpacity
                  className={`p-4 rounded-2xl border-2 mb-3 ${
                    selectedPlan === 'standard' ? 'border-primary' : 'border-border'
                  }`}
                  style={{
                    backgroundColor: selectedPlan === 'standard' ? theme.colors.primary + '10' : theme.colors.cardBackground,
                    borderColor: selectedPlan === 'standard' ? theme.colors.primary : theme.colors.border,
                  }}
                  onPress={() => handlePlanSelect('standard')}
                >
                  <View className="flex-row items-center justify-between">
                    <View className="flex-1">
                      <Text className="text-lg font-bold" style={{ color: theme.colors.text }}>
                        Standart Plan
                      </Text>
                      <Text className="text-sm" style={{ color: theme.colors.textMuted }}>
                        Haftalık 20 sohbet, 15 kamera soru
                      </Text>
                    </View>
                    <View className="items-end">
                      <Text className="text-xl font-bold" style={{ color: theme.colors.primary }}>
                        $15
                      </Text>
                      <Text className="text-xs" style={{ color: theme.colors.textMuted }}>
                        /ay
                      </Text>
                    </View>
                  </View>
                </TouchableOpacity>

                {/* Premium Plan */}
                <TouchableOpacity
                  className={`p-4 rounded-2xl border-2 ${
                    selectedPlan === 'premium' ? 'border-primary' : 'border-border'
                  }`}
                  style={{
                    backgroundColor: selectedPlan === 'premium' ? theme.colors.primary + '10' : theme.colors.cardBackground,
                    borderColor: selectedPlan === 'premium' ? theme.colors.primary : theme.colors.border,
                  }}
                  onPress={() => handlePlanSelect('premium')}
                >
                  <View className="flex-row items-center justify-between">
                    <View className="flex-1">
                      <Text className="text-lg font-bold" style={{ color: theme.colors.text }}>
                        Premium Plan
                      </Text>
                      <Text className="text-sm" style={{ color: theme.colors.textMuted }}>
                        Sınırsız sohbet ve kamera soru
                      </Text>
                    </View>
                    <View className="items-end">
                      <Text className="text-xl font-bold" style={{ color: theme.colors.primary }}>
                        $25
                      </Text>
                      <Text className="text-xs" style={{ color: theme.colors.textMuted }}>
                        /ay
                      </Text>
                    </View>
                  </View>
                </TouchableOpacity>
              </View>

              {/* Billing Cycle Seçimi */}
              <View className="mb-6">
                <Text className="text-lg font-semibold mb-4" style={{ color: theme.colors.text }}>
                  Ödeme Döngüsü
                </Text>
                
                <View className="flex-row space-x-3">
                  <TouchableOpacity
                    className={`flex-1 p-4 rounded-2xl border-2 ${
                      billingCycle === 'monthly' ? 'border-primary' : 'border-border'
                    }`}
                    style={{
                      backgroundColor: billingCycle === 'monthly' ? theme.colors.primary + '10' : theme.colors.cardBackground,
                      borderColor: billingCycle === 'monthly' ? theme.colors.primary : theme.colors.border,
                    }}
                    onPress={() => handleBillingCycleChange('monthly')}
                  >
                    <Text className="text-center font-bold" style={{ color: theme.colors.text }}>
                      Aylık
                    </Text>
                  </TouchableOpacity>
                  
                  <TouchableOpacity
                    className={`flex-1 p-4 rounded-2xl border-2 ${
                      billingCycle === 'yearly' ? 'border-primary' : 'border-border'
                    }`}
                    style={{
                      backgroundColor: billingCycle === 'yearly' ? theme.colors.primary + '10' : theme.colors.cardBackground,
                      borderColor: billingCycle === 'yearly' ? theme.colors.primary : theme.colors.border,
                    }}
                    onPress={() => handleBillingCycleChange('yearly')}
                  >
                    <View className="items-center">
                      <Text className="font-bold" style={{ color: theme.colors.text }}>
                        Yıllık
                      </Text>
                      <Text className="text-xs" style={{ color: theme.colors.primary }}>
                        2 ay bedava!
                      </Text>
                    </View>
                  </TouchableOpacity>
                </View>
              </View>

              {/* Fiyat Özeti */}
              <View 
                className="p-4 rounded-2xl mb-6"
                style={{ backgroundColor: theme.colors.inputBackground }}
              >
                <Text className="text-lg font-semibold mb-2" style={{ color: theme.colors.text }}>
                  Fiyat Özeti
                </Text>
                <View className="flex-row justify-between items-center">
                  <Text style={{ color: theme.colors.text }}>
                    {selectedPlan === 'standard' ? 'Standart' : 'Premium'} Plan
                  </Text>
                  <Text className="text-xl font-bold" style={{ color: theme.colors.primary }}>
                    ${billingCycle === 'yearly' ? PLAN_PRICING[selectedPlan].yearly : PLAN_PRICING[selectedPlan].monthly}
                    <Text className="text-sm font-normal" style={{ color: theme.colors.textMuted }}>
                      /{billingCycle === 'yearly' ? 'yıl' : 'ay'}
                    </Text>
                  </Text>
                </View>
                {billingCycle === 'yearly' && (
                  <Text className="text-sm mt-2" style={{ color: theme.colors.primary }}>
                    💰 2 ay bedava! Aylık ${PLAN_PRICING[selectedPlan].monthly} yerine ${Math.round(PLAN_PRICING[selectedPlan].yearly / 12)}/ay
                  </Text>
                )}
              </View>

              {/* Action Buttons */}
              <View className="flex-row space-x-3">
                <TouchableOpacity
                  className="flex-1 py-4 rounded-2xl border"
                  style={{ borderColor: theme.colors.border }}
                  onPress={() => setShowSubscriptionModal(false)}
                >
                  <Text className="text-center font-bold" style={{ color: theme.colors.text }}>
                    İptal
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  className="flex-1 py-4 rounded-2xl"
                  style={{ backgroundColor: theme.colors.primary }}
                  onPress={handleSubscriptionUpgrade}
                >
                  <Text className="text-center font-bold" style={{ color: '#FFFFFF' }}>
                    Paketi Değiştir
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </Modal>

        {/* Avatar Seçenekleri Modal */}
        <Modal
          visible={showAvatarOptions}
          transparent={true}
          animationType="fade"
        >
          <View className="flex-1 justify-center items-center" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
            <View 
              className="w-80 p-6 rounded-2xl"
              style={{ backgroundColor: theme.colors.cardBackground }}
            >
              <Text className="text-lg font-bold text-center mb-4" style={{ color: theme.colors.text }}>
                Profil Fotoğrafı Seç
              </Text>
              
              <TouchableOpacity
                className="flex-row items-center p-4 rounded-xl mb-3"
                style={{ backgroundColor: theme.colors.inputBackground }}
                onPress={() => handleAvatarChange('default')}
              >
                <View 
                  className="w-12 h-12 rounded-full items-center justify-center mr-4"
                  style={{ backgroundColor: getAvatarColor(userData.name) }}
                >
                  <Text className="text-lg font-bold" style={{ color: '#FFFFFF' }}>
                    {getInitials(userData.name)}
                  </Text>
                </View>
                <View className="flex-1">
                  <Text className="text-sm font-medium" style={{ color: theme.colors.text }}>
                    Varsayılan Avatar
                  </Text>
                  <Text className="text-xs" style={{ color: theme.colors.textMuted }}>
                    İsminizin baş harfleri ile
                  </Text>
                </View>
              </TouchableOpacity>

              {userData.avatarSource === 'google' && (
                <TouchableOpacity
                  className="flex-row items-center p-4 rounded-xl mb-3"
                  style={{ backgroundColor: theme.colors.inputBackground }}
                  onPress={() => handleAvatarChange('google')}
                >
                  <Image
                    source={{ uri: userData.avatar }}
                    className="w-12 h-12 rounded-full mr-4"
                    style={{ width: 48, height: 48 }}
                  />
                  <View className="flex-1">
                    <Text className="text-sm font-medium" style={{ color: theme.colors.text }}>
                      Google Profil Fotoğrafı
                    </Text>
                    <Text className="text-xs" style={{ color: theme.colors.textMuted }}>
                      Google hesabınızdaki fotoğraf
                    </Text>
                  </View>
                </TouchableOpacity>
              )}

              <TouchableOpacity
                className="flex-row items-center p-4 rounded-xl mb-4"
                style={{ backgroundColor: theme.colors.inputBackground }}
                onPress={() => {
                  // TODO: Galeri/kamera seçimi
                  Alert.alert('Yakında', 'Özel fotoğraf yükleme özelliği yakında eklenecek!');
                }}
              >
                <View 
                  className="w-12 h-12 rounded-full items-center justify-center mr-4"
                  style={{ backgroundColor: theme.colors.primary }}
                >
                  <Ionicons name="camera" size={24} color="#FFFFFF" />
                </View>
                <View className="flex-1">
                  <Text className="text-sm font-medium" style={{ color: theme.colors.text }}>
                    Özel Fotoğraf
                  </Text>
                  <Text className="text-xs" style={{ color: theme.colors.textMuted }}>
                    Galeri veya kamera
                  </Text>
                </View>
              </TouchableOpacity>

              <TouchableOpacity
                className="py-3 rounded-xl"
                style={{ backgroundColor: theme.colors.border }}
                onPress={() => setShowAvatarOptions(false)}
              >
                <Text className="text-center font-medium" style={{ color: theme.colors.text }}>
                  İptal
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>

        {/* Payment Form Modal */}
        <PaymentForm
          visible={showPaymentModal}
          onClose={() => setShowPaymentModal(false)}
          onSuccess={handlePaymentSuccess}
          planName={selectedPlan === 'standard' ? 'Standart' : 'Premium'}
          amount={billingCycle === 'yearly' ? PLAN_PRICING[selectedPlan].yearly : PLAN_PRICING[selectedPlan].monthly}
          currency="USD"
          billingCycle={billingCycle}
        />
      </SafeAreaView>
    </Modal>
  );
}
