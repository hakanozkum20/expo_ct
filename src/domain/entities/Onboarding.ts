// Domain Entity: Onboarding
export type ExamType = 'TYT' | 'AYT' | 'LGS' | 'YDS';

export interface PersonalityAnswers {
  socialLevel: 'introvert' | 'extrovert' | 'ambivert';
  communicationStyle: 'humorous' | 'direct' | 'supportive' | 'motivational';
  focusLevel: 'high' | 'medium' | 'low';
  stressManagement: 'good' | 'average' | 'needs_help';
  learningStyle: 'visual' | 'auditory' | 'kinesthetic' | 'mixed';
}

export interface OnboardingEntity {
  id: string;
  userId: string;
  examType: ExamType;
  strongSubjects: string[];
  weakSubjects: string[];
  strongSubjectTopics: { [subjectId: string]: string[] };
  weakSubjectTopics: { [subjectId: string]: string[] };
  personalityAnswers: PersonalityAnswers;
  isCompleted: boolean;
  createdAt: string;
  updatedAt: string;
}




