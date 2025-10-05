# 🎓 CoachTale - AI Destekli Eğitim Platformu

CoachTale, Türk öğrenciler için özel olarak tasarlanmış, yapay zeka destekli eğitim platformudur. TYT, AYT, LGS ve YDS sınavlarına hazırlanan öğrencilere kişiselleştirilmiş çalışma planları, akıllı soru analizi ve motivasyonel AI mentor desteği sunar.

## 🌟 Özellikler

### 🤖 AI Destekli Özellikler
- **Kişiselleştirilmiş Çalışma Planları**: OpenAI GPT-3.5-turbo ile oluşturulan, öğrenci performansına göre adapte edilen haftalık planlar
- **Akıllı Soru Analizi**: Kamera ile çekilen soruların AI tarafından analiz edilmesi
- **Motivasyonel AI Mentor**: Öğrenci ilerlemesine göre kişiselleştirilmiş motivasyon mesajları
- **Performans Analizi**: Deneme sınavları ve test sonuçlarından zayıf/güçlü konuların belirlenmesi

### 📚 Eğitim İçerikleri
- **Sınav Türleri**: TYT, AYT, LGS, YDS desteği
- **Ders Kapsamı**: Matematik, Türkçe, Fizik, Kimya, Biyoloji, Tarih, Coğrafya, Felsefe
- **Zorluk Seviyeleri**: Basic (Temel) → Medium (Orta) → Advanced (İleri) progresif öğrenme
- **Konu Bazlı Takip**: Her ders için detaylı konu analizi ve ilerleme takibi

### 💳 Abonelik Sistemi
- **Ücretsiz Plan**: Haftalık 5 AI sohbet, 1 çalışma planı, 5 kamera sorusu
- **Standart Plan**: $15/ay - Haftalık 20 AI sohbet, 2 çalışma planı, 15 kamera sorusu
- **Premium Plan**: $25/ay - Sınırsız AI sohbet, sınırsız çalışma planı, sınırsız kamera sorusu
- **Yıllık İndirim**: 2 ay bedava (10 aylık ödeme)

### 🔔 Akıllı Bildirimler
- **Haftalık Plan Hatırlatıcıları**: Her pazar yeni plan bildirimi
- **Günlük Çalışma Hatırlatıcıları**: 09:00, 14:00, 19:00 saatlerinde
- **Hedef Başarı Bildirimleri**: Hedef tamamlandığında tebrik mesajları
- **Seri Hatırlatıcıları**: Çalışma serisi devam etmesi için motivasyon

### 👨‍👩‍👧‍👦 Veli Takip Sistemi
- **Çocuk İzleme**: Veli hesapları ile çocukların ilerlemesini takip
- **Detaylı Raporlar**: Haftalık/aylık performans raporları
- **Hedef Belirleme**: Çocuklar için özel hedefler koyma
- **İletişim**: AI mentor ile çocuk arasındaki konuşmaları görme

## 🛠️ Teknoloji Stack

### Frontend
- **React Native + Expo**: Cross-platform mobil uygulama
- **TypeScript**: Tip güvenliği ve geliştirici deneyimi
- **NativeWind**: Tailwind CSS ile hızlı styling
- **React Navigation**: Gelişmiş navigasyon sistemi
- **Redux Toolkit**: State management

### Backend & Veritabanı
- **Supabase**: PostgreSQL veritabanı ve authentication
- **Row Level Security (RLS)**: Güvenli veri erişimi
- **Real-time Subscriptions**: Canlı veri güncellemeleri
- **Storage**: Dosya ve resim depolama

### AI & Machine Learning
- **OpenAI GPT-3.5-turbo**: Ana AI modeli (ucuz ve etkili)
- **Mistral AI**: OCR ve görsel analiz
- **Custom AI Prompts**: Türkçe eğitim içerikleri için özelleştirilmiş prompt'lar

### Ödeme & Entegrasyonlar
- **Stripe**: Güvenli ödeme işlemleri
- **Firebase**: Push notification servisleri
- **Expo Notifications**: Mobil bildirim yönetimi

### Geliştirme Araçları
- **ESLint + Prettier**: Kod kalitesi ve formatlama
- **TypeScript Strict Mode**: Katı tip kontrolü
- **Expo Dev Tools**: Geliştirme ve debugging
- **Git Hooks**: Otomatik kod kontrolü

## 🚀 Kurulum

### Gereksinimler
- Node.js 18+ 
- npm veya yarn
- Expo CLI
- iOS Simulator (iOS için) veya Android Studio (Android için)

### Adım 1: Projeyi Klonlayın
```bash
git clone https://github.com/your-username/coachtale.git
cd coachtale
```

### Adım 2: Bağımlılıkları Yükleyin
   ```bash
   npm install
# veya
yarn install
```

### Adım 3: Environment Variables
```bash
# .env dosyasını oluşturun
cp .env.example .env

# API anahtarlarınızı ekleyin
nano .env
```

Gerekli API anahtarları:
```env
# OpenAI (Zorunlu)
OPENAI_API_KEY=sk-your-openai-api-key-here

# Supabase (Zorunlu)
SUPABASE_URL=your-supabase-url-here
SUPABASE_ANON_KEY=your-supabase-anon-key-here

# Stripe (Opsiyonel - Test için)
STRIPE_PUBLISHABLE_KEY=pk_test_your-stripe-key-here
STRIPE_SECRET_KEY=sk_test_your-stripe-secret-here

# Firebase (Opsiyonel - Push notifications için)
FIREBASE_PROJECT_ID=your-firebase-project-id
FIREBASE_API_KEY=your-firebase-api-key
```

### Adım 4: Supabase Kurulumu
1. [Supabase](https://supabase.com) hesabı oluşturun
2. Yeni proje oluşturun
3. `database/schema.sql` dosyasını çalıştırın
4. API anahtarlarını `.env` dosyasına ekleyin

### Adım 5: Uygulamayı Başlatın
   ```bash
# Development server
   npx expo start

# iOS Simulator
npx expo start --ios

# Android Emulator
npx expo start --android

# Web browser
npx expo start --web
```

## 📱 Uygulama Yapısı

### Klasör Yapısı
```
coachtale/
├── app/                        # Expo Router sayfaları (presentation entry)
│   ├── (auth)/                # Auth stack
│   ├── (tabs)/                # Ana tab navigasyonu
│   ├── study-plan.tsx         # Çalışma planı
│   └── profile.tsx            # Profil
├── src/
│   ├── presentation/          # UI, ekranlar, router-seviye kod
│   │   ├── components/        # Yeniden kullanılabilir UI
│   │   ├── screens/           # Ekranlar
│   │   └── navigation/        # Navigasyon yardımcıları
│   ├── domain/                # İş kuralları (SOLID - Abstraction)
│   │   ├── entities/          # Çekirdek modeller
│   │   ├── value-objects/     # Değer nesneleri
│   │   ├── repositories/      # Port arayüzleri
│   │   └── services/          # Domain servis arayüzleri
│   ├── application/           # Use case katmanı
│   │   ├── use-cases/         # Komut/sorgu akışları
│   │   └── dto/               # Veri transfer objeleri
│   ├── infrastructure/        # Adaptörler (Supabase/HTTP/Stripe/OpenAI vs.)
│   │   ├── supabase/
│   │   ├── stripe/
│   │   ├── ai/
│   │   └── notification/
│   ├── data/                  # Repository implementasyonları
│   ├── core/                  # Ortak çekirdek (config, env, di)
│   ├── shared/                # Ortak util, types, constants
│   └── contexts/              # React Context providers
├── database/                  # Veritabanı şemaları
├── assets/                    # Statik dosyalar
└── docs/                      # Dokümantasyon
```

### Ana Bileşenler

#### 🏠 HomeScreen
- Kullanıcı dashboard'u
- Hızlı erişim butonları
- Günlük hedefler ve ilerleme
- Son aktiviteler
- Motivasyon kartları

#### 📅 StudyPlanScreen
- AI destekli haftalık çalışma planı
- Günlük program detayları
- Konu bazlı ilerleme takibi
- Plan oluşturma ve güncelleme

#### 🤖 ChatScreen
- AI mentor ile sohbet
- Kişiselleştirilmiş yanıtlar
- Soru sorma ve cevap alma
- Konuşma geçmişi

#### 📊 StatsScreen
- Performans analizi
- İlerleme grafikleri
- Başarı istatistikleri
- Hedef takibi

#### 📷 CameraScreen
- Soru fotoğrafı çekme
- OCR ile metin çıkarma
- AI ile soru analizi
- Çözüm adımları

## 🔧 Geliştirme

### Kod Standartları
- **TypeScript**: %100 TypeScript kullanımı
- **ESLint**: Kod kalitesi kuralları
- **Prettier**: Otomatik kod formatlama
- **Conventional Commits**: Standart commit mesajları

### Git Workflow
```bash
# Feature branch oluştur
git checkout -b feature/new-feature

# Değişiklikleri commit et
git add .
git commit -m "feat: add new feature"

# Branch'i push et
git push origin feature/new-feature

# Pull request oluştur
```

### Test Etme
```bash
# Lint kontrolü
npm run lint

# Type kontrolü
npm run type-check

# Uygulamayı test et
npx expo start --clear
```

### Debugging
```bash
# Detaylı loglar
npx expo start --verbose

# Debug mode
npx expo start --dev-client

# Production build
npx expo build
```

## 🚀 Deployment

### Staging Environment
```bash
# Staging build
npx expo build --platform all --release-channel staging

# TestFlight (iOS)
npx expo build --platform ios --release-channel staging

# Google Play (Android)
npx expo build --platform android --release-channel staging
```

### Production Environment
```bash
# Production build
npx expo build --platform all --release-channel production

# App Store submission
npx expo submit --platform ios

# Google Play submission
npx expo submit --platform android
```

## 📊 Performans

### Optimizasyonlar
- **Lazy Loading**: Sayfalar ve bileşenler için
- **Image Optimization**: Resim sıkıştırma ve cache
- **Bundle Splitting**: Kod bölme ve lazy loading
- **Memory Management**: Gereksiz re-render'ları önleme

### Monitoring
- **Crashlytics**: Hata takibi
- **Analytics**: Kullanıcı davranış analizi
- **Performance**: Uygulama performans metrikleri
- **API Monitoring**: Backend servis durumu

## 🔒 Güvenlik

### Veri Güvenliği
- **End-to-End Encryption**: Hassas verilerin şifrelenmesi
- **Row Level Security**: Veritabanı seviyesinde güvenlik
- **API Key Management**: Güvenli anahtar yönetimi
- **Input Validation**: Kullanıcı girdisi doğrulama

### Privacy
- **GDPR Compliance**: Avrupa veri koruma yasaları
- **KVKK Compliance**: Türkiye kişisel veri koruma yasası
- **Data Minimization**: Minimum veri toplama
- **User Consent**: Açık kullanıcı onayı

## 🤝 Katkıda Bulunma

### Geliştirici Rehberi
1. Fork yapın
2. Feature branch oluşturun
3. Değişikliklerinizi commit edin
4. Pull request oluşturun

### Kod Review Süreci
- En az 2 kişi tarafından review
- Test coverage %80+
- Lint ve type check geçmeli
- Documentation güncellenmeli

### Issue Reporting
- Bug reportları için GitHub Issues kullanın
- Feature request'ler için discussion açın
- Security issue'lar için private iletişim

## 📞 Destek

### Dokümantasyon
- [API Dokümantasyonu](./docs/api.md)
- [AI Servisleri](./docs/ai-services.md)
- [Database Schema](./docs/database.md)
- [Deployment Guide](./docs/deployment.md)

### İletişim
- **Email**: support@coachtale.com
- **Discord**: [CoachTale Community](https://discord.gg/coachtale)
- **GitHub**: [Issues](https://github.com/coachtale/coachtale/issues)

### Lisans
Bu proje MIT lisansı altında lisanslanmıştır. Detaylar için [LICENSE](LICENSE) dosyasına bakın.

## 🎯 Roadmap

### Q1 2024
- [x] Temel AI entegrasyonu
- [x] Çalışma planı sistemi
- [x] Push notification'lar
- [ ] Veli portalı geliştirmeleri

### Q2 2024
- [ ] Gelişmiş analitikler
- [ ] Sosyal özellikler
- [ ] Gamification sistemi
- [ ] Offline mode

### Q3 2024
- [ ] Web platformu
- [ ] API v2
- [ ] Multi-language support
- [ ] Advanced AI features

---

**CoachTale** ile eğitimde yapay zekanın gücünü keşfedin! 🚀

*"Her öğrenci benzersizdir, her öğrenme yolu da öyle."*