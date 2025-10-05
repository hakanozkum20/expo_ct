import ThemeSwitch from '@/components/customs/ThemeSwitch';
import { examSubjects, getSubjectsByExamType, getTopicsBySubjectAndExam } from '@/constants/examCurriculum';
import { useTheme } from '@/contexts/ThemeContext';
import React, { useEffect, useState } from 'react';
import { Modal, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function TestScreen() {
  const { theme } = useTheme();
  const [modalVisible, setModalVisible] = useState(false);
  const [testType, setTestType] = useState<'test' | 'deneme' | null>(null);
  const [formData, setFormData] = useState({
    title: '',
    examType: 'TYT' as 'TYT' | 'AYT' | 'YDS' | 'LGS',
    subjectId: '',
    topicId: '',
    totalQuestions: 0,
    correctAnswers: 0,
    wrongAnswers: 0,
    blankAnswers: 0,
    duration: 0,
  });
  const [denemeSubjects, setDenemeSubjects] = useState<Array<{
    subjectId: string;
    questionCount: number;
    correctCount: number;
    wrongCount: number;
    blankCount: number;
  }>>([]);
  const [availableSubjects, setAvailableSubjects] = useState(examSubjects);
  const [availableTopics, setAvailableTopics] = useState<any[]>([]);
  const [pastTests, setPastTests] = useState<any[]>([]);

  const examTypes = [
    { id: 'TYT', name: 'TYT' },
    { id: 'AYT', name: 'AYT' },
    { id: 'YDS', name: 'YDS' },
    { id: 'LGS', name: 'LGS' },
  ];

  // Sınav türü değiştiğinde dersleri güncelle
  useEffect(() => {
    const subjects = getSubjectsByExamType(formData.examType);
    setAvailableSubjects(subjects);
    setFormData(prev => ({ ...prev, subjectId: '', topicId: '' }));
    setAvailableTopics([]);
  }, [formData.examType]);

  // Ders seçildiğinde konuları güncelle
  useEffect(() => {
    if (formData.subjectId) {
      const topics = getTopicsBySubjectAndExam(formData.subjectId, formData.examType);
      setAvailableTopics(topics);
      setFormData(prev => ({ ...prev, topicId: '' }));
    } else {
      setAvailableTopics([]);
    }
  }, [formData.subjectId, formData.examType]);

  const handleSaveTest = () => {
    const newTest = {
      id: `test_${Date.now()}`,
      ...formData,
      createdAt: new Date().toISOString(),
      percentage: formData.totalQuestions > 0 ? Math.round((formData.correctAnswers / formData.totalQuestions) * 100) : 0,
    };
    
    console.log('Test kaydedildi:', newTest);
    setPastTests(prev => [newTest, ...prev]);
    setModalVisible(false);
    setTestType(null);
    resetForm();
  };

  const handleSaveDeneme = () => {
    const newDeneme = {
      id: `deneme_${Date.now()}`,
      ...formData,
      subjects: denemeSubjects,
      createdAt: new Date().toISOString(),
      totalQuestions: denemeSubjects.reduce((sum, sub) => sum + sub.questionCount, 0),
      correctAnswers: denemeSubjects.reduce((sum, sub) => sum + sub.correctCount, 0),
      wrongAnswers: denemeSubjects.reduce((sum, sub) => sum + sub.wrongCount, 0),
      blankAnswers: denemeSubjects.reduce((sum, sub) => sum + sub.blankCount, 0),
    };
    
    const percentage = newDeneme.totalQuestions > 0 ? Math.round((newDeneme.correctAnswers / newDeneme.totalQuestions) * 100) : 0;
    (newDeneme as any).percentage = percentage;
    
    console.log('Deneme kaydedildi:', newDeneme);
    setPastTests(prev => [newDeneme, ...prev]);
    setModalVisible(false);
    setTestType(null);
    resetForm();
  };

  const resetForm = () => {
    setFormData({
      title: '',
      examType: 'TYT',
      subjectId: '',
      topicId: '',
      totalQuestions: 0,
      correctAnswers: 0,
      wrongAnswers: 0,
      blankAnswers: 0,
      duration: 0,
    });
    setDenemeSubjects([]);
  };

  const addDenemeSubject = () => {
    setDenemeSubjects([...denemeSubjects, {
      subjectId: '',
      questionCount: 0,
      correctCount: 0,
      wrongCount: 0,
      blankCount: 0,
    }]);
  };

  const getPercentageColor = (percentage: number) => {
    if (percentage >= 80) return theme.colors.success;
    if (percentage >= 60) return theme.colors.warning;
    return theme.colors.error;
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - date.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 1) return 'Bugün';
    if (diffDays === 2) return 'Dün';
    if (diffDays <= 7) return `${diffDays - 1} gün önce`;
    if (diffDays <= 30) return `${Math.ceil(diffDays / 7)} hafta önce`;
    return `${Math.ceil(diffDays / 30)} ay önce`;
  };

  return (
    <SafeAreaView className="flex-1" style={{ backgroundColor: theme.colors.background }}>
      <ScrollView 
        className="flex-1"
        contentContainerStyle={{ paddingBottom: 120 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View className="px-5 pt-5 pb-6">
          <View className="flex-row justify-between items-center">
            <View>
              <Text 
                className="text-2xl font-bold"
                style={{ color: theme.colors.text }}
              >
                Test/Deneme
              </Text>
              <Text 
                className="text-sm mt-1"
                style={{ color: theme.colors.textMuted }}
              >
                Test ve deneme sonuçlarınızı kaydedin
              </Text>
            </View>
            <ThemeSwitch size="sm" />
          </View>
        </View>

        {/* Test Ekle Butonları */}
        <View className="px-5">
          {/* Test Ekle Butonu */}
          <TouchableOpacity
            className="p-5 rounded-2xl mb-4"
            style={{ backgroundColor: theme.colors.cardBackground }}
            onPress={() => {
              setTestType('test');
              setModalVisible(true);
            }}
          >
            <View className="flex-row items-center">
              <View 
                className="w-12 h-12 rounded-full justify-center items-center mr-4"
                style={{ backgroundColor: theme.colors.primary }}
              >
                <Text className="text-2xl">📝</Text>
              </View>
              <View className="flex-1">
                <Text className="text-lg font-bold" style={{ color: theme.colors.text }}>
                  Test Ekle
                </Text>
                <Text className="text-sm" style={{ color: theme.colors.textMuted }}>
                  Ders ve konu bazlı test sonuçlarını kaydedin
                </Text>
              </View>
            </View>
          </TouchableOpacity>

          {/* Deneme Ekle Butonu */}
          <TouchableOpacity
            className="p-5 rounded-2xl mb-4"
            style={{ backgroundColor: theme.colors.cardBackground }}
            onPress={() => {
              setTestType('deneme');
              setModalVisible(true);
            }}
          >
            <View className="flex-row items-center">
              <View 
                className="w-12 h-12 rounded-full justify-center items-center mr-4"
                style={{ backgroundColor: theme.colors.secondary }}
              >
                <Text className="text-2xl">📊</Text>
              </View>
              <View className="flex-1">
                <Text className="text-lg font-bold" style={{ color: theme.colors.text }}>
                  Deneme Ekle
                </Text>
                <Text className="text-sm" style={{ color: theme.colors.textMuted }}>
                  Sınav simülasyonu sonuçlarını kaydedin
                </Text>
              </View>
            </View>
          </TouchableOpacity>

          {/* Geçmiş Testler */}
          <View 
            className="rounded-2xl border"
            style={{ 
              backgroundColor: theme.colors.cardBackground,
              borderColor: theme.colors.border 
            }}
          >
            {/* Header */}
            <View className="px-5 pt-5 pb-3">
              <Text className="text-lg font-bold" style={{ color: theme.colors.text }}>
                Geçmiş Testler
              </Text>
              <Text className="text-sm mt-1" style={{ color: theme.colors.textMuted }}>
                Test ve deneme geçmişiniz
              </Text>
            </View>
            
            {/* Test Listesi - Scroll */}
            <ScrollView 
              className="flex-1 px-5 pb-5"
              showsVerticalScrollIndicator={false}
              contentContainerStyle={{ paddingBottom: 20 }}
            >
              {pastTests.length > 0 ? (
                pastTests.map((test) => {
                  const subject = availableSubjects.find(s => s.id === test.subjectId);
                  const isDeneme = test.subjects;
                  
                  return (
                    <View 
                      key={test.id}
                      className="p-4 rounded-xl border mb-3"
                      style={{ 
                        backgroundColor: theme.colors.inputBackground,
                        borderColor: theme.colors.border 
                      }}
                    >
                      <View className="flex-row justify-between items-start mb-2">
                        <View className="flex-1">
                          <Text className="text-sm font-bold" style={{ color: theme.colors.text }}>
                            {test.title}
                          </Text>
                          <Text className="text-xs" style={{ color: theme.colors.textMuted }}>
                            {test.examType} • {test.totalQuestions} soru • {test.duration} dk
                            {subject && ` • ${subject.name}`}
                          </Text>
                        </View>
                        <Text 
                          className="text-sm font-bold" 
                          style={{ color: getPercentageColor(test.percentage) }}
                        >
                          %{test.percentage}
                        </Text>
                      </View>
                      <View className="flex-row justify-between items-center">
                        <Text className="text-xs" style={{ color: theme.colors.textMuted }}>
                          {formatDate(test.createdAt)}
                        </Text>
                        <View className="flex-row space-x-2">
                          <TouchableOpacity
                            className="px-2 py-1 rounded-lg"
                            style={{ backgroundColor: theme.colors.primary }}
                          >
                            <Text className="text-xs font-bold" style={{ color: '#FFFFFF' }}>
                              Detay
                            </Text>
                          </TouchableOpacity>
                          <TouchableOpacity
                            className="px-2 py-1 rounded-lg border"
                            style={{ borderColor: theme.colors.border }}
                          >
                            <Text className="text-xs font-bold" style={{ color: theme.colors.text }}>
                              Tekrar
                            </Text>
                          </TouchableOpacity>
                        </View>
                      </View>
                    </View>
                  );
                })
              ) : (
                /* Boş Durum - Sadece test yoksa göster */
                <View 
                  className="p-6 rounded-xl border-2 border-dashed items-center mb-3"
                  style={{ 
                    backgroundColor: theme.colors.inputBackground,
                    borderColor: theme.colors.border 
                  }}
                >
                  <Text className="text-4xl mb-2">📊</Text>
                  <Text className="text-sm font-medium mb-1" style={{ color: theme.colors.text }}>
                    Daha fazla test ekleyin
                  </Text>
                  <Text className="text-xs text-center" style={{ color: theme.colors.textMuted }}>
                    Performansınızı takip edin
                  </Text>
                </View>
              )}
            </ScrollView>
          </View>
        </View>
      </ScrollView>

      {/* Modal */}
      <Modal
        visible={modalVisible}
        animationType="slide"
        presentationStyle="pageSheet"
      >
        <SafeAreaView className="flex-1" style={{ backgroundColor: theme.colors.background }}>
          {/* Modal Header */}
          <View 
            className="px-5 py-4 border-b" 
            style={{ 
              backgroundColor: theme.colors.cardBackground,
              borderBottomColor: theme.colors.border 
            }}
          >
            <View className="flex-row justify-between items-center">
              <Text className="text-xl font-bold" style={{ color: theme.colors.text }}>
                {testType === 'test' ? 'Test Ekle' : 'Deneme Ekle'}
              </Text>
              <TouchableOpacity 
                className="px-3 py-1 rounded-lg border"
                style={{ 
                  backgroundColor: theme.colors.error,
                  borderColor: theme.colors.error,
                }}
                onPress={() => setModalVisible(false)}
              >
                <Text className="text-sm font-bold" style={{ color: '#FFFFFF' }}>Kapat</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Modal Content */}
          <ScrollView className="flex-1 px-5 py-4">
            <View 
              className="p-4 mb-4 rounded-2xl border"
              style={{ 
                backgroundColor: theme.colors.cardBackground,
                borderColor: theme.colors.border 
              }}
            >
              <Text className="text-lg font-bold mb-3" style={{ color: theme.colors.text }}>
                {testType === 'test' ? 'Test Bilgileri' : 'Deneme Bilgileri'}
              </Text>
              
              {/* Başlık */}
              <View className="mb-4">
                <Text className="text-sm font-medium mb-2" style={{ color: theme.colors.text }}>
                  Başlık
                </Text>
                <TextInput
                  className="border rounded-xl px-4 py-3"
                  style={{
                    backgroundColor: theme.colors.inputBackground,
                    borderColor: theme.colors.border,
                    color: theme.colors.text,
                  }}
                  placeholder="Test/Deneme başlığı girin"
                  placeholderTextColor={theme.colors.textMuted}
                  value={formData.title}
                  onChangeText={(text) => setFormData({ ...formData, title: text })}
                />
              </View>

              {/* Sınav Türü */}
              <View className="mb-4">
                <Text className="text-sm font-medium mb-2" style={{ color: theme.colors.text }}>
                  Sınav Türü
                </Text>
                <View className="flex-row flex-wrap">
                  {examTypes.map((exam) => (
                    <TouchableOpacity
                      key={exam.id}
                      className="px-4 py-2 rounded-xl mr-2 mb-2 border"
                      style={{
                        backgroundColor: formData.examType === exam.id 
                          ? theme.colors.primary 
                          : theme.colors.cardBackground,
                        borderColor: formData.examType === exam.id 
                          ? theme.colors.primary 
                          : theme.colors.border,
                      }}
                      onPress={() => setFormData({ ...formData, examType: exam.id as any })}
                    >
                      <Text 
                        className="text-sm font-medium"
                        style={{ 
                          color: formData.examType === exam.id 
                            ? '#FFFFFF' 
                            : theme.colors.text 
                        }}
                      >
                        {exam.name}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>

              {testType === 'test' && (
                <>
                  {/* Ders Seçimi */}
                  <View className="mb-4">
                    <Text className="text-sm font-medium mb-2" style={{ color: theme.colors.text }}>
                      Ders
                    </Text>
                    <View className="flex-row flex-wrap">
                      {availableSubjects.map((subject) => (
                        <TouchableOpacity
                          key={subject.id}
                          className="px-4 py-2 rounded-xl mr-2 mb-2 border"
                          style={{
                            backgroundColor: formData.subjectId === subject.id 
                              ? subject.color 
                              : theme.colors.cardBackground,
                            borderColor: formData.subjectId === subject.id 
                              ? subject.color 
                              : theme.colors.border,
                          }}
                          onPress={() => setFormData({ ...formData, subjectId: subject.id })}
                        >
                          <Text 
                            className="text-sm font-medium"
                            style={{ 
                              color: formData.subjectId === subject.id 
                                ? '#FFFFFF' 
                                : theme.colors.text 
                            }}
                          >
                            {subject.name}
                          </Text>
                        </TouchableOpacity>
                      ))}
                    </View>
                  </View>

                  {/* Konu Seçimi */}
                  {availableTopics.length > 0 && (
                    <View className="mb-4">
                      <Text className="text-sm font-medium mb-2" style={{ color: theme.colors.text }}>
                        Konu (İsteğe Bağlı)
                      </Text>
                      <View className="flex-row flex-wrap">
                        {availableTopics.map((topic) => (
                          <TouchableOpacity
                            key={topic.id}
                            className="px-3 py-2 rounded-lg mr-2 mb-2 border"
                            style={{
                              backgroundColor: formData.topicId === topic.id 
                                ? theme.colors.primary + '30'
                                : theme.colors.cardBackground,
                              borderColor: formData.topicId === topic.id 
                                ? theme.colors.primary 
                                : theme.colors.border,
                            }}
                            onPress={() => setFormData({ ...formData, topicId: topic.id })}
                          >
                            <Text 
                              className="text-xs font-medium"
                              style={{ 
                                color: formData.topicId === topic.id 
                                  ? theme.colors.primary 
                                  : theme.colors.text 
                              }}
                            >
                              {topic.name}
                            </Text>
                          </TouchableOpacity>
                        ))}
                      </View>
                    </View>
                  )}

                  {/* Test Detayları */}
                  <View className="mb-4">
                    <Text className="text-sm font-medium mb-2" style={{ color: theme.colors.text }}>
                      Soru Detayları
                    </Text>
                    <View className="flex-row">
                      <View className="flex-1 mr-2">
                        <Text className="text-xs mb-1" style={{ color: theme.colors.textMuted }}>
                          Toplam Soru
                        </Text>
                        <TextInput
                          className="border rounded-xl px-3 py-2 text-center"
                          style={{
                            backgroundColor: theme.colors.inputBackground,
                            borderColor: theme.colors.border,
                            color: theme.colors.text,
                          }}
                          keyboardType="numeric"
                          value={formData.totalQuestions.toString()}
                          onChangeText={(text) => setFormData({ ...formData, totalQuestions: parseInt(text) || 0 })}
                        />
                      </View>
                      <View className="flex-1 mr-2">
                        <Text className="text-xs mb-1" style={{ color: theme.colors.textMuted }}>
                          Doğru
                        </Text>
                        <TextInput
                          className="border rounded-xl px-3 py-2 text-center"
                          style={{
                            backgroundColor: theme.colors.inputBackground,
                            borderColor: theme.colors.border,
                            color: theme.colors.text,
                          }}
                          keyboardType="numeric"
                          value={formData.correctAnswers.toString()}
                          onChangeText={(text) => setFormData({ ...formData, correctAnswers: parseInt(text) || 0 })}
                        />
                      </View>
                      <View className="flex-1 mr-2">
                        <Text className="text-xs mb-1" style={{ color: theme.colors.textMuted }}>
                          Yanlış
                        </Text>
                        <TextInput
                          className="border rounded-xl px-3 py-2 text-center"
                          style={{
                            backgroundColor: theme.colors.inputBackground,
                            borderColor: theme.colors.border,
                            color: theme.colors.text,
                          }}
                          keyboardType="numeric"
                          value={formData.wrongAnswers.toString()}
                          onChangeText={(text) => setFormData({ ...formData, wrongAnswers: parseInt(text) || 0 })}
                        />
                      </View>
                      <View className="flex-1">
                        <Text className="text-xs mb-1" style={{ color: theme.colors.textMuted }}>
                          Boş
                        </Text>
                        <TextInput
                          className="border rounded-xl px-3 py-2 text-center"
                          style={{
                            backgroundColor: theme.colors.inputBackground,
                            borderColor: theme.colors.border,
                            color: theme.colors.text,
                          }}
                          keyboardType="numeric"
                          value={formData.blankAnswers.toString()}
                          onChangeText={(text) => setFormData({ ...formData, blankAnswers: parseInt(text) || 0 })}
                        />
                      </View>
                    </View>
                  </View>
                </>
              )}

              {testType === 'deneme' && (
                <View className="mb-4">
                  <View className="flex-row justify-between items-center mb-3">
                    <Text className="text-sm font-medium" style={{ color: theme.colors.text }}>
                      Dersler ve Sonuçlar
                    </Text>
                    <TouchableOpacity
                      className="px-4 py-2 rounded-xl border"
                      style={{ 
                        backgroundColor: theme.colors.secondary,
                        borderColor: theme.colors.secondary,
                      }}
                      onPress={addDenemeSubject}
                    >
                      <Text className="text-sm font-bold" style={{ color: '#FFFFFF' }}>
                        + Ders Ekle
                      </Text>
                    </TouchableOpacity>
                  </View>
                  
                  {denemeSubjects.map((subject, index) => (
                    <View key={index} className="rounded-xl p-4 mb-3 border" style={{ 
                      backgroundColor: theme.colors.cardBackground,
                      borderColor: theme.colors.border 
                    }}>
                      <View className="flex-row justify-between items-center mb-3">
                        <Text className="text-sm font-medium" style={{ color: theme.colors.text }}>
                          Ders {index + 1}
                        </Text>
                        <TouchableOpacity
                          className="px-2 py-1 rounded-lg"
                          style={{ backgroundColor: theme.colors.error }}
                          onPress={() => {
                            const newSubjects = denemeSubjects.filter((_, i) => i !== index);
                            setDenemeSubjects(newSubjects);
                          }}
                        >
                          <Text className="text-xs font-bold" style={{ color: '#FFFFFF' }}>
                            Sil
                          </Text>
                        </TouchableOpacity>
                      </View>
                      <View className="mb-3">
                        <Text className="text-xs mb-2" style={{ color: theme.colors.textMuted }}>
                          Ders Seçin
                        </Text>
                        <View className="flex-row flex-wrap">
                          {availableSubjects.map((availableSubject) => (
                            <TouchableOpacity
                              key={availableSubject.id}
                              className="px-3 py-2 rounded-lg mr-2 mb-2 border"
                              style={{
                                backgroundColor: subject.subjectId === availableSubject.id 
                                  ? availableSubject.color 
                                  : theme.colors.cardBackground,
                                borderColor: subject.subjectId === availableSubject.id 
                                  ? availableSubject.color 
                                  : theme.colors.border,
                              }}
                              onPress={() => {
                                const newSubjects = [...denemeSubjects];
                                newSubjects[index].subjectId = availableSubject.id;
                                setDenemeSubjects(newSubjects);
                              }}
                            >
                              <Text 
                                className="text-xs font-medium"
                                style={{ 
                                  color: subject.subjectId === availableSubject.id 
                                    ? '#FFFFFF' 
                                    : theme.colors.text 
                                }}
                              >
                                {availableSubject.name}
                              </Text>
                            </TouchableOpacity>
                          ))}
                        </View>
                      </View>
                      <View className="flex-row">
                        <View className="flex-1 mr-2">
                          <Text className="text-xs mb-1" style={{ color: theme.colors.textMuted }}>
                            Soru
                          </Text>
                          <TextInput
                            className="border rounded-xl px-3 py-2 text-center"
                            style={{
                              backgroundColor: theme.colors.inputBackground,
                              borderColor: theme.colors.border,
                              color: theme.colors.text,
                            }}
                            keyboardType="numeric"
                            value={subject.questionCount.toString()}
                            onChangeText={(text) => {
                              const newSubjects = [...denemeSubjects];
                              newSubjects[index].questionCount = parseInt(text) || 0;
                              setDenemeSubjects(newSubjects);
                            }}
                          />
                        </View>
                        <View className="flex-1 mr-2">
                          <Text className="text-xs mb-1" style={{ color: theme.colors.textMuted }}>
                            Doğru
                          </Text>
                          <TextInput
                            className="border rounded-xl px-3 py-2 text-center"
                            style={{
                              backgroundColor: theme.colors.inputBackground,
                              borderColor: theme.colors.border,
                              color: theme.colors.text,
                            }}
                            keyboardType="numeric"
                            value={subject.correctCount.toString()}
                            onChangeText={(text) => {
                              const newSubjects = [...denemeSubjects];
                              newSubjects[index].correctCount = parseInt(text) || 0;
                              setDenemeSubjects(newSubjects);
                            }}
                          />
                        </View>
                        <View className="flex-1 mr-2">
                          <Text className="text-xs mb-1" style={{ color: theme.colors.textMuted }}>
                            Yanlış
                          </Text>
                          <TextInput
                            className="border rounded-xl px-3 py-2 text-center"
                            style={{
                              backgroundColor: theme.colors.inputBackground,
                              borderColor: theme.colors.border,
                              color: theme.colors.text,
                            }}
                            keyboardType="numeric"
                            value={subject.wrongCount.toString()}
                            onChangeText={(text) => {
                              const newSubjects = [...denemeSubjects];
                              newSubjects[index].wrongCount = parseInt(text) || 0;
                              setDenemeSubjects(newSubjects);
                            }}
                          />
                        </View>
                        <View className="flex-1">
                          <Text className="text-xs mb-1" style={{ color: theme.colors.textMuted }}>
                            Boş
                          </Text>
                          <TextInput
                            className="border rounded-xl px-3 py-2 text-center"
                            style={{
                              backgroundColor: theme.colors.inputBackground,
                              borderColor: theme.colors.border,
                              color: theme.colors.text,
                            }}
                            keyboardType="numeric"
                            value={subject.blankCount.toString()}
                            onChangeText={(text) => {
                              const newSubjects = [...denemeSubjects];
                              newSubjects[index].blankCount = parseInt(text) || 0;
                              setDenemeSubjects(newSubjects);
                            }}
                          />
                        </View>
                      </View>
                    </View>
                  ))}
                </View>
              )}

              {/* Süre */}
              <View className="mb-6">
                <Text className="text-sm font-medium mb-2" style={{ color: theme.colors.text }}>
                  Süre (dakika)
                </Text>
                <View className="flex-row justify-center">
                  <View className="w-32">
                    <TextInput
                      className="border rounded-xl px-4 py-3 text-center"
                      style={{
                        backgroundColor: theme.colors.inputBackground,
                        borderColor: theme.colors.border,
                        color: theme.colors.text,
                      }}
                      placeholder="Süre"
                      placeholderTextColor={theme.colors.textMuted}
                      keyboardType="numeric"
                      value={formData.duration.toString()}
                      onChangeText={(text) => setFormData({ ...formData, duration: parseInt(text) || 0 })}
                    />
                  </View>
                </View>
              </View>
            </View>
          </ScrollView>

          {/* Modal Footer */}
          <View 
            className="px-5 py-4 border-t" 
            style={{ 
              backgroundColor: theme.colors.cardBackground,
              borderTopColor: theme.colors.border 
            }}
          >
            <TouchableOpacity
              className="w-full py-4 rounded-2xl border"
              style={{
                backgroundColor: !formData.title ? theme.colors.inputBackground : theme.colors.primary,
                borderColor: !formData.title ? theme.colors.border : theme.colors.primary,
              }}
              onPress={testType === 'test' ? handleSaveTest : handleSaveDeneme}
              disabled={!formData.title}
            >
              <Text 
                className="text-lg font-bold text-center" 
                style={{ 
                  color: !formData.title ? theme.colors.textMuted : '#FFFFFF' 
                }}
              >
                {testType === 'test' ? 'Testi Kaydet' : 'Denemeyi Kaydet'}
              </Text>
            </TouchableOpacity>
          </View>
        </SafeAreaView>
      </Modal>
    </SafeAreaView>
  );
}