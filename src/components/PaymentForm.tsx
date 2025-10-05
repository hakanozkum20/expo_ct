import { useTheme } from '@/contexts/ThemeContext';
import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import {
    Alert,
    Modal,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';

interface PaymentFormProps {
  visible: boolean;
  onClose: () => void;
  onSuccess: (paymentData: PaymentData) => void;
  planName: string;
  amount: number;
  currency: string;
  billingCycle: 'monthly' | 'yearly';
}

interface PaymentData {
  cardNumber: string;
  expiryDate: string;
  cvv: string;
  cardholderName: string;
  email: string;
}

// Stripe test kartları
const TEST_CARDS = [
  {
    name: 'Visa Başarılı',
    number: '4242424242424242',
    expiry: '12/25',
    cvv: '123',
    description: 'Normal ödeme işlemi'
  },
  {
    name: 'Visa 3D Secure',
    number: '4000000000003220',
    expiry: '12/25',
    cvv: '123',
    description: '3D Secure doğrulama gerekli'
  },
  {
    name: 'Visa Yetersiz Bakiye',
    number: '4000000000000002',
    expiry: '12/25',
    cvv: '123',
    description: 'Yetersiz bakiye hatası'
  },
  {
    name: 'Mastercard Başarılı',
    number: '5555555555554444',
    expiry: '12/25',
    cvv: '123',
    description: 'Normal ödeme işlemi'
  },
  {
    name: 'American Express',
    number: '378282246310005',
    expiry: '12/25',
    cvv: '1234',
    description: 'Amex kartı'
  }
];

export default function PaymentForm({
  visible,
  onClose,
  onSuccess,
  planName,
  amount,
  currency,
  billingCycle
}: PaymentFormProps) {
  const { theme } = useTheme();
  const [selectedCard, setSelectedCard] = useState<string | null>(null);
  const [cardData, setCardData] = useState<PaymentData>({
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    cardholderName: '',
    email: ''
  });
  const [isProcessing, setIsProcessing] = useState(false);

  const handleTestCardSelect = (card: typeof TEST_CARDS[0]) => {
    setSelectedCard(card.name);
    setCardData({
      cardNumber: card.number,
      expiryDate: card.expiry,
      cvv: card.cvv,
      cardholderName: 'Test Kullanıcı',
      email: 'test@coachtale.com'
    });
  };

  const formatCardNumber = (text: string) => {
    const cleaned = text.replace(/\s/g, '');
    const match = cleaned.match(/.{1,4}/g);
    return match ? match.join(' ') : cleaned;
  };

  const formatExpiryDate = (text: string) => {
    const cleaned = text.replace(/\D/g, '');
    if (cleaned.length >= 2) {
      return cleaned.substring(0, 2) + '/' + cleaned.substring(2, 4);
    }
    return cleaned;
  };

  const validateForm = () => {
    if (!cardData.cardNumber || !cardData.expiryDate || !cardData.cvv || !cardData.cardholderName || !cardData.email) {
      Alert.alert('Hata', 'Lütfen tüm alanları doldurun');
      return false;
    }

    const cardNumber = cardData.cardNumber.replace(/\s/g, '');
    if (cardNumber.length < 13 || cardNumber.length > 19) {
      Alert.alert('Hata', 'Geçersiz kart numarası');
      return false;
    }

    if (!cardData.email.includes('@')) {
      Alert.alert('Hata', 'Geçersiz email adresi');
      return false;
    }

    return true;
  };

  const handlePayment = async () => {
    if (!validateForm()) return;

    setIsProcessing(true);

    try {
      // Mock Stripe API çağrısı
      await new Promise(resolve => setTimeout(resolve, 2000));

      // Test kartlarına göre farklı sonuçlar
      const cardNumber = cardData.cardNumber.replace(/\s/g, '');
      
      if (cardNumber === '4000000000000002') {
        throw new Error('Yetersiz bakiye');
      }

      if (cardNumber === '4000000000003220') {
        // 3D Secure simülasyonu
        Alert.alert(
          '3D Secure Doğrulama',
          'Banka tarafından SMS ile gönderilen doğrulama kodunu girin',
          [
            {
              text: 'İptal',
              onPress: () => setIsProcessing(false)
            },
            {
              text: 'Doğrula',
              onPress: () => {
                // 3D Secure başarılı
                onSuccess(cardData);
                setIsProcessing(false);
              }
            }
          ]
        );
        return;
      }

      // Başarılı ödeme
      onSuccess(cardData);
      setIsProcessing(false);

    } catch (error) {
      setIsProcessing(false);
      Alert.alert('Ödeme Hatası', error instanceof Error ? error.message : 'Ödeme işlemi başarısız');
    }
  };

  const resetForm = () => {
    setCardData({
      cardNumber: '',
      expiryDate: '',
      cvv: '',
      cardholderName: '',
      email: ''
    });
    setSelectedCard(null);
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="pageSheet"
    >
      <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
        {/* Header */}
        <View style={[styles.header, { borderBottomColor: theme.colors.border }]}>
          <TouchableOpacity onPress={handleClose} style={styles.closeButton}>
            <Ionicons name="close" size={24} color={theme.colors.text} />
          </TouchableOpacity>
          <Text style={[styles.headerTitle, { color: theme.colors.text }]}>
            Ödeme Bilgileri
          </Text>
          <View style={styles.placeholder} />
        </View>

        <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
          {/* Plan Bilgisi */}
          <View style={[styles.planInfo, { backgroundColor: theme.colors.cardBackground }]}>
            <Text style={[styles.planName, { color: theme.colors.text }]}>
              {planName} Planı
            </Text>
            <Text style={[styles.planPrice, { color: theme.colors.primary }]}>
              ${amount} {billingCycle === 'yearly' ? '/yıl' : '/ay'}
            </Text>
            {billingCycle === 'yearly' && (
              <Text style={[styles.discountText, { color: theme.colors.success }]}>
                %17 indirim - 2 ay bedava!
              </Text>
            )}
          </View>

          {/* Test Kartları */}
          <View style={styles.testCardsSection}>
            <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
              Test Kartları (Stripe)
            </Text>
            <Text style={[styles.sectionSubtitle, { color: theme.colors.textMuted }]}>
              Test için aşağıdaki kartlardan birini seçin
            </Text>
            
            {TEST_CARDS.map((card, index) => (
              <TouchableOpacity
                key={index}
                style={[
                  styles.testCard,
                  { 
                    backgroundColor: selectedCard === card.name 
                      ? theme.colors.primary + '10' 
                      : theme.colors.cardBackground,
                    borderColor: selectedCard === card.name 
                      ? theme.colors.primary 
                      : theme.colors.border
                  }
                ]}
                onPress={() => handleTestCardSelect(card)}
              >
                <View style={styles.testCardContent}>
                  <View style={styles.testCardHeader}>
                    <Text style={[styles.testCardName, { color: theme.colors.text }]}>
                      {card.name}
                    </Text>
                    {selectedCard === card.name && (
                      <Ionicons name="checkmark-circle" size={20} color={theme.colors.primary} />
                    )}
                  </View>
                  <Text style={[styles.testCardNumber, { color: theme.colors.textMuted }]}>
                    {card.number}
                  </Text>
                  <Text style={[styles.testCardDescription, { color: theme.colors.textMuted }]}>
                    {card.description}
                  </Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>

          {/* Ödeme Formu */}
          <View style={styles.formSection}>
            <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
              Kart Bilgileri
            </Text>

            {/* Kart Numarası */}
            <View style={styles.inputGroup}>
              <Text style={[styles.inputLabel, { color: theme.colors.text }]}>
                Kart Numarası
              </Text>
              <TextInput
                style={[styles.input, { 
                  backgroundColor: theme.colors.cardBackground,
                  borderColor: theme.colors.border,
                  color: theme.colors.text
                }]}
                value={cardData.cardNumber}
                onChangeText={(text) => setCardData(prev => ({ 
                  ...prev, 
                  cardNumber: formatCardNumber(text) 
                }))}
                placeholder="1234 5678 9012 3456"
                placeholderTextColor={theme.colors.textMuted}
                keyboardType="numeric"
                maxLength={19}
              />
            </View>

            {/* Kart Sahibi Adı */}
            <View style={styles.inputGroup}>
              <Text style={[styles.inputLabel, { color: theme.colors.text }]}>
                Kart Sahibi Adı
              </Text>
              <TextInput
                style={[styles.input, { 
                  backgroundColor: theme.colors.cardBackground,
                  borderColor: theme.colors.border,
                  color: theme.colors.text
                }]}
                value={cardData.cardholderName}
                onChangeText={(text) => setCardData(prev => ({ ...prev, cardholderName: text }))}
                placeholder="Ad Soyad"
                placeholderTextColor={theme.colors.textMuted}
              />
            </View>

            {/* Son Kullanma Tarihi ve CVV */}
            <View style={styles.row}>
              <View style={[styles.inputGroup, styles.halfWidth]}>
                <Text style={[styles.inputLabel, { color: theme.colors.text }]}>
                  Son Kullanma Tarihi
                </Text>
                <TextInput
                  style={[styles.input, { 
                    backgroundColor: theme.colors.cardBackground,
                    borderColor: theme.colors.border,
                    color: theme.colors.text
                  }]}
                  value={cardData.expiryDate}
                  onChangeText={(text) => setCardData(prev => ({ 
                    ...prev, 
                    expiryDate: formatExpiryDate(text) 
                  }))}
                  placeholder="MM/YY"
                  placeholderTextColor={theme.colors.textMuted}
                  keyboardType="numeric"
                  maxLength={5}
                />
              </View>

              <View style={[styles.inputGroup, styles.halfWidth]}>
                <Text style={[styles.inputLabel, { color: theme.colors.text }]}>
                  CVV
                </Text>
                <TextInput
                  style={[styles.input, { 
                    backgroundColor: theme.colors.cardBackground,
                    borderColor: theme.colors.border,
                    color: theme.colors.text
                  }]}
                  value={cardData.cvv}
                  onChangeText={(text) => setCardData(prev => ({ ...prev, cvv: text }))}
                  placeholder="123"
                  placeholderTextColor={theme.colors.textMuted}
                  keyboardType="numeric"
                  maxLength={4}
                  secureTextEntry
                />
              </View>
            </View>

            {/* Email */}
            <View style={styles.inputGroup}>
              <Text style={[styles.inputLabel, { color: theme.colors.text }]}>
                Email Adresi
              </Text>
              <TextInput
                style={[styles.input, { 
                  backgroundColor: theme.colors.cardBackground,
                  borderColor: theme.colors.border,
                  color: theme.colors.text
                }]}
                value={cardData.email}
                onChangeText={(text) => setCardData(prev => ({ ...prev, email: text }))}
                placeholder="ornek@email.com"
                placeholderTextColor={theme.colors.textMuted}
                keyboardType="email-address"
                autoCapitalize="none"
              />
            </View>
          </View>

          {/* Ödeme Butonu */}
          <TouchableOpacity
            style={[
              styles.payButton,
              { 
                backgroundColor: isProcessing ? theme.colors.textMuted : theme.colors.primary,
                opacity: isProcessing ? 0.7 : 1
              }
            ]}
            onPress={handlePayment}
            disabled={isProcessing}
          >
            <Text style={styles.payButtonText}>
              {isProcessing ? 'İşleniyor...' : `$${amount} Öde`}
            </Text>
          </TouchableOpacity>

          {/* Güvenlik Bilgisi */}
          <View style={styles.securityInfo}>
            <Ionicons name="shield-checkmark" size={16} color={theme.colors.success} />
            <Text style={[styles.securityText, { color: theme.colors.textMuted }]}>
              Ödeme bilgileriniz SSL ile korunmaktadır
            </Text>
          </View>
        </ScrollView>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
  },
  closeButton: {
    padding: 4,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
  },
  placeholder: {
    width: 32,
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  planInfo: {
    padding: 20,
    borderRadius: 12,
    marginVertical: 20,
    alignItems: 'center',
  },
  planName: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  planPrice: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  discountText: {
    fontSize: 14,
    fontWeight: '600',
  },
  testCardsSection: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 8,
  },
  sectionSubtitle: {
    fontSize: 14,
    marginBottom: 16,
  },
  testCard: {
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 12,
  },
  testCardContent: {
    flex: 1,
  },
  testCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  testCardName: {
    fontSize: 16,
    fontWeight: '600',
  },
  testCardNumber: {
    fontSize: 14,
    fontFamily: 'monospace',
    marginBottom: 4,
  },
  testCardDescription: {
    fontSize: 12,
  },
  formSection: {
    marginBottom: 24,
  },
  inputGroup: {
    marginBottom: 16,
  },
  halfWidth: {
    flex: 1,
    marginRight: 8,
  },
  row: {
    flexDirection: 'row',
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: '500',
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
  },
  payButton: {
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 20,
  },
  payButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  securityInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  securityText: {
    marginLeft: 8,
    fontSize: 12,
  },
});
