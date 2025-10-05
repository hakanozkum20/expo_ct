import ThemeSwitch from '@/components/customs/ThemeSwitch';
import { useBadge } from '@/contexts/BadgeContext';
import { useTheme } from '@/contexts/ThemeContext';
import React, { useEffect, useRef, useState } from 'react';
import {
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

interface ChatMessage {
  id: string;
  text: string;
  isUser: boolean;
  timestamp: Date;
}

export default function ChatScreen() {
  const { theme } = useTheme();
  const { markChatAsRead, resetChatBadge } = useBadge();
  const scrollViewRef = useRef<ScrollView>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      text: 'Merhaba! Ben CoachTale AI Mentor\'um. Size nasıl yardımcı olabilirim?',
      isUser: false,
      timestamp: new Date(),
    },
  ]);
  const [inputText, setInputText] = useState('');

  // Chat sayfasına girildiğinde badge'i sıfırla
  useEffect(() => {
    markChatAsRead();
  }, [markChatAsRead]);

  // Mesajlar değiştiğinde scroll'u en alta kaydır
  useEffect(() => {
    setTimeout(() => {
      scrollViewRef.current?.scrollToEnd({ animated: true });
    }, 100);
  }, [messages]);

  const sendMessage = () => {
    if (inputText.trim()) {
      const newMessage: ChatMessage = {
        id: Date.now().toString(),
        text: inputText,
        isUser: true,
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, newMessage]);
      setInputText('');
      
      // Klavyeyi kapat
      Keyboard.dismiss();
      
      // AI yanıtı simüle et
      setTimeout(() => {
        const aiResponse: ChatMessage = {
          id: (Date.now() + 1).toString(),
          text: 'Bu konuda size yardımcı olabilirim. Daha detaylı bilgi verebilir misiniz?',
          isUser: false,
          timestamp: new Date(),
        };
        setMessages(prev => [...prev, aiResponse]);
      }, 1000);
    }
  };

  return (
    <SafeAreaView className="flex-1" style={{ backgroundColor: theme.colors.background, paddingBottom: 90 }}>
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        className="flex-1"
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 0}
      >
        {/* Header */}
        <View className="px-5 pt-3 pb-2">
          <View className="flex-row justify-between items-center">
            <View>
              <Text 
                className="text-2xl font-bold"
                style={{ color: theme.colors.text }}
              >
                AI Mentor
              </Text>
              <Text 
                className="text-sm mt-1"
                style={{ color: theme.colors.textMuted }}
              >
                Motivasyon ve destek al
              </Text>
            </View>
            <View className="flex-row items-center space-x-2">
              <TouchableOpacity
                className="px-3 py-1 rounded-full"
                style={{ backgroundColor: theme.colors.secondary }}
                onPress={resetChatBadge}
              >
                <Text 
                  className="text-xs font-bold"
                  style={{ color: theme.colors.text }}
                >
                  Badge Test
                </Text>
              </TouchableOpacity>
              <ThemeSwitch size="sm" />
            </View>
          </View>
        </View>

        {/* Messages Container */}
        <View className="flex-1 px-5">
          <ScrollView 
            ref={scrollViewRef}
            className="flex-1" 
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingBottom: 20 }}
            keyboardShouldPersistTaps="handled"
          >
            {messages.map((message) => (
              <View
                key={message.id}
                className={`my-2 ${message.isUser ? 'items-end' : 'items-start'}`}
              >
                <View
                  className="max-w-[80%] p-3 rounded-2xl"
                  style={{
                    backgroundColor: message.isUser 
                      ? theme.colors.primary 
                      : theme.colors.inputBackground
                  }}
                >
                  <Text 
                    className="text-base leading-5"
                    style={{ color: theme.colors.text }}
                  >
                    {message.text}
                  </Text>
                </View>
              </View>
            ))}
          </ScrollView>
        </View>

        {/* Input Container */}
        <View 
          className="px-5 py-4 border-t"
          style={{ 
            backgroundColor: theme.colors.cardBackground,
            borderTopColor: theme.colors.border,
            borderTopWidth: 1,
            shadowColor: theme.colors.shadow,
            shadowOffset: { width: 0, height: -2 },
            shadowOpacity: 0.1,
            shadowRadius: 4,
            elevation: 8,
            zIndex: 1000
          }}
        >
          <View className="flex-row items-end space-x-3">
            <TextInput
              className="flex-1 border rounded-3xl px-4 py-3 max-h-24 min-h-[48px]"
              style={{ 
                backgroundColor: theme.colors.inputBackground,
                borderColor: theme.colors.primary,
                borderWidth: 2,
                color: theme.colors.text,
                fontSize: 16,
                shadowColor: theme.colors.shadow,
                shadowOffset: { width: 0, height: 1 },
                shadowOpacity: 0.1,
                shadowRadius: 2,
                elevation: 2
              }}
              placeholder="Mesajınızı yazın..."
              placeholderTextColor={theme.colors.textMuted}
              value={inputText}
              onChangeText={setInputText}
              multiline
              textAlignVertical="top"
              returnKeyType="send"
              onSubmitEditing={sendMessage}
              autoFocus={false}
              editable={true}
            />
            <TouchableOpacity
              className="px-5 py-3 rounded-3xl min-h-[48px] justify-center"
              style={{ 
                backgroundColor: theme.colors.primary,
                shadowColor: theme.colors.primary,
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.3,
                shadowRadius: 4,
                elevation: 4
              }}
              onPress={sendMessage}
            >
              <Text 
                className="font-bold text-base"
                style={{ color: theme.colors.text }}
              >
                Gönder
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}