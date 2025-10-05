# CoachTale AI Entegrasyonu Kurulum Rehberi

## 🤖 AI Servisleri

### OpenAI GPT-3.5-turbo (Önerilen - Ucuz Model)
1. [OpenAI Platform](https://platform.openai.com/) hesabı oluşturun
2. API Keys bölümünden yeni key oluşturun
3. `.env` dosyasını oluşturun ve API key'inizi ekleyin:

```bash
cp .env.example .env
```

4. `.env` dosyasında `OPENAI_API_KEY` değerini güncelleyin:

```env
OPENAI_API_KEY=sk-your-actual-api-key-here
```

### Alternatif AI Servisleri

#### Anthropic Claude
```env
ANTHROPIC_API_KEY=your_anthropic_api_key_here
```

#### Google AI
```env
GOOGLE_AI_API_KEY=your_google_ai_api_key_here
```

## 🔧 Kurulum Adımları

### 1. Environment Variables
```bash
# .env dosyasını oluşturun
cp .env.example .env

# API anahtarlarınızı ekleyin
nano .env
```

### 2. App.json Güncelleme
`app.json` dosyasında `extra` bölümünü güncelleyin:

```json
{
  "expo": {
    "extra": {
      "openaiApiKey": "your_openai_api_key_here",
      "supabaseUrl": "your_supabase_url_here",
      "supabaseAnonKey": "your_supabase_anon_key_here",
      "stripePublishableKey": "your_stripe_publishable_key_here"
    }
  }
}
```

### 3. Uygulamayı Yeniden Başlatın
```bash
npx expo start --clear
```

## 📚 AI Özellikleri

### Çalışma Planı Oluşturma
- **Girdi**: Öğrenci performans verileri, zayıf/güçlü konular
- **Çıktı**: Basic'ten zora doğru haftalık çalışma planı
- **Model**: GPT-3.5-turbo (ucuz ve etkili)

### Soru Analizi
- **Girdi**: Soru metni ve ders bilgisi
- **Çıktı**: Soru türü, zorluk seviyesi, çözüm adımları
- **Kullanım**: Kamera ile soru çözme

### Motivasyon Mesajları
- **Girdi**: Öğrenci ilerlemesi ve başarıları
- **Çıktı**: Kişiselleştirilmiş motivasyon mesajları
- **Kullanım**: Push notification'lar

## 💰 Maliyet Tahmini

### OpenAI GPT-3.5-turbo
- **Çalışma Planı**: ~$0.01 per plan
- **Soru Analizi**: ~$0.005 per soru
- **Motivasyon Mesajı**: ~$0.002 per mesaj

**Aylık Tahmini Maliyet**: $5-15 (1000 öğrenci için)

## 🔒 Güvenlik

### API Key Güvenliği
- `.env` dosyasını `.gitignore`'a ekleyin
- API key'leri asla kod içinde hardcode etmeyin
- Production'da environment variables kullanın

### Veri Gizliliği
- Öğrenci verileri AI servislerine gönderilmeden önce anonimleştirilir
- Sadece gerekli veriler AI servislerine gönderilir
- API key'ler güvenli şekilde saklanır

## 🚀 Test Etme

### Mock Mode
API key olmadan uygulama çalışır (mock verilerle):
- Çalışma planları oluşturulur
- AI özellikleri sınırlı çalışır
- Gerçek AI yanıtları alınmaz

### AI Mode
API key eklendikten sonra:
- Gerçek AI yanıtları alınır
- Kişiselleştirilmiş planlar oluşturulur
- Gelişmiş analiz yapılır

## 📞 Destek

### Sorun Giderme
1. **API Key Hatası**: `.env` dosyasını kontrol edin
2. **Network Hatası**: İnternet bağlantısını kontrol edin
3. **Rate Limit**: API limitlerini kontrol edin

### Loglar
```bash
# Detaylı loglar için
npx expo start --clear --verbose
```

## 🔄 Güncellemeler

### Yeni AI Modeli Ekleme
1. `src/services/aiService.ts` dosyasını güncelleyin
2. Yeni model için API key ekleyin
3. Model seçimi için UI güncelleyin

### Özelleştirme
- Prompt'ları `aiService.ts` dosyasında düzenleyin
- Yeni AI özellikleri ekleyin
- Farklı modelleri test edin

---

**Not**: Bu rehber CoachTale AI entegrasyonu için hazırlanmıştır. API key'lerinizi güvenli tutun ve production'da environment variables kullanın.
