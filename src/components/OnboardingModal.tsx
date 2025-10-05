import { getSubjectsByExamType, getTopicsBySubjectAndExam } from '@/constants/examCurriculum';
import { useAuth } from '@/contexts/AuthContext';
import { useTheme } from '@/contexts/ThemeContext';
import { ExamType } from '@/types';
import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import {
    Alert,
    Modal,
    SafeAreaView,
    ScrollView,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';

interface OnboardingData {
  examType: ExamType;
  strongSubjects: string[];
  weakSubjects: string[];
  strongSubjectTopics: { [subjectId: string]: string[] }; // Ders ID'si -> Konu ID'leri
  weakSubjectTopics: { [subjectId: string]: string[] }; // Ders ID'si -> Konu ID'leri
  personalityAnswers: {
    socialLevel: 'introvert' | 'extrovert' | 'ambivert';
    communicationStyle: 'humorous' | 'direct' | 'supportive' | 'motivational';
    focusLevel: 'high' | 'medium' | 'low';
    stressManagement: 'good' | 'average' | 'needs_help';
    learningStyle: 'visual' | 'auditory' | 'kinesthetic' | 'mixed';
  };
  parentEmail: string;
  parentName: string;
}

interface OnboardingModalProps {
  visible: boolean;
  onComplete: (data: OnboardingData) => void;
}

export default function OnboardingModal({ visible, onComplete }: OnboardingModalProps) {
  const { theme } = useTheme();
  const { user } = useAuth();
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState<OnboardingData>({
    examType: 'TYT',
    strongSubjects: [],
    weakSubjects: [],
    strongSubjectTopics: {},
    weakSubjectTopics: {},
    personalityAnswers: {
      socialLevel: 'ambivert',
      communicationStyle: 'supportive',
      focusLevel: 'medium',
      stressManagement: 'good',
      learningStyle: 'mixed',
    },
    parentEmail: '',
    parentName: '',
  });

  const examTypes = [
    { id: 'TYT', name: 'TYT', description: 'Temel Yeterlilik Testi' },
    { id: 'AYT', name: 'AYT', description: 'Alan Yeterlilik Testi' },
    { id: 'LGS', name: 'LGS', description: 'Liselere Giriş Sınavı' },
    { id: 'YDS', name: 'YDS', description: 'Yabancı Dil Sınavı' },
  ];

  // Sınav türüne göre dersleri al
  const subjects = getSubjectsByExamType(formData.examType);

  const personalityQuestions = [
    {
      id: 'socialLevel',
      question: 'Sosyal ortamlarda nasıl davranırsınız?',
      options: [
        { value: 'introvert', label: 'Sessiz ve içe dönük', icon: '🌙' },
        { value: 'extrovert', label: 'Enerjik ve dışa dönük', icon: '☀️' },
        { value: 'ambivert', label: 'Duruma göre değişir', icon: '🌅' },
      ]
    },
    {
      id: 'communicationStyle',
      question: 'Hangi iletişim tarzını tercih edersiniz?',
      options: [
        { value: 'humorous', label: 'Esprili ve eğlenceli', icon: '😄' },
        { value: 'direct', label: 'Doğrudan ve net', icon: '🎯' },
        { value: 'supportive', label: 'Destekleyici ve anlayışlı', icon: '🤝' },
        { value: 'motivational', label: 'Motivasyonel ve cesaretlendirici', icon: '💪' },
      ]
    },
    {
      id: 'focusLevel',
      question: 'Ders çalışırken odaklanma seviyeniz nasıl?',
      options: [
        { value: 'high', label: 'Çok iyi odaklanırım', icon: '🎯' },
        { value: 'medium', label: 'Orta seviyede odaklanırım', icon: '⚖️' },
        { value: 'low', label: 'Odaklanmakta zorlanırım', icon: '🌊' },
      ]
    },
    {
      id: 'stressManagement',
      question: 'Sınav stresiyle nasıl başa çıkarsınız?',
      options: [
        { value: 'good', label: 'İyi başa çıkarım', icon: '😌' },
        { value: 'average', label: 'Orta seviyede', icon: '😐' },
        { value: 'needs_help', label: 'Yardıma ihtiyacım var', icon: '😰' },
      ]
    },
    {
      id: 'learningStyle',
      question: 'Hangi öğrenme yöntemi size daha uygun?',
      options: [
        { value: 'visual', label: 'Görsel (resimler, grafikler)', icon: '👁️' },
        { value: 'auditory', label: 'İşitsel (sesli anlatım)', icon: '👂' },
        { value: 'kinesthetic', label: 'Dokunsal (pratik yapma)', icon: '✋' },
        { value: 'mixed', label: 'Karışık yöntemler', icon: '🔄' },
      ]
    },
  ];

  const handleNext = () => {
    if (currentStep < 7) {
      setCurrentStep(currentStep + 1);
    } else {
      handleComplete();
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleComplete = () => {
    // LGS için veli bilgisi zorunlu, diğerleri için opsiyonel
    if (formData.examType === 'LGS' && (!formData.parentEmail || !formData.parentName)) {
      Alert.alert('Eksik Bilgi', 'LGS sınavı için veli bilgileri zorunludur. Lütfen veli bilgilerini tamamlayın.');
      return;
    }
    onComplete(formData);
  };

  const toggleSubject = (subjectId: string, type: 'strong' | 'weak') => {
    if (type === 'strong') {
      setFormData(prev => {
        const isSelected = prev.strongSubjects.includes(subjectId);
        return {
          ...prev,
          strongSubjects: isSelected
            ? prev.strongSubjects.filter(id => id !== subjectId)
            : [...prev.strongSubjects, subjectId],
          // Ders seçimi kaldırıldığında konuları da temizle
          strongSubjectTopics: isSelected
            ? { ...prev.strongSubjectTopics, [subjectId]: [] }
            : prev.strongSubjectTopics
        };
      });
    } else {
      setFormData(prev => {
        const isSelected = prev.weakSubjects.includes(subjectId);
        return {
          ...prev,
          weakSubjects: isSelected
            ? prev.weakSubjects.filter(id => id !== subjectId)
            : [...prev.weakSubjects, subjectId],
          // Ders seçimi kaldırıldığında konuları da temizle
          weakSubjectTopics: isSelected
            ? { ...prev.weakSubjectTopics, [subjectId]: [] }
            : prev.weakSubjectTopics
        };
      });
    }
  };

  const toggleTopic = (subjectId: string, topicId: string, type: 'strong' | 'weak') => {
    const topicKey = type === 'strong' ? 'strongSubjectTopics' : 'weakSubjectTopics';
    setFormData(prev => {
      const currentTopics = prev[topicKey][subjectId] || [];
      const isSelected = currentTopics.includes(topicId);
      
      return {
        ...prev,
        [topicKey]: {
          ...prev[topicKey],
          [subjectId]: isSelected
            ? currentTopics.filter(id => id !== topicId)
            : [...currentTopics, topicId]
        }
      };
    });
  };

  const updatePersonalityAnswer = (questionId: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      personalityAnswers: {
        ...prev.personalityAnswers,
        [questionId]: value
      }
    }));
  };

  const renderStep = () => {
    switch (currentStep) {
      case 0:
        return (
          <View className="items-center">
            <Text className="text-6xl mb-6">🎓</Text>
            <Text 
              className="text-2xl font-bold text-center mb-4"
              style={{ color: theme.colors.text }}
            >
              Hoş Geldin, {user?.name}!
            </Text>
            <Text 
              className="text-base text-center leading-6 mb-8"
              style={{ color: theme.colors.textMuted }}
            >
              CoachTale'e hoş geldin! Seni daha iyi tanımak ve kişiselleştirilmiş bir deneyim sunmak için birkaç soru sormamız gerekiyor.
            </Text>
            <View 
              className="p-4 rounded-xl"
              style={{ backgroundColor: theme.colors.primary + '20' }}
            >
              <Text 
                className="text-sm text-center"
                style={{ color: theme.colors.primary }}
              >
                Bu bilgiler sadece senin için özel çalışma programları oluşturmak için kullanılacak.
              </Text>
            </View>
          </View>
        );

      case 1:
        return (
          <View>
            <Text 
              className="text-xl font-bold text-center mb-6"
              style={{ color: theme.colors.text }}
            >
              Hangi sınava hazırlanıyorsun?
            </Text>
            <View className="space-y-3">
              {examTypes.map((exam) => (
                <TouchableOpacity
                  key={exam.id}
                  className={`p-4 rounded-xl border ${
                    formData.examType === exam.id ? 'border-2' : ''
                  }`}
                  style={{
                    backgroundColor: formData.examType === exam.id 
                      ? theme.colors.primary + '20' 
                      : theme.colors.cardBackground,
                    borderColor: formData.examType === exam.id 
                      ? theme.colors.primary 
                      : theme.colors.border,
                  }}
                  onPress={() => setFormData(prev => ({ ...prev, examType: exam.id as ExamType }))}
                >
                  <Text 
                    className="text-lg font-bold mb-1"
                    style={{ color: theme.colors.text }}
                  >
                    {exam.name}
                  </Text>
                  <Text 
                    className="text-sm"
                    style={{ color: theme.colors.textMuted }}
                  >
                    {exam.description}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        );

      case 2:
        return (
          <View>
            <Text 
              className="text-xl font-bold text-center mb-6"
              style={{ color: theme.colors.text }}
            >
              Hangi derslerde başarılısın?
            </Text>
            <Text 
              className="text-sm text-center mb-6"
              style={{ color: theme.colors.textMuted }}
            >
              Güçlü olduğun dersleri seç (birden fazla seçebilirsin)
            </Text>
            <View className="flex-row flex-wrap justify-between">
              {subjects.map((subject) => {
                const isSelected = formData.strongSubjects.includes(subject.id);
                return (
                  <TouchableOpacity
                    key={subject.id}
                    className={`p-4 rounded-2xl border-2 mb-4 w-[48%] ${
                      isSelected ? 'border-primary' : 'border-border'
                    }`}
                    style={{
                      backgroundColor: isSelected
                        ? theme.colors.primary + '10'
                        : theme.colors.cardBackground,
                      borderColor: isSelected
                        ? theme.colors.primary
                        : theme.colors.border,
                      minHeight: 100,
                      justifyContent: 'center',
                    }}
                    onPress={() => toggleSubject(subject.id, 'strong')}
                  >
                    <View className="items-center">
                      <View 
                        className="w-12 h-12 rounded-full items-center justify-center mb-3"
                        style={{ 
                          backgroundColor: isSelected ? theme.colors.primary : subject.color + '20'
                        }}
                      >
                        <Text className="text-2xl" style={{ opacity: isSelected ? 1 : 0.7 }}>
                          {subject.icon}
                        </Text>
                      </View>
                      <Text 
                        className="text-sm font-bold text-center mb-2" 
                        style={{ color: theme.colors.text }}
                      >
                        {subject.name}
                      </Text>
                      {isSelected && (
                        <View 
                          className="w-6 h-6 rounded-full items-center justify-center"
                          style={{ backgroundColor: theme.colors.primary }}
                        >
                          <Ionicons name="checkmark" size={16} color="#FFFFFF" />
                        </View>
                      )}
                    </View>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>
        );

      case 3:
        return (
          <View>
            <Text 
              className="text-xl font-bold text-center mb-6"
              style={{ color: theme.colors.text }}
            >
              Hangi derslerde gelişmek istiyorsun?
            </Text>
            <Text 
              className="text-sm text-center mb-6"
              style={{ color: theme.colors.textMuted }}
            >
              Zayıf olduğun dersleri seç (birden fazla seçebilirsin)
            </Text>
            <View className="flex-row flex-wrap justify-between">
              {subjects.map((subject) => {
                const isSelected = formData.weakSubjects.includes(subject.id);
                return (
                  <TouchableOpacity
                    key={subject.id}
                    className={`p-4 rounded-2xl border-2 mb-4 w-[48%] ${
                      isSelected ? 'border-primary' : 'border-border'
                    }`}
                    style={{
                      backgroundColor: isSelected
                        ? theme.colors.primary + '10'
                        : theme.colors.cardBackground,
                      borderColor: isSelected
                        ? theme.colors.primary
                        : theme.colors.border,
                      minHeight: 100,
                      justifyContent: 'center',
                    }}
                    onPress={() => toggleSubject(subject.id, 'weak')}
                  >
                    <View className="items-center">
                      <View 
                        className="w-12 h-12 rounded-full items-center justify-center mb-3"
                        style={{ 
                          backgroundColor: isSelected ? theme.colors.primary : subject.color + '20'
                        }}
                      >
                        <Text className="text-2xl" style={{ opacity: isSelected ? 1 : 0.7 }}>
                          {subject.icon}
                        </Text>
                      </View>
                      <Text 
                        className="text-sm font-bold text-center mb-2" 
                        style={{ color: theme.colors.text }}
                      >
                        {subject.name}
                      </Text>
                      {isSelected && (
                        <View 
                          className="w-6 h-6 rounded-full items-center justify-center"
                          style={{ backgroundColor: theme.colors.primary }}
                        >
                          <Ionicons name="checkmark" size={16} color="#FFFFFF" />
                        </View>
                      )}
                    </View>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>
        );

      case 4:
        // Güçlü derslerin konularını seç
        const strongSubjectsWithTopics = formData.strongSubjects.map(subjectId => 
          subjects.find(s => s.id === subjectId)
        ).filter(Boolean);
        
        return (
          <View>
            <Text 
              className="text-xl font-bold text-center mb-6"
              style={{ color: theme.colors.text }}
            >
              Güçlü Derslerin Konuları
            </Text>
            <Text 
              className="text-sm text-center mb-6"
              style={{ color: theme.colors.textMuted }}
            >
              Başarılı olduğun derslerin hangi konularında iyisin?
            </Text>
            
            {strongSubjectsWithTopics.map((subject) => {
              const topics = getTopicsBySubjectAndExam(subject!.id, formData.examType);
              const selectedTopics = formData.strongSubjectTopics[subject!.id] || [];
              
              return (
                <View key={subject!.id} className="mb-6">
                  <View className="flex-row items-center mb-3">
                    <Text className="text-lg mr-2">{subject!.icon}</Text>
                    <Text 
                      className="text-lg font-bold"
                      style={{ color: subject!.color }}
                    >
                      {subject!.name}
                    </Text>
                    <Text 
                      className="text-sm ml-2"
                      style={{ color: theme.colors.textMuted }}
                    >
                      ({selectedTopics.length}/{topics.length})
                    </Text>
                  </View>
                  
                  <View className="flex-row flex-wrap">
                    {topics.map((topic) => {
                      const isSelected = selectedTopics.includes(topic.id);
                      return (
                        <TouchableOpacity
                          key={topic.id}
                          className={`p-3 rounded-xl border-2 mr-2 mb-2 ${
                            isSelected ? 'border-primary' : 'border-border'
                          }`}
                          style={{
                            backgroundColor: isSelected
                              ? theme.colors.primary + '10'
                              : theme.colors.cardBackground,
                            borderColor: isSelected
                              ? theme.colors.primary
                              : theme.colors.border,
                            minWidth: 80,
                            alignItems: 'center',
                          }}
                          onPress={() => toggleTopic(subject!.id, topic.id, 'strong')}
                        >
                          <Text 
                            className="text-xs font-bold text-center"
                            style={{ 
                              color: isSelected 
                                ? theme.colors.primary 
                                : theme.colors.text,
                              fontWeight: isSelected ? '800' : '500'
                            }}
                          >
                            {topic.name}
                          </Text>
                          {isSelected && (
                            <View className="mt-1">
                              <Ionicons name="checkmark-circle" size={16} color={theme.colors.primary} />
                            </View>
                          )}
                        </TouchableOpacity>
                      );
                    })}
                  </View>
                </View>
              );
            })}
          </View>
        );

      case 5:
        // Zayıf derslerin konularını seç
        const weakSubjectsWithTopics = formData.weakSubjects.map(subjectId => 
          subjects.find(s => s.id === subjectId)
        ).filter(Boolean);
        
        return (
          <View>
            <Text 
              className="text-xl font-bold text-center mb-6"
              style={{ color: theme.colors.text }}
            >
              Zayıf Derslerin Konuları
            </Text>
            <Text 
              className="text-sm text-center mb-6"
              style={{ color: theme.colors.textMuted }}
            >
              Geliştirmek istediğin derslerin hangi konularında zorlanıyorsun?
            </Text>
            
            {weakSubjectsWithTopics.map((subject) => {
              const topics = getTopicsBySubjectAndExam(subject!.id, formData.examType);
              const selectedTopics = formData.weakSubjectTopics[subject!.id] || [];
              
              return (
                <View key={subject!.id} className="mb-6">
                  <View className="flex-row items-center mb-3">
                    <Text className="text-lg mr-2">{subject!.icon}</Text>
                    <Text 
                      className="text-lg font-bold"
                      style={{ color: subject!.color }}
                    >
                      {subject!.name}
                    </Text>
                    <Text 
                      className="text-sm ml-2"
                      style={{ color: theme.colors.textMuted }}
                    >
                      ({selectedTopics.length}/{topics.length})
                    </Text>
                  </View>
                  
                  <View className="flex-row flex-wrap">
                    {topics.map((topic) => {
                      const isSelected = selectedTopics.includes(topic.id);
                      return (
                        <TouchableOpacity
                          key={topic.id}
                          className={`p-3 rounded-xl border-2 mr-2 mb-2 ${
                            isSelected ? 'border-primary' : 'border-border'
                          }`}
                          style={{
                            backgroundColor: isSelected
                              ? theme.colors.primary + '10'
                              : theme.colors.cardBackground,
                            borderColor: isSelected
                              ? theme.colors.primary
                              : theme.colors.border,
                            minWidth: 80,
                            alignItems: 'center',
                          }}
                          onPress={() => toggleTopic(subject!.id, topic.id, 'weak')}
                        >
                          <Text 
                            className="text-xs font-bold text-center"
                            style={{ 
                              color: isSelected 
                                ? theme.colors.primary 
                                : theme.colors.text,
                              fontWeight: isSelected ? '800' : '500'
                            }}
                          >
                            {topic.name}
                          </Text>
                          {isSelected && (
                            <View className="mt-1">
                              <Ionicons name="checkmark-circle" size={16} color={theme.colors.primary} />
                            </View>
                          )}
                        </TouchableOpacity>
                      );
                    })}
                  </View>
                </View>
              );
            })}
          </View>
        );

      case 6:
        return (
          <View>
            <Text 
              className="text-xl font-bold text-center mb-6"
              style={{ color: theme.colors.text }}
            >
              Kişilik Testi
            </Text>
            <Text 
              className="text-sm text-center mb-6"
              style={{ color: theme.colors.textMuted }}
            >
              AI mentorunun seni daha iyi anlayabilmesi için birkaç soru
            </Text>
            <View className="space-y-4">
              {personalityQuestions.map((question, index) => (
                <View key={question.id} className="mb-6">
                  <Text 
                    className="text-base font-medium mb-3"
                    style={{ color: theme.colors.text }}
                  >
                    {question.question}
                  </Text>
                  <View className="space-y-2">
                    {question.options.map((option) => {
                      const isSelected = formData.personalityAnswers[question.id as keyof typeof formData.personalityAnswers] === option.value;
                      return (
                        <TouchableOpacity
                          key={option.value}
                          className={`p-4 rounded-xl border ${
                            isSelected ? 'border-2' : ''
                          }`}
                          style={{
                            backgroundColor: isSelected
                              ? theme.colors.primary + '30'
                              : theme.colors.inputBackground,
                            borderColor: isSelected
                              ? theme.colors.primary
                              : theme.colors.borderLight,
                            shadowColor: isSelected ? theme.colors.primary : 'transparent',
                            shadowOffset: { width: 0, height: 2 },
                            shadowOpacity: isSelected ? 0.3 : 0,
                            shadowRadius: 4,
                            elevation: isSelected ? 4 : 0,
                          }}
                          onPress={() => updatePersonalityAnswer(question.id, option.value)}
                        >
                          <View className="flex-row items-center">
                            <Text className="text-2xl mr-4" style={{ opacity: isSelected ? 1 : 0.6 }}>{option.icon}</Text>
                            <Text 
                              className="text-sm font-bold flex-1"
                              style={{ 
                                color: isSelected ? theme.colors.primary : theme.colors.textMuted,
                                fontWeight: isSelected ? '800' : '500'
                              }}
                            >
                              {option.label}
                            </Text>
                            {isSelected && (
                              <View className="ml-2">
                                <View 
                                  className="w-3 h-3 rounded-full"
                                  style={{ backgroundColor: theme.colors.primary }}
                                />
                              </View>
                            )}
                          </View>
                        </TouchableOpacity>
                      );
                    })}
                  </View>
                </View>
              ))}
            </View>
          </View>
        );

      case 7:
        return (
          <View>
            <Text 
              className="text-xl font-bold text-center mb-6"
              style={{ color: theme.colors.text }}
            >
              Veli Bilgileri
            </Text>
            <Text 
              className="text-sm text-center mb-6"
              style={{ color: theme.colors.textMuted }}
            >
              {formData.examType === 'LGS' 
                ? 'LGS sınavı için veli bilgisi zorunludur. Velilerin ilerlemeni takip edebilecek.'
                : 'Veli bilgisi eklemek isteğe bağlıdır. Velilerin ilerlemeni takip edebilecek.'
              }
            </Text>
            
            <View className="mb-4">
              <Text 
                className="text-sm font-medium mb-2"
                style={{ color: theme.colors.text }}
              >
                Veli Adı
              </Text>
              <TextInput
                className="p-3 rounded-xl border"
                style={{ 
                  backgroundColor: theme.colors.inputBackground,
                  borderColor: theme.colors.border,
                  color: theme.colors.text
                }}
                value={formData.parentName}
                onChangeText={(text) => setFormData(prev => ({ ...prev, parentName: text }))}
                placeholder="Veli adı soyadı"
                placeholderTextColor={theme.colors.textMuted}
              />
            </View>

            <View className="mb-6">
              <Text 
                className="text-sm font-medium mb-2"
                style={{ color: theme.colors.text }}
              >
                Veli E-posta
              </Text>
              <TextInput
                className="p-3 rounded-xl border"
                style={{ 
                  backgroundColor: theme.colors.inputBackground,
                  borderColor: theme.colors.border,
                  color: theme.colors.text
                }}
                value={formData.parentEmail}
                onChangeText={(text) => setFormData(prev => ({ ...prev, parentEmail: text }))}
                placeholder="veli@email.com"
                placeholderTextColor={theme.colors.textMuted}
                keyboardType="email-address"
                autoCapitalize="none"
              />
            </View>

            {formData.examType === 'LGS' && (
              <View 
                className="p-4 rounded-xl"
                style={{ backgroundColor: theme.colors.warning + '20' }}
              >
                <Text 
                  className="text-sm text-center"
                  style={{ color: theme.colors.warning }}
                >
                  ⚠️ LGS sınavı için veli bilgileri zorunludur. Velin için hesap oluşturman gerekecek.
                </Text>
              </View>
            )}
            
            {formData.examType !== 'LGS' && (
              <View 
                className="p-4 rounded-xl"
                style={{ backgroundColor: theme.colors.primary + '20' }}
              >
                <Text 
                  className="text-sm text-center"
                  style={{ color: theme.colors.primary }}
                >
                  💡 Veli bilgisi eklemek isteğe bağlıdır. Daha sonra profil sayfasından ekleyebilirsin.
                </Text>
              </View>
            )}
          </View>
        );

      default:
        return null;
    }
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="pageSheet"
    >
      <SafeAreaView className="flex-1" style={{ backgroundColor: theme.colors.background }}>
        {/* Header */}
        <View 
          className="px-5 py-4 border-b flex-row items-center justify-between"
          style={{ borderBottomColor: theme.colors.border }}
        >
          <View className="flex-row items-center">
            <View 
              className="w-8 h-8 rounded-full items-center justify-center mr-3"
              style={{ backgroundColor: theme.colors.primary }}
            >
              <Text className="text-sm font-bold" style={{ color: '#FFFFFF' }}>
                {currentStep + 1}
              </Text>
            </View>
            <Text className="text-lg font-bold" style={{ color: theme.colors.text }}>
              Adım {currentStep + 1}/8
            </Text>
          </View>
            <View 
              className="w-32 h-2 rounded-full"
              style={{ backgroundColor: theme.colors.border }}
            >
              <View 
                className="h-full rounded-full"
                style={{ 
                  backgroundColor: theme.colors.primary,
                  width: `${((currentStep + 1) / 8) * 100}%` 
                }}
              />
            </View>
        </View>

        {/* Content */}
        <ScrollView 
          className="flex-1 px-5 py-6"
          showsVerticalScrollIndicator={false}
        >
          {renderStep()}
        </ScrollView>

        {/* Footer */}
        <View 
          className="px-5 py-4 border-t flex-row justify-between"
          style={{ borderTopColor: theme.colors.border }}
        >
          <TouchableOpacity
            className="px-6 py-3 rounded-xl border"
            style={{ borderColor: theme.colors.border }}
            onPress={handleBack}
            disabled={currentStep === 0}
          >
            <Text 
              className="font-bold"
              style={{ 
                color: currentStep === 0 ? theme.colors.textMuted : theme.colors.text 
              }}
            >
              Geri
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            className="px-6 py-3 rounded-xl"
            style={{ backgroundColor: theme.colors.primary }}
            onPress={handleNext}
          >
            <Text className="font-bold" style={{ color: '#FFFFFF' }}>
              {currentStep === 7 ? 'Tamamla' : 'İleri'}
            </Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </Modal>
  );
}
