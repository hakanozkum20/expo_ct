import { useAuth } from '@/contexts/AuthContext';
import { useTheme } from '@/contexts/ThemeContext';
import { Student } from '@/types';
import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import {
    SafeAreaView,
    ScrollView,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

export default function ParentDashboard() {
  const { theme } = useTheme();
  const { user, userRole, switchToStudent } = useAuth();
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);

  // Mock öğrenci verisi
  const mockStudents: Student[] = [
    {
      id: '1',
      name: 'Ahmet Yılmaz',
      email: 'ahmet@coachtale.com',
      examType: 'TYT',
      level: 12,
      xp: 2450,
      studyStreak: 7,
      totalStudyTime: 1250,
      totalQuestionsSolved: 450,
      averageAccuracy: 78,
      lastActivity: new Date(),
      parents: [],
    },
  ];

  const handleStudentSelect = (student: Student) => {
    setSelectedStudent(student);
  };

  const handleSwitchToStudent = () => {
    switchToStudent();
  };

  const StudentCard = ({ student }: { student: Student }) => (
    <TouchableOpacity
      className={`p-5 rounded-2xl border mb-4 ${
        selectedStudent?.id === student.id ? 'border-2' : ''
      }`}
      style={{
        backgroundColor: selectedStudent?.id === student.id 
          ? theme.colors.primary + '20' 
          : theme.colors.cardBackground,
        borderColor: selectedStudent?.id === student.id 
          ? theme.colors.primary 
          : theme.colors.border,
      }}
      onPress={() => handleStudentSelect(student)}
    >
      <View className="flex-row items-center justify-between">
        <View className="flex-row items-center flex-1">
          <View 
            className="w-12 h-12 rounded-full items-center justify-center mr-4"
            style={{ backgroundColor: theme.colors.primary }}
          >
            <Text className="text-lg font-bold" style={{ color: '#FFFFFF' }}>
              {student.name.charAt(0)}
            </Text>
          </View>
          <View className="flex-1">
            <Text className="text-lg font-bold" style={{ color: theme.colors.text }}>
              {student.name}
            </Text>
            <Text className="text-sm" style={{ color: theme.colors.textMuted }}>
              {student.examType} • Seviye {student.level}
            </Text>
            <Text className="text-xs" style={{ color: theme.colors.textMuted }}>
              Son aktivite: {student.lastActivity.toLocaleDateString('tr-TR')}
            </Text>
          </View>
        </View>
        <Ionicons 
          name="chevron-forward" 
          size={20} 
          color={theme.colors.textMuted} 
        />
      </View>
    </TouchableOpacity>
  );

  const StatCard = ({ title, value, icon, color }: {
    title: string;
    value: string;
    icon: string;
    color: string;
  }) => (
    <View 
      className="p-4 rounded-xl items-center flex-1 mx-1"
      style={{ backgroundColor: theme.colors.cardBackground }}
    >
      <Text className="text-2xl mb-2">{icon}</Text>
      <Text 
        className="text-xl font-bold mb-1"
        style={{ color: theme.colors.text }}
      >
        {value}
      </Text>
      <Text 
        className="text-xs text-center"
        style={{ color: theme.colors.textMuted }}
      >
        {title}
      </Text>
    </View>
  );

  if (!selectedStudent) {
    return (
      <SafeAreaView className="flex-1" style={{ backgroundColor: theme.colors.background }}>
        <ScrollView 
          className="flex-1"
          contentContainerStyle={{ paddingBottom: 100 }}
          showsVerticalScrollIndicator={false}
        >
          {/* Header */}
          <View className="px-5 pt-5 pb-6">
            <View className="flex-row justify-between items-center">
              <View>
                <Text className="text-2xl font-bold" style={{ color: theme.colors.text }}>
                  Veli Paneli
                </Text>
                <Text className="text-sm mt-1" style={{ color: theme.colors.textMuted }}>
                  Öğrencilerinizi takip edin
                </Text>
              </View>
              <TouchableOpacity
                className="px-4 py-2 rounded-xl border"
                style={{ borderColor: theme.colors.border }}
                onPress={handleSwitchToStudent}
              >
                <Text className="text-sm font-bold" style={{ color: theme.colors.text }}>
                  Öğrenci Modu
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Öğrenci Seçimi */}
          <View className="px-5 mb-8">
            <Text 
              className="text-lg font-bold mb-4"
              style={{ color: theme.colors.text }}
            >
              Öğrenci Seçin
            </Text>
            {mockStudents.map((student) => (
              <StudentCard key={student.id} student={student} />
            ))}
          </View>

          {/* Veli Özellikleri */}
          <View className="px-5 mb-8">
            <Text 
              className="text-lg font-bold mb-4"
              style={{ color: theme.colors.text }}
            >
              Veli Özellikleri
            </Text>
            <View 
              className="p-5 rounded-2xl"
              style={{ backgroundColor: theme.colors.cardBackground }}
            >
              <View className="flex-row items-center mb-4">
                <Ionicons name="eye" size={20} color={theme.colors.primary} style={{ marginRight: 12 }} />
                <View className="flex-1">
                  <Text className="text-sm font-medium" style={{ color: theme.colors.text }}>
                    İlerleme Takibi
                  </Text>
                  <Text className="text-xs" style={{ color: theme.colors.textMuted }}>
                    Öğrencinin günlük ve haftalık performansını görün
                  </Text>
                </View>
              </View>
              <View className="flex-row items-center mb-4">
                <Ionicons name="trophy" size={20} color={theme.colors.primary} style={{ marginRight: 12 }} />
                <View className="flex-1">
                  <Text className="text-sm font-medium" style={{ color: theme.colors.text }}>
                    Başarı Analizi
                  </Text>
                  <Text className="text-xs" style={{ color: theme.colors.textMuted }}>
                    Test sonuçları ve konu bazlı analizler
                  </Text>
                </View>
              </View>
              <View className="flex-row items-center mb-4">
                <Ionicons name="chatbubbles" size={20} color={theme.colors.primary} style={{ marginRight: 12 }} />
                <View className="flex-1">
                  <Text className="text-sm font-medium" style={{ color: theme.colors.text }}>
                    Sohbet Geçmişi
                  </Text>
                  <Text className="text-xs" style={{ color: theme.colors.textMuted }}>
                    AI mentor ile yapılan konuşmaları görün
                  </Text>
                </View>
              </View>
              <View className="flex-row items-center">
                <Ionicons name="notifications" size={20} color={theme.colors.primary} style={{ marginRight: 12 }} />
                <View className="flex-1">
                  <Text className="text-sm font-medium" style={{ color: theme.colors.text }}>
                    Bildirimler
                  </Text>
                  <Text className="text-xs" style={{ color: theme.colors.textMuted }}>
                    Önemli gelişmeler hakkında bilgilendirilme
                  </Text>
                </View>
              </View>
            </View>
          </View>
        </ScrollView>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1" style={{ backgroundColor: theme.colors.background }}>
      <ScrollView 
        className="flex-1"
        contentContainerStyle={{ paddingBottom: 100 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View className="px-5 pt-5 pb-6">
          <View className="flex-row justify-between items-center">
            <View>
              <Text className="text-2xl font-bold" style={{ color: theme.colors.text }}>
                {selectedStudent.name}
              </Text>
              <Text className="text-sm mt-1" style={{ color: theme.colors.textMuted }}>
                {selectedStudent.examType} • Seviye {selectedStudent.level}
              </Text>
            </View>
            <TouchableOpacity
              className="px-4 py-2 rounded-xl border"
              style={{ borderColor: theme.colors.border }}
              onPress={() => setSelectedStudent(null)}
            >
              <Text className="text-sm font-bold" style={{ color: theme.colors.text }}>
                Geri
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* İstatistik Kartları */}
        <View className="px-5 mb-8">
          <View className="flex-row justify-between">
            <StatCard
              title="Çözülen Soru"
              value={selectedStudent.totalQuestionsSolved.toString()}
              icon="📚"
              color={theme.colors.primary}
            />
            <StatCard
              title="Çalışma Süresi"
              value={`${Math.floor(selectedStudent.totalStudyTime / 60)}h`}
              icon="⏱️"
              color={theme.colors.accent}
            />
            <StatCard
              title="Doğruluk Oranı"
              value={`%${selectedStudent.averageAccuracy}`}
              icon="🎯"
              color={theme.colors.success}
            />
          </View>
        </View>

        {/* Günlük İlerleme */}
        <View className="px-5 mb-8">
          <Text 
            className="text-lg font-bold mb-4"
            style={{ color: theme.colors.text }}
          >
            Günlük İlerleme
          </Text>
          <View 
            className="p-5 rounded-2xl"
            style={{ backgroundColor: theme.colors.cardBackground }}
          >
            <View className="flex-row items-center mb-4">
              <Text className="text-2xl mr-4">🔥</Text>
              <View className="flex-1">
                <View className="flex-row justify-between items-center mb-2">
                  <Text 
                    className="text-base font-bold"
                    style={{ color: theme.colors.text }}
                  >
                    Çalışma Serisi
                  </Text>
                  <Text 
                    className="text-sm font-bold"
                    style={{ color: theme.colors.primary }}
                  >
                    {selectedStudent.studyStreak} gün
                  </Text>
                </View>
                <View 
                  className="h-2 rounded-full mb-1"
                  style={{ backgroundColor: theme.colors.border }}
                >
                  <View 
                    className="h-full rounded-full"
                    style={{ 
                      backgroundColor: theme.colors.primary,
                      width: `${Math.min(selectedStudent.studyStreak * 10, 100)}%` 
                    }}
                  />
                </View>
                <Text 
                  className="text-xs"
                  style={{ color: theme.colors.textMuted }}
                >
                  {selectedStudent.studyStreak >= 7 ? 'Harika gidiyor!' : 'Hedefe devam edin!'}
                </Text>
              </View>
            </View>
          </View>
        </View>

        {/* Son Aktiviteler */}
        <View className="px-5 mb-8">
          <Text 
            className="text-lg font-bold mb-4"
            style={{ color: theme.colors.text }}
          >
            Son Aktiviteler
          </Text>
          <View 
            className="p-5 rounded-2xl"
            style={{ backgroundColor: theme.colors.cardBackground }}
          >
            <View className="flex-row items-center mb-4">
              <Text className="text-xl mr-4">✅</Text>
              <View className="flex-1">
                <Text 
                  className="text-sm font-medium mb-1"
                  style={{ color: theme.colors.text }}
                >
                  Matematik Testi Tamamlandı
                </Text>
                <Text 
                  className="text-xs"
                  style={{ color: theme.colors.textMuted }}
                >
                  2 saat önce
                </Text>
              </View>
              <Text 
                className="text-sm font-bold"
                style={{ color: theme.colors.success }}
              >
                85%
              </Text>
            </View>
            <View className="flex-row items-center mb-4">
              <Text className="text-xl mr-4">📖</Text>
              <View className="flex-1">
                <Text 
                  className="text-sm font-medium mb-1"
                  style={{ color: theme.colors.text }}
                >
                  Türkçe Konu Tekrarı
                </Text>
                <Text 
                  className="text-xs"
                  style={{ color: theme.colors.textMuted }}
                >
                  4 saat önce
                </Text>
              </View>
              <Text 
                className="text-sm font-bold"
                style={{ color: theme.colors.primary }}
              >
                Tamamlandı
              </Text>
            </View>
            <View className="flex-row items-center">
              <Text className="text-xl mr-4">🤖</Text>
              <View className="flex-1">
                <Text 
                  className="text-sm font-medium mb-1"
                  style={{ color: theme.colors.text }}
                >
                  AI Mentor Sohbeti
                </Text>
                <Text 
                  className="text-xs"
                  style={{ color: theme.colors.textMuted }}
                >
                  6 saat önce
                </Text>
              </View>
              <Text 
                className="text-sm font-bold"
                style={{ color: theme.colors.warning }}
              >
                15 dk
              </Text>
            </View>
          </View>
        </View>

        {/* Motivasyon Kartı */}
        <View className="px-5 mb-5">
          <View 
            className="p-5 rounded-2xl items-center"
            style={{ backgroundColor: theme.colors.cardBackground }}
          >
            <Text className="text-4xl mb-2">💪</Text>
            <Text 
              className="text-lg font-bold mb-2 text-center"
              style={{ color: theme.colors.text }}
            >
              {selectedStudent.name} harika gidiyor!
            </Text>
            <Text 
              className="text-sm text-center leading-5"
              style={{ color: theme.colors.textMuted }}
            >
              Bu hafta {selectedStudent.totalQuestionsSolved} soru çözdü ve %{selectedStudent.averageAccuracy} doğruluk oranına ulaştı. 
              Hedefine ulaşmasına çok az kaldı! 🎯
            </Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
