// CoachTale - AI Service
// OpenAI GPT-3.5-turbo ile AI entegrasyonu

import { ApiResponse } from '@/types';
import Constants from 'expo-constants';

// Environment variables
const OPENAI_API_KEY = Constants.expoConfig?.extra?.openaiApiKey || process.env.OPENAI_API_KEY;
const OPENAI_BASE_URL = 'https://api.openai.com/v1';

export interface AIStudyPlanRequest {
  examType: string;
  weakSubjects: string[];
  strongSubjects: string[];
  weakTopics: Array<{ subject: string; topic: string; accuracy: number }>;
  strongTopics: Array<{ subject: string; topic: string; accuracy: number }>;
  preferences: {
    maxDailyHours: number;
    preferredStudyTimes: string[];
    breakFrequency: number;
  };
}

export interface AIStudyPlanResponse {
  weeklyPlan: {
    focusAreas: string[];
    dailyPlans: Array<{
      day: string;
    subjects: Array<{
        subject: string;
        topic: string;
        duration: number;
        priority: 'high' | 'medium' | 'low';
      difficulty: 'easy' | 'medium' | 'hard';
        order: number; // Basic'ten zora doğru sıralama
      }>;
    }>;
  };
  reasoning: string;
    recommendations: string[];
}

class AIService {
  private apiKey: string;

  constructor() {
    this.apiKey = OPENAI_API_KEY || '';
    if (!this.apiKey) {
      console.warn('OpenAI API key not found. AI features will be limited.');
    }
  }

  // AI ile çalışma planı oluştur
  async generateStudyPlan(request: AIStudyPlanRequest): Promise<ApiResponse<AIStudyPlanResponse>> {
    try {
      // API anahtarı kontrolü
      if (!this.apiKey || this.apiKey === 'your_openai_api_key_here') {
        console.warn('OpenAI API key not configured, using mock response');
        return this.getMockResponse(request);
      }

      // Gerçek AI API çağrısı
      const prompt = this.buildStudyPlanPrompt(request);
      const response = await this.callOpenAI(prompt);
      
      return {
        success: true,
        data: response,
        message: 'AI çalışma planı başarıyla oluşturuldu',
      };
    } catch (error) {
      console.error('AI study plan generation error:', error);
      console.warn('Falling back to mock response due to AI error');
      
      return {
        success: true, // Mock response başarılı olarak döndür
        data: this.getMockResponse(request).data,
        message: 'AI servisi kullanılamadı, örnek plan oluşturuldu',
      };
    }
  }

  // OpenAI API çağrısı - Generic
  private async callOpenAI(prompt: string, isJson: boolean = true): Promise<any> {
    const response = await fetch(`${OPENAI_BASE_URL}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${this.apiKey}`,
      },
      body: JSON.stringify({
        model: 'gpt-3.5-turbo',
        messages: [
          {
            role: 'system',
            content: isJson 
              ? 'Sen bir eğitim uzmanısın ve öğrenciler için kişiselleştirilmiş çalışma planları hazırlıyorsun. Türkçe yanıt ver ve JSON formatında yanıtla.'
              : 'Sen bir eğitim uzmanısın ve öğrenciler için motivasyon verici mesajlar yazıyorsun. Türkçe yanıt ver.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        max_tokens: 2000,
        temperature: 0.7,
      }),
    });

    if (!response.ok) {
      throw new Error(`OpenAI API error: ${response.status}`);
    }

    const data = await response.json();
    const content = data.choices[0].message.content;
    
    if (isJson) {
      try {
        return JSON.parse(content);
      } catch (parseError) {
        console.error('JSON parse error:', parseError);
        throw new Error('AI yanıtı parse edilemedi');
      }
    } else {
      return content;
    }
  }

  // Prompt oluştur
  private buildStudyPlanPrompt(request: AIStudyPlanRequest): string {
    return `
Sınav türü: ${request.examType}

Zayıf dersler: ${request.weakSubjects.join(', ')}
Güçlü dersler: ${request.strongSubjects.join(', ')}

Zayıf konular:
${request.weakTopics.map(t => `- ${t.subject}: ${t.topic} (Doğruluk: %${t.accuracy})`).join('\n')}

Güçlü konular:
${request.strongTopics.map(t => `- ${t.subject}: ${t.topic} (Doğruluk: %${t.accuracy})`).join('\n')}

Tercihler:
- Günlük maksimum çalışma süresi: ${request.preferences.maxDailyHours} saat
- Tercih edilen çalışma saatleri: ${request.preferences.preferredStudyTimes.join(', ')}
- Mola sıklığı: ${request.preferences.breakFrequency} dakika

Lütfen aşağıdaki JSON formatında haftalık çalışma planı oluştur:

1. Konuları basic'ten zora doğru sırala (order: 1, 2, 3...)
2. Zayıf konulara daha fazla zaman ayır
3. Güçlü konuları pekiştirici olarak kullan
4. Her gün için dengeli dağılım yap
5. Cumartesi deneme sınavı, Pazar tekrar olsun

JSON formatı:
{
  "weeklyPlan": {
    "focusAreas": ["odak alanı 1", "odak alanı 2"],
    "dailyPlans": [
      {
        "day": "Pazartesi",
        "subjects": [
          {
            "subject": "Matematik",
            "topic": "Temel İşlemler",
            "duration": 60,
            "priority": "high",
            "difficulty": "easy",
            "order": 1
          }
        ]
      }
    ]
  },
  "reasoning": "Plan oluşturma mantığı",
  "recommendations": ["öneri 1", "öneri 2"]
}
`;
  }

  // Mock yanıt (API key yoksa)
  private getMockResponse(request: AIStudyPlanRequest): ApiResponse<AIStudyPlanResponse> {
    const mockResponse: AIStudyPlanResponse = {
      weeklyPlan: {
        focusAreas: [
          `${request.weakSubjects[0]} - Temel Konular`,
          `${request.weakSubjects[1] || request.weakSubjects[0]} - Orta Seviye`,
          'Genel Tekrar ve Pekiştirme'
        ],
        dailyPlans: this.generateMockDailyPlans(request),
      },
      reasoning: 'Mock veri kullanılarak oluşturuldu. API key eklenerek gerçek AI yanıtı alınabilir.',
      recommendations: [
        'Zayıf konulara daha fazla zaman ayırın',
        'Güçlü konuları pekiştirici olarak kullanın',
        'Düzenli tekrar yapın',
        'Deneme sınavları ile kendinizi test edin'
      ],
    };
    
    return {
      success: true,
      data: mockResponse,
      message: 'Mock çalışma planı oluşturuldu',
    };
  }

  // Mock günlük planlar oluştur
  private generateMockDailyPlans(request: AIStudyPlanRequest) {
    const days = ['Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi', 'Pazar'];
    const dailyPlans: any[] = [];

    // Basic'ten zora doğru konu sıralaması
    const basicTopics = [
      { subject: 'Matematik', topic: 'Temel İşlemler', difficulty: 'easy' as const },
      { subject: 'Türkçe', topic: 'Dil Bilgisi', difficulty: 'easy' as const },
      { subject: 'Fizik', topic: 'Temel Kavramlar', difficulty: 'easy' as const },
    ];

    const mediumTopics = [
      { subject: 'Matematik', topic: 'Fonksiyonlar', difficulty: 'medium' as const },
      { subject: 'Türkçe', topic: 'Paragraf', difficulty: 'medium' as const },
      { subject: 'Fizik', topic: 'Elektrik', difficulty: 'medium' as const },
    ];

    const hardTopics = [
      { subject: 'Matematik', topic: 'Türev', difficulty: 'hard' as const },
      { subject: 'Türkçe', topic: 'Edebiyat', difficulty: 'hard' as const },
      { subject: 'Fizik', topic: 'Optik', difficulty: 'hard' as const },
    ];

    days.forEach((day, index) => {
      const subjects = [];

      if (day === 'Pazartesi') {
        // Basic konular
        subjects.push(
          { ...basicTopics[0], duration: 90, priority: 'high' as const, order: 1 },
          { ...basicTopics[1], duration: 60, priority: 'medium' as const, order: 2 }
        );
      } else if (day === 'Salı') {
        // Basic + Medium
        subjects.push(
          { ...basicTopics[2], duration: 75, priority: 'high' as const, order: 1 },
          { ...mediumTopics[0], duration: 60, priority: 'medium' as const, order: 2 }
        );
      } else if (day === 'Çarşamba') {
        // Medium konular
        subjects.push(
          { ...mediumTopics[1], duration: 90, priority: 'high' as const, order: 1 },
          { ...mediumTopics[2], duration: 60, priority: 'medium' as const, order: 2 }
        );
      } else if (day === 'Perşembe') {
        // Medium + Hard
        subjects.push(
          { ...mediumTopics[0], duration: 75, priority: 'high' as const, order: 1 },
          { ...hardTopics[0], duration: 60, priority: 'medium' as const, order: 2 }
        );
      } else if (day === 'Cuma') {
        // Hard konular
        subjects.push(
          { ...hardTopics[1], duration: 90, priority: 'high' as const, order: 1 },
          { ...hardTopics[2], duration: 60, priority: 'medium' as const, order: 2 }
        );
      } else if (day === 'Cumartesi') {
        // Deneme sınavı
        subjects.push({
          subject: 'Deneme Sınavı',
          topic: `${request.examType} Denemesi`,
          duration: 120,
          priority: 'high' as const,
          difficulty: 'medium' as const,
          order: 1
        });
      } else if (day === 'Pazar') {
        // Tekrar
        subjects.push(
          {
            subject: 'Tekrar',
            topic: 'Haftalık Tekrar',
            duration: 90,
            priority: 'high' as const,
            difficulty: 'easy' as const,
            order: 1
          },
          {
            subject: 'Eksik Konular',
            topic: 'Tamamlama',
            duration: 60,
            priority: 'medium' as const,
            difficulty: 'medium' as const,
            order: 2
          }
        );
      }

      dailyPlans.push({
        day,
        subjects,
      });
    });
    
    return dailyPlans;
  }

  // AI ile soru analizi
  async analyzeQuestion(questionText: string, subject: string): Promise<ApiResponse<any>> {
    try {
      if (!this.apiKey) {
    return {
          success: true,
          data: { analysis: 'Mock analiz - API key gerekli' },
          message: 'Mock analiz tamamlandı',
        };
      }

      const prompt = `
Aşağıdaki ${subject} sorusunu analiz et:

${questionText}

Lütfen şu bilgileri ver:
1. Soru türü
2. Zorluk seviyesi
3. Gerekli konular
4. Çözüm adımları
5. Benzer soru önerileri
`;

      const response = await this.callOpenAI(prompt);
      
      return {
        success: true,
        data: response,
        message: 'Soru analizi tamamlandı',
      };
    } catch (error) {
      console.error('Question analysis error:', error);
    return {
        success: false,
        error: error instanceof Error ? error.message : 'Soru analizi yapılamadı',
      };
    }
  }

  // AI ile motivasyon mesajı
  async generateMotivationMessage(progress: number, achievements: string[]): Promise<ApiResponse<string>> {
    try {
      // API anahtarı kontrolü
      if (!this.apiKey || this.apiKey === 'your_openai_api_key_here') {
        console.warn('OpenAI API key not configured, using mock response');
    return {
          success: true,
          data: 'Harika gidiyorsun! Devam et! 💪',
          message: 'Mock motivasyon mesajı',
        };
      }

      // Gerçek AI API çağrısı
      const prompt = `
Öğrenci ilerlemesi: %${progress}
Başarılar: ${achievements.join(', ')}

Motivasyon verici, kısa ve samimi bir mesaj yaz.
`;

      const response = await this.callOpenAI(prompt, false);
      
      return {
        success: true,
        data: response,
        message: 'Motivasyon mesajı oluşturuldu',
      };
    } catch (error) {
      console.error('Motivation message error:', error);
      console.warn('Falling back to mock response due to AI error');
      
      return {
        success: true, // Mock response başarılı olarak döndür
        data: 'Harika gidiyorsun! Devam et! 💪',
        message: 'AI servisi kullanılamadı, örnek mesaj oluşturuldu',
      };
    }
  }
}

export const aiService = new AIService();
export default aiService;