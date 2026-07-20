export type ClassificationType = 'Confirmed Fact' | 'Client Reported' | 'AI Inference' | 'Missing Information';

export interface WeeklySummary {
  text: string;
  achievements: string[];
  setbacks: string[];
  trend: string;
}

export interface CategoryDetail {
  status: string;
  confidence: number;
  evidence: string;
  details: string;
  classification: ClassificationType;
}

export interface ExerciseSteps extends CategoryDetail {
  frequency: string;
  avgSteps: number;
  consistency: string;
}

export interface SleepDetail extends CategoryDetail {
  duration: number;
  quality: string;
  issues: string;
}

export interface WaterIntake extends CategoryDetail {
  averageIntake: string;
  goalCompletion: string;
}

export interface SymptomsStress extends CategoryDetail {
  symptoms: string;
  stressLevel: number;
  mood: string;
  mentalWellbeing: string;
}

export interface EngagementLevel {
  level: 'High' | 'Medium' | 'Low';
  confidence: number;
  reasoning: string;
  frequency: string;
  motivation: string;
  consistency: string;
  tone: string;
}

export interface KeyBarrier {
  id: string;
  text: string;
  category: string;
}

export interface PendingAction {
  id: string;
  text: string;
  completed: boolean;
}

export interface RiskFlag {
  id: string;
  title: string;
  severity: 'Low' | 'Medium' | 'High' | 'Critical';
  evidence: string;
  category: string;
}

export interface CoachRecommendation {
  id: string;
  recommendation: string;
  reasoning: string;
}

// Chart trends (typically 7-day data points)
export interface NutritionTrendPoint {
  day: string;
  adherence: number; // 1-100% or scale 1-4
}

export interface ExerciseTrendPoint {
  day: string;
  steps: number;
  workouts: number; // 0 or 1
}

export interface SleepTrendPoint {
  day: string;
  hours: number;
  quality: number; // 1-10 scale
}

export interface WaterTrendPoint {
  day: string;
  liters: number;
}

export interface StressTrendPoint {
  day: string;
  stressLevel: number; // 1-10
}

export interface EngagementTrendPoint {
  day: string;
  score: number; // 1-100
}

export interface ChartData {
  nutritionTrend: NutritionTrendPoint[];
  exerciseTrend: ExerciseTrendPoint[];
  sleepTrend: SleepTrendPoint[];
  waterTrend: WaterTrendPoint[];
  stressTrend: StressTrendPoint[];
  engagementTrend: EngagementTrendPoint[];
}

export interface DashboardStats {
  charCount: number;
  msgCount: number;
  insightsCount: number;
  risksCount: number;
  recsCount: number;
  avgConfidence: number;
}

export interface ClientIntelligence {
  weeklySummary: WeeklySummary;
  nutrition: CategoryDetail;
  exercise: ExerciseSteps;
  sleep: SleepDetail;
  water: WaterIntake;
  symptomsStress: SymptomsStress;
  engagement: EngagementLevel;
  barriers: KeyBarrier[];
  pendingActions: PendingAction[];
  risks: RiskFlag[];
  recommendations: CoachRecommendation[];
  chartData: ChartData;
  stats: DashboardStats;
}

// Support user moderation of reviews
export interface ReviewItem {
  id: string; // e.g. "nutrition", "exercise", "barrier_1", "risk_2", etc.
  category: 'summary' | 'nutrition' | 'exercise' | 'sleep' | 'water' | 'stress' | 'engagement' | 'barrier' | 'action' | 'risk' | 'recommendation';
  title: string;
  originalText: string;
  editedText: string;
  confidence: number;
  classification?: ClassificationType;
  status: 'pending' | 'approved' | 'rejected';
}
