import type { OnboardingEntity } from '../entities/Onboarding';
import type { WeeklyStudyPlanEntity } from '../entities/StudyPlan';

export interface StudyPlanService {
  generateWeeklyPlan(input: {
    studentId: string;
    examType: string;
    onboardingData: OnboardingEntity;
  }): Promise<WeeklyStudyPlanEntity>;
}




