import { ClientIntelligence } from '../types';

export const defaultClientIntelligence: ClientIntelligence = {
  weeklySummary: {
    text: "The client had a highly challenging check-in period due to severe occupational stress (rated 8-9/10) stemming from critical work deadlines. Significant sleep deprivation was noted (averaging 5 hours for three nights), leading to general fatigue and persistent afternoon headaches. Workout consistency declined, with only 2 out of 4 target sessions completed, and desk confinement resulted in a low step count average (4,500 daily). Nutrition remained moderate—home-cooked meals were sustained for most days, but stress overwhelm prompted ordering greasy pizza twice. Hydration was poor at 1.5 liters daily.",
    achievements: [
      "Successfully prioritized home-cooked meals for 5 weekdays",
      "Completed 2 strength workouts despite working late shifts"
    ],
    setbacks: [
      "Averaged only 4,500 steps due to sedentary desk confinement",
      "Ordered late-night pizza twice under intense work deadlines",
      "Hydration fell consistently below the 2.5L target (1.5L daily)"
    ],
    trend: "Steady with high stress/recovery warnings"
  },
  nutrition: {
    status: "Moderate",
    confidence: 85,
    evidence: "Mostly home food but ordered pizza twice.",
    details: "Meals were largely composed of clean, prepared home options during normal weekdays. However, stress from deadlines led to late-night ordering of processed pizza on two separate evenings.",
    classification: "Client Reported"
  },
  exercise: {
    status: "Poor",
    confidence: 90,
    evidence: "I skipped two workouts because of work.",
    details: "The client completed only 2 workouts instead of the targeted 4 workouts. Daily steps were extremely sedentary, averaging 4,500 per day due to prolonged desk sessions.",
    classification: "Client Reported",
    frequency: "2 workouts completed",
    avgSteps: 4500,
    consistency: "Poor"
  },
  sleep: {
    status: "Poor",
    confidence: 95,
    evidence: "Only around five hours for three nights.",
    details: "Severe sleep deprivation observed. Client slept only around 5 hours for three nights due to active deadline stress, and approximately 6 hours on remaining nights.",
    classification: "Client Reported",
    duration: 5.4,
    quality: "Restless / Exhausted",
    issues: "Work stress-induced insomnia"
  },
  water: {
    status: "Poor",
    confidence: 92,
    evidence: "Around 1.5 liters daily.",
    details: "Daily water intake hovered around 1.5L, falling short of the clinical 2.5L daily requirement, contributing directly to midday headaches and slower metabolic recovery.",
    classification: "Client Reported",
    averageIntake: "1.5 Liters",
    goalCompletion: "60% of goal achieved"
  },
  symptomsStress: {
    status: "Severe",
    confidence: 88,
    evidence: "High because of deadlines. I'd say an 8 or 9 out of 10.",
    details: "Stress is critically high due to professional milestones. Irritability, severe mental drainage, and midday tension headaches are reported as active symptoms.",
    classification: "Client Reported",
    symptoms: "Afternoon tension headaches, severe fatigue",
    stressLevel: 9,
    mood: "Irritable & mentally drained",
    mentalWellbeing: "Drained"
  },
  engagement: {
    level: "Medium",
    confidence: 75,
    reasoning: "The client is highly responsive and motivated to stay communicative, but is struggling significantly with executing program guidelines due to profound fatigue and time-poverty.",
    frequency: "Highly responsive check-ins",
    motivation: "Medium",
    consistency: "Fluctuating",
    tone: "Irritable but receptive to recovery strategies"
  },
  barriers: [
    { id: "bar_1", text: "Excessive workload and late office hours", category: "Work" },
    { id: "bar_2", text: "Severe fatigue from low sleep duration (avg 5.4 hrs)", category: "Sleep" },
    { id: "bar_3", text: "Accumulated dehydration from sub-optimal fluid intake", category: "Hydration" }
  ],
  pendingActions: [
    { id: "act_1", text: "Increase protein intake with home-cooked weekday meals", completed: false },
    { id: "act_2", text: "Complete at least 3 active recovery workouts", completed: false },
    { id: "act_3", text: "Track water daily using smart hydration reminders", completed: false },
    { id: "act_4", text: "Implement visual digital shut-off rules by 11:00 PM", completed: false }
  ],
  risks: [
    { id: "risk_1", title: "Severe Stress & Mood Irritability", severity: "High", evidence: "Stress is high because of deadlines. Irritable and drained.", category: "Stress" },
    { id: "risk_2", title: "Extreme Sleep Deprivation", severity: "Critical", evidence: "I only slept 5 hours for three nights.", category: "Sleep" },
    { id: "risk_3", title: "Chronic Midday Headaches", severity: "Medium", evidence: "I've had mild headaches in the afternoon.", category: "Symptoms" }
  ],
  recommendations: [
    { id: "rec_1", recommendation: "Schedule a brief motivational recovery check-in call", reasoning: "To address high stress (9/10) and design immediate stress management strategies." },
    { id: "rec_2", recommendation: "Reduce training volume and intensity temporarily", reasoning: "To lower joint load and prevent injury while client sleep is limited to 5 hours." },
    { id: "rec_3", recommendation: "Instate active hydration check-ins with push notifications", reasoning: "Consistent dehydration is the probable driver of afternoon headaches." }
  ],
  chartData: {
    nutritionTrend: [
      { day: "Mon", adherence: 90 },
      { day: "Tue", adherence: 85 },
      { day: "Wed", adherence: 50 },
      { day: "Thu", adherence: 90 },
      { day: "Fri", adherence: 80 },
      { day: "Sat", adherence: 40 },
      { day: "Sun", adherence: 85 }
    ],
    exerciseTrend: [
      { day: "Mon", steps: 4200, workouts: 0 },
      { day: "Tue", steps: 5100, workouts: 1 },
      { day: "Wed", steps: 3900, workouts: 0 },
      { day: "Thu", steps: 4600, workouts: 0 },
      { day: "Fri", steps: 4100, workouts: 1 },
      { day: "Sat", steps: 3500, workouts: 0 },
      { day: "Sun", steps: 6100, workouts: 0 }
    ],
    sleepTrend: [
      { day: "Mon", hours: 5, quality: 3 },
      { day: "Tue", hours: 5, quality: 2 },
      { day: "Wed", hours: 5, quality: 3 },
      { day: "Thu", hours: 6, quality: 5 },
      { day: "Fri", hours: 6.5, quality: 6 },
      { day: "Sat", hours: 7.2, quality: 7 },
      { day: "Sun", hours: 6, quality: 4 }
    ],
    waterTrend: [
      { day: "Mon", liters: 1.2 },
      { day: "Tue", liters: 1.5 },
      { day: "Wed", liters: 1.8 },
      { day: "Thu", liters: 1.4 },
      { day: "Fri", liters: 1.5 },
      { day: "Sat", liters: 1.2 },
      { day: "Sun", liters: 1.7 }
    ],
    stressTrend: [
      { day: "Mon", stressLevel: 8 },
      { day: "Tue", stressLevel: 9 },
      { day: "Wed", stressLevel: 9 },
      { day: "Thu", stressLevel: 8 },
      { day: "Fri", stressLevel: 8 },
      { day: "Sat", stressLevel: 7 },
      { day: "Sun", stressLevel: 8 }
    ],
    engagementTrend: [
      { day: "Mon", score: 80 },
      { day: "Tue", score: 75 },
      { day: "Wed", score: 70 },
      { day: "Thu", score: 72 },
      { day: "Fri", score: 70 },
      { day: "Sat", score: 65 },
      { day: "Sun", score: 75 }
    ]
  },
  stats: {
    charCount: 1395,
    msgCount: 16,
    insightsCount: 6,
    risksCount: 3,
    recsCount: 3,
    avgConfidence: 87
  }
};
