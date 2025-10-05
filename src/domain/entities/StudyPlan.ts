// Domain Entity: Study Plan
export interface StudySubjectEntity {
  subject: string;
  topic: string;
  duration: number; // minutes
  priority: 'high' | 'medium' | 'low';
  difficulty: 'easy' | 'medium' | 'hard';
  completed: boolean;
}

export interface DailyPlanEntity {
  id: string;
  day: string;
  date: string;
  subjects: StudySubjectEntity[];
  totalDuration: number;
  completedDuration: number;
  focus: string;
}

export interface WeeklyStudyPlanEntity {
  id: string;
  weekStart: string;
  weekEnd: string;
  studentId: string;
  examType: string;
  focusAreas: string[];
  weakSubjects: string[];
  strongSubjects: string[];
  dailyPlans: DailyPlanEntity[];
  totalHours: number;
  completedHours: number;
  progress: number;
  aiGenerated: boolean;
  createdAt: Date;
  updatedAt: Date;
}




