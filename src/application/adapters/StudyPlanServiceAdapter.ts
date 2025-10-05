import { studyPlanService as legacyStudyPlanService } from '@/services/studyPlanService';
import type { OnboardingEntity } from '@domain/entities/Onboarding';
import type { WeeklyStudyPlanEntity } from '@domain/entities/StudyPlan';
import type { StudyPlanService } from '@domain/services/StudyPlanService';

// Adapter: Legacy service -> Domain port StudyPlanService
export const studyPlanServiceAdapter: StudyPlanService = {
  async generateWeeklyPlan(input: {
    studentId: string;
    examType: string;
    onboardingData: OnboardingEntity;
  }): Promise<WeeklyStudyPlanEntity> {
    const response = await legacyStudyPlanService.generateWeeklyPlan({
      studentId: input.studentId,
      examType: input.examType,
      onboardingData: input.onboardingData as any, // legacy shape uyumu
      performanceData: [],
      currentWeek: new Date().toISOString().split('T')[0],
    } as any);

    if (!response.success || !response.data) {
      throw new Error(response.error || 'Çalışma planı oluşturulamadı');
    }

    return response.data as unknown as WeeklyStudyPlanEntity;
  },
};




