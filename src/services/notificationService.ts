// CoachTale - Push Notification Service
// Push notification yönetimi servisi

import AsyncStorage from '@react-native-async-storage/async-storage';
import Constants from 'expo-constants';
import * as Device from 'expo-device';
import type * as ExpoNotifications from 'expo-notifications';

// Not: Expo Go'da (storeClient) uzaktan bildirimler desteklenmez. Dinamik import ve guard ile güvenli başlatılır.

export interface NotificationData {
  title: string;
  body: string;
  data?: any;
  scheduledTime?: Date;
}

export interface StudyPlanNotification {
  type: 'study_plan_ready' | 'study_reminder' | 'goal_achieved' | 'streak_reminder';
  title: string;
  body: string;
  data: {
    planId?: string;
    subject?: string;
    time?: string;
    streak?: number;
  };
}

class NotificationService {
  private isInitialized = false;
  private notifications: typeof ExpoNotifications | null = null;

  // Servisi başlat
  async initialize(): Promise<boolean> {
    try {
      if (this.isInitialized) return true;

      const isStoreClient = Constants.executionEnvironment === 'storeClient';
      // Expo Go veya emülatör ortamında bildirimleri başlatma
      if (!Device.isDevice || isStoreClient) {
        console.log('Push notifications Expo Go veya simülatörde tam desteklenmiyor');
        return false;
      }

      // Dinamik import
      const Notifications = await import('expo-notifications');
      this.notifications = Notifications;

      // Notification handler
      this.notifications.setNotificationHandler({
        handleNotification: async () => ({
          shouldShowAlert: true,
          shouldPlaySound: true,
          shouldSetBadge: false,
        }),
      });

      // İzin kontrolü
      const { status: existingStatus } = await this.notifications.getPermissionsAsync();
      let finalStatus = existingStatus;

      if (existingStatus !== 'granted') {
        const { status } = await this.notifications.requestPermissionsAsync();
        finalStatus = status;
      }

      if (finalStatus !== 'granted') {
        console.log('Push notification izni verilmedi');
        return false;
      }

      // Token al
      const token = await this.getExpoPushToken();
      if (token) {
        await this.saveTokenToStorage(token);
        console.log('Push notification token:', token);
      }

      // Background notification handler
      this.notifications.addNotificationReceivedListener(this.handleNotification);
      this.notifications.addNotificationResponseReceivedListener(this.handleNotificationResponse);

      this.isInitialized = true;
      return true;
    } catch (error) {
      console.error('Notification service initialization error:', error);
      return false;
    }
  }

  // Expo push token al
  private async getExpoPushToken(): Promise<string | null> {
    try {
      if (!this.notifications) return null;
      const token = await this.notifications.getExpoPushTokenAsync({
        projectId: 'your-expo-project-id', // Expo proje ID'si
      });
      return token.data;
    } catch (error) {
      console.error('Expo push token error:', error);
      return null;
    }
  }

  // Token'ı storage'a kaydet
  private async saveTokenToStorage(token: string): Promise<void> {
    try {
      await AsyncStorage.setItem('expo_push_token', token);
    } catch (error) {
      console.error('Token save error:', error);
    }
  }

  // Token'ı storage'dan al
  async getStoredToken(): Promise<string | null> {
    try {
      return await AsyncStorage.getItem('expo_push_token');
    } catch (error) {
      console.error('Token get error:', error);
      return null;
    }
  }

  // Bildirim gönder
  async sendNotification(notification: NotificationData): Promise<void> {
    try {
      if (!this.notifications) return;
      const notificationContent = {
        title: notification.title,
        body: notification.body,
        data: notification.data || {},
        sound: 'default',
        priority: this.notifications.AndroidNotificationPriority.HIGH,
      };

      if (notification.scheduledTime) {
        // Zamanlanmış bildirim
        await this.notifications.scheduleNotificationAsync({
          content: notificationContent,
          trigger: {
            date: notification.scheduledTime,
          },
        });
      } else {
        // Anında bildirim
        await this.notifications.presentNotificationAsync(notificationContent);
      }
    } catch (error) {
      console.error('Send notification error:', error);
    }
  }

  // Çalışma planı bildirimi gönder
  async sendStudyPlanNotification(planId: string, weekStart: string): Promise<void> {
    const notification: StudyPlanNotification = {
      type: 'study_plan_ready',
      title: '📅 Yeni Haftalık Plan Hazır!',
      body: `${weekStart} tarihli çalışma planınız AI tarafından hazırlandı. Hemen inceleyin!`,
      data: {
        planId,
      },
    };

    await this.sendNotification(notification);
  }

  // Çalışma hatırlatıcısı gönder
  async sendStudyReminder(subject: string, time: string): Promise<void> {
    const notification: StudyPlanNotification = {
      type: 'study_reminder',
      title: '⏰ Çalışma Zamanı!',
      body: `${subject} dersiniz için ${time} zamanı geldi. Hemen başlayın!`,
      data: {
        subject,
        time,
      },
    };

    await this.sendNotification(notification);
  }

  // Hedef başarı bildirimi gönder
  async sendGoalAchievedNotification(goal: string): Promise<void> {
    const notification: StudyPlanNotification = {
      type: 'goal_achieved',
      title: '🎉 Tebrikler!',
      body: `${goal} hedefinizi başarıyla tamamladınız! Harika gidiyorsunuz!`,
      data: {},
    };

    await this.sendNotification(notification);
  }

  // Seri bildirimi gönder
  async sendStreakReminder(streak: number): Promise<void> {
    const notification: StudyPlanNotification = {
      type: 'streak_reminder',
      title: '🔥 Seri Devam Ediyor!',
      body: `${streak} günlük çalışma seriniz var! Bugün de devam edin!`,
      data: {
        streak,
      },
    };

    await this.sendNotification(notification);
  }

  // Haftalık plan hatırlatıcısı zamanla
  async scheduleWeeklyPlanReminder(): Promise<void> {
    try {
      // Her pazar 20:00'de haftalık plan hatırlatıcısı
      const now = new Date();
      const nextSunday = new Date(now);
      nextSunday.setDate(now.getDate() + (7 - now.getDay()));
      nextSunday.setHours(20, 0, 0, 0);

      // Eğer bu haftanın pazarı geçmişse, gelecek haftanın pazarını al
      if (nextSunday <= now) {
        nextSunday.setDate(nextSunday.getDate() + 7);
      }

      await Notifications.scheduleNotificationAsync({
        content: {
          title: '📅 Haftalık Plan Kontrolü',
          body: 'Yeni hafta için çalışma planınız hazırlanıyor. Yarın kontrol edin!',
          data: { type: 'weekly_plan_reminder' },
        },
        trigger: {
          date: nextSunday,
          repeats: true,
        },
      });

      console.log('Weekly plan reminder scheduled for:', nextSunday);
    } catch (error) {
      console.error('Schedule weekly reminder error:', error);
    }
  }

  // Günlük çalışma hatırlatıcıları zamanla
  async scheduleDailyStudyReminders(): Promise<void> {
    try {
      if (!this.notifications) return;
      const studyTimes = ['09:00', '14:00', '19:00']; // Sabah, öğle, akşam

      for (const time of studyTimes) {
        const [hours, minutes] = time.split(':').map(Number);
        const now = new Date();
        const scheduledTime = new Date(now);
        scheduledTime.setHours(hours, minutes, 0, 0);

        // Eğer zaman geçmişse, yarın için zamanla
        if (scheduledTime <= now) {
          scheduledTime.setDate(scheduledTime.getDate() + 1);
        }

        await this.notifications.scheduleNotificationAsync({
          content: {
            title: '📚 Çalışma Zamanı!',
            body: `${time} çalışma saatiniz geldi. Hemen başlayın!`,
            data: { type: 'daily_study_reminder', time },
          },
          trigger: {
            date: scheduledTime,
            repeats: true,
          },
        });
      }

      console.log('Daily study reminders scheduled');
    } catch (error) {
      console.error('Schedule daily reminders error:', error);
    }
  }

  // Tüm zamanlanmış bildirimleri temizle
  async cancelAllScheduledNotifications(): Promise<void> {
    try {
      if (!this.notifications) return;
      await this.notifications.cancelAllScheduledNotificationsAsync();
      console.log('All scheduled notifications cancelled');
    } catch (error) {
      console.error('Cancel notifications error:', error);
    }
  }

  // Belirli bir bildirimi iptal et
  async cancelNotification(notificationId: string): Promise<void> {
    try {
      if (!this.notifications) return;
      await this.notifications.cancelScheduledNotificationAsync(notificationId);
    } catch (error) {
      console.error('Cancel notification error:', error);
    }
  }

  // Bildirim handler
  private handleNotification = (notification: any) => {
    console.log('Notification received:', notification);
    // Bildirim geldiğinde yapılacak işlemler
  };

  // Bildirim tıklama handler
  private handleNotificationResponse = (response: any) => {
    console.log('Notification response:', response);
    const data = response.notification.request.content.data;
    
    // Bildirim türüne göre işlem yap
    switch (data?.type) {
      case 'study_plan_ready':
        // Çalışma planı ekranına git
        break;
      case 'study_reminder':
        // Çalışma ekranına git
        break;
      case 'goal_achieved':
        // Başarı ekranına git
        break;
      case 'streak_reminder':
        // Ana ekrana git
        break;
      default:
        break;
    }
  };

  // Badge sayısını güncelle
  async setBadgeCount(count: number): Promise<void> {
    try {
      if (!this.notifications) return;
      await this.notifications.setBadgeCountAsync(count);
    } catch (error) {
      console.error('Set badge count error:', error);
    }
  }

  // Badge sayısını temizle
  async clearBadgeCount(): Promise<void> {
    try {
      if (!this.notifications) return;
      await this.notifications.setBadgeCountAsync(0);
    } catch (error) {
      console.error('Clear badge count error:', error);
    }
  }
}

export const notificationService = new NotificationService();
export default notificationService;
