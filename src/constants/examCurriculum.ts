// 2025 TYT, AYT, LGS, YDS Müfredat Konuları

export interface SubjectTopic {
  id: string;
  name: string;
  description?: string;
  difficulty: 'easy' | 'medium' | 'hard';
  examTypes: ('TYT' | 'AYT' | 'LGS' | 'YDS')[];
}

export interface Subject {
  id: string;
  name: string;
  color: string;
  icon: string;
  examTypes: ('TYT' | 'AYT' | 'LGS' | 'YDS')[];
  topics: SubjectTopic[];
}

export const examSubjects: Subject[] = [
  {
    id: 'matematik',
    name: 'Matematik',
    color: '#3B82F6',
    icon: '📐',
    examTypes: ['TYT', 'AYT', 'LGS'],
    topics: [
      // TYT Matematik
      { id: 'temel-kavramlar', name: 'Temel Kavramlar', difficulty: 'easy', examTypes: ['TYT', 'LGS'] },
      { id: 'sayi-sistemleri', name: 'Sayı Sistemleri', difficulty: 'easy', examTypes: ['TYT', 'LGS'] },
      { id: 'rasyonel-sayilar', name: 'Rasyonel Sayılar', difficulty: 'easy', examTypes: ['TYT', 'LGS'] },
      { id: 'uslu-sayilar', name: 'Üslü Sayılar', difficulty: 'medium', examTypes: ['TYT', 'LGS'] },
      { id: 'koklu-sayilar', name: 'Köklü Sayılar', difficulty: 'medium', examTypes: ['TYT', 'LGS'] },
      { id: 'mutlak-deger', name: 'Mutlak Değer', difficulty: 'medium', examTypes: ['TYT'] },
      { id: 'esitsizlikler', name: 'Eşitsizlikler', difficulty: 'medium', examTypes: ['TYT'] },
      { id: 'fonksiyonlar', name: 'Fonksiyonlar', difficulty: 'hard', examTypes: ['TYT', 'AYT'] },
      { id: 'polinomlar', name: 'Polinomlar', difficulty: 'hard', examTypes: ['TYT', 'AYT'] },
      { id: 'ikinci-derece-denklemler', name: 'İkinci Derece Denklemler', difficulty: 'hard', examTypes: ['TYT', 'AYT'] },
      { id: 'logaritma', name: 'Logaritma', difficulty: 'hard', examTypes: ['AYT'] },
      { id: 'trigonometri', name: 'Trigonometri', difficulty: 'hard', examTypes: ['AYT'] },
      { id: 'turev', name: 'Türev', difficulty: 'hard', examTypes: ['AYT'] },
      { id: 'integral', name: 'İntegral', difficulty: 'hard', examTypes: ['AYT'] },
      { id: 'geometri', name: 'Geometri', difficulty: 'medium', examTypes: ['TYT', 'AYT', 'LGS'] },
      { id: 'analitik-geometri', name: 'Analitik Geometri', difficulty: 'hard', examTypes: ['AYT'] },
      { id: 'olasilik', name: 'Olasılık', difficulty: 'medium', examTypes: ['TYT', 'AYT'] },
      { id: 'istatistik', name: 'İstatistik', difficulty: 'medium', examTypes: ['TYT', 'AYT'] },
    ]
  },
  {
    id: 'turkce',
    name: 'Türkçe',
    color: '#10B981',
    icon: '📚',
    examTypes: ['TYT', 'AYT', 'LGS'],
    topics: [
      { id: 'dil-bilgisi', name: 'Dil Bilgisi', difficulty: 'easy', examTypes: ['TYT', 'LGS'] },
      { id: 'anlam-bilgisi', name: 'Anlam Bilgisi', difficulty: 'medium', examTypes: ['TYT', 'LGS'] },
      { id: 'paragraf', name: 'Paragraf', difficulty: 'medium', examTypes: ['TYT', 'LGS'] },
      { id: 'cümle-bilgisi', name: 'Cümle Bilgisi', difficulty: 'medium', examTypes: ['TYT', 'LGS'] },
      { id: 'yazim-kurallari', name: 'Yazım Kuralları', difficulty: 'easy', examTypes: ['TYT', 'LGS'] },
      { id: 'noktalama-isaretleri', name: 'Noktalama İşaretleri', difficulty: 'easy', examTypes: ['TYT', 'LGS'] },
      { id: 'edebiyat-tarihi', name: 'Edebiyat Tarihi', difficulty: 'hard', examTypes: ['AYT'] },
      { id: 'edebi-turler', name: 'Edebi Türler', difficulty: 'hard', examTypes: ['AYT'] },
      { id: 'edebi-sanatlar', name: 'Edebi Sanatlar', difficulty: 'hard', examTypes: ['AYT'] },
      { id: 'edebi-akimlar', name: 'Edebi Akımlar', difficulty: 'hard', examTypes: ['AYT'] },
    ]
  },
  {
    id: 'fizik',
    name: 'Fizik',
    color: '#8B5CF6',
    icon: '⚡',
    examTypes: ['TYT', 'AYT'],
    topics: [
      { id: 'mekanik', name: 'Mekanik', difficulty: 'medium', examTypes: ['TYT', 'AYT'] },
      { id: 'elektrik', name: 'Elektrik', difficulty: 'hard', examTypes: ['TYT', 'AYT'] },
      { id: 'manyetizma', name: 'Manyetizma', difficulty: 'hard', examTypes: ['AYT'] },
      { id: 'dalgalar', name: 'Dalgalar', difficulty: 'hard', examTypes: ['AYT'] },
      { id: 'optik', name: 'Optik', difficulty: 'hard', examTypes: ['AYT'] },
      { id: 'modern-fizik', name: 'Modern Fizik', difficulty: 'hard', examTypes: ['AYT'] },
      { id: 'termodinamik', name: 'Termodinamik', difficulty: 'hard', examTypes: ['AYT'] },
      { id: 'atom-fizigi', name: 'Atom Fiziği', difficulty: 'hard', examTypes: ['AYT'] },
    ]
  },
  {
    id: 'kimya',
    name: 'Kimya',
    color: '#F59E0B',
    icon: '🧪',
    examTypes: ['TYT', 'AYT'],
    topics: [
      { id: 'atom-yapisi', name: 'Atom Yapısı', difficulty: 'medium', examTypes: ['TYT', 'AYT'] },
      { id: 'periyodik-tablo', name: 'Periyodik Tablo', difficulty: 'medium', examTypes: ['TYT', 'AYT'] },
      { id: 'kimyasal-baglar', name: 'Kimyasal Bağlar', difficulty: 'hard', examTypes: ['TYT', 'AYT'] },
      { id: 'kimyasal-reaksiyonlar', name: 'Kimyasal Reaksiyonlar', difficulty: 'hard', examTypes: ['TYT', 'AYT'] },
      { id: 'asit-baz', name: 'Asit-Baz', difficulty: 'hard', examTypes: ['AYT'] },
      { id: 'elektrokimya', name: 'Elektrokimya', difficulty: 'hard', examTypes: ['AYT'] },
      { id: 'organik-kimya', name: 'Organik Kimya', difficulty: 'hard', examTypes: ['AYT'] },
      { id: 'biyokimya', name: 'Biyokimya', difficulty: 'hard', examTypes: ['AYT'] },
    ]
  },
  {
    id: 'biyoloji',
    name: 'Biyoloji',
    color: '#EF4444',
    icon: '🧬',
    examTypes: ['TYT', 'AYT'],
    topics: [
      { id: 'hucre-yapisi', name: 'Hücre Yapısı', difficulty: 'medium', examTypes: ['TYT', 'AYT'] },
      { id: 'genetik', name: 'Genetik', difficulty: 'hard', examTypes: ['TYT', 'AYT'] },
      { id: 'evrim', name: 'Evrim', difficulty: 'hard', examTypes: ['AYT'] },
      { id: 'ekosistem', name: 'Ekosistem', difficulty: 'medium', examTypes: ['TYT', 'AYT'] },
      { id: 'insan-biyolojisi', name: 'İnsan Biyolojisi', difficulty: 'medium', examTypes: ['TYT', 'AYT'] },
      { id: 'bitki-biyolojisi', name: 'Bitki Biyolojisi', difficulty: 'medium', examTypes: ['TYT', 'AYT'] },
      { id: 'mikrobiyoloji', name: 'Mikrobiyoloji', difficulty: 'hard', examTypes: ['AYT'] },
      { id: 'biyoteknoloji', name: 'Biyoteknoloji', difficulty: 'hard', examTypes: ['AYT'] },
    ]
  },
  {
    id: 'tarih',
    name: 'Tarih',
    color: '#06B6D4',
    icon: '🏛️',
    examTypes: ['TYT', 'AYT', 'LGS'],
    topics: [
      { id: 'osmanli-tarihi', name: 'Osmanlı Tarihi', difficulty: 'medium', examTypes: ['TYT', 'AYT'] },
      { id: 'turk-tarihi', name: 'Türk Tarihi', difficulty: 'medium', examTypes: ['TYT', 'AYT'] },
      { id: 'dunya-tarihi', name: 'Dünya Tarihi', difficulty: 'hard', examTypes: ['AYT'] },
      { id: 'inkilap-tarihi', name: 'İnkılap Tarihi', difficulty: 'medium', examTypes: ['TYT', 'AYT'] },
      { id: 'cagdas-tarih', name: 'Çağdaş Tarih', difficulty: 'hard', examTypes: ['AYT'] },
      { id: 'tarih-metodolojisi', name: 'Tarih Metodolojisi', difficulty: 'hard', examTypes: ['AYT'] },
    ]
  },
  {
    id: 'cografya',
    name: 'Coğrafya',
    color: '#84CC16',
    icon: '🌍',
    examTypes: ['TYT', 'AYT', 'LGS'],
    topics: [
      { id: 'fiziki-cografya', name: 'Fiziki Coğrafya', difficulty: 'medium', examTypes: ['TYT', 'AYT', 'LGS'] },
      { id: 'beseri-cografya', name: 'Beşeri Coğrafya', difficulty: 'medium', examTypes: ['TYT', 'AYT'] },
      { id: 'turkiye-cografyasi', name: 'Türkiye Coğrafyası', difficulty: 'medium', examTypes: ['TYT', 'AYT', 'LGS'] },
      { id: 'dunya-cografyasi', name: 'Dünya Coğrafyası', difficulty: 'hard', examTypes: ['AYT'] },
      { id: 'ekonomik-cografya', name: 'Ekonomik Coğrafya', difficulty: 'hard', examTypes: ['AYT'] },
      { id: 'cevre-cografyasi', name: 'Çevre Coğrafyası', difficulty: 'medium', examTypes: ['TYT', 'AYT'] },
    ]
  },
  {
    id: 'felsefe',
    name: 'Felsefe',
    color: '#F97316',
    icon: '🤔',
    examTypes: ['TYT', 'AYT'],
    topics: [
      { id: 'felsefe-tarihi', name: 'Felsefe Tarihi', difficulty: 'hard', examTypes: ['TYT', 'AYT'] },
      { id: 'mantik', name: 'Mantık', difficulty: 'hard', examTypes: ['AYT'] },
      { id: 'etik', name: 'Etik', difficulty: 'hard', examTypes: ['AYT'] },
      { id: 'estetik', name: 'Estetik', difficulty: 'hard', examTypes: ['AYT'] },
      { id: 'siyaset-felsefesi', name: 'Siyaset Felsefesi', difficulty: 'hard', examTypes: ['AYT'] },
      { id: 'bilim-felsefesi', name: 'Bilim Felsefesi', difficulty: 'hard', examTypes: ['AYT'] },
    ]
  },
  {
    id: 'ingilizce',
    name: 'İngilizce',
    color: '#8B5CF6',
    icon: '🇬🇧',
    examTypes: ['YDS'],
    topics: [
      { id: 'gramer', name: 'Gramer', difficulty: 'medium', examTypes: ['YDS'] },
      { id: 'kelime-bilgisi', name: 'Kelime Bilgisi', difficulty: 'medium', examTypes: ['YDS'] },
      { id: 'okuma-anlama', name: 'Okuma-Anlama', difficulty: 'hard', examTypes: ['YDS'] },
      { id: 'dinleme', name: 'Dinleme', difficulty: 'hard', examTypes: ['YDS'] },
      { id: 'yazma', name: 'Yazma', difficulty: 'hard', examTypes: ['YDS'] },
      { id: 'konusma', name: 'Konuşma', difficulty: 'hard', examTypes: ['YDS'] },
      { id: 'ceviri', name: 'Çeviri', difficulty: 'hard', examTypes: ['YDS'] },
    ]
  }
];

// Sınav türüne göre dersleri filtrele
export const getSubjectsByExamType = (examType: 'TYT' | 'AYT' | 'LGS' | 'YDS'): Subject[] => {
  return examSubjects.filter(subject => subject.examTypes.includes(examType));
};

// Ders türüne göre konuları filtrele
export const getTopicsBySubjectAndExam = (subjectId: string, examType: 'TYT' | 'AYT' | 'LGS' | 'YDS'): SubjectTopic[] => {
  const subject = examSubjects.find(s => s.id === subjectId);
  if (!subject) return [];
  
  return subject.topics.filter(topic => topic.examTypes.includes(examType));
};
