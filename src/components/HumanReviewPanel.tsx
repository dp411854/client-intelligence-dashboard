import React, { useState, useEffect } from 'react';
import { 
  CheckCircle, XCircle, Edit3, Save, Download, FileJson, 
  FileSpreadsheet, FileText, Plus, Trash2, ShieldCheck, RefreshCw 
} from 'lucide-react';
import { ClientIntelligence, CategoryDetail, ClassificationType, KeyBarrier, PendingAction, RiskFlag, CoachRecommendation } from '../types';

interface HumanReviewPanelProps {
  data: ClientIntelligence;
  onUpdateData: (newData: ClientIntelligence) => void;
  onReset: () => void;
}

type SectionKey = 'summary' | 'nutrition' | 'exercise' | 'sleep' | 'water' | 'stress' | 'engagement' | 'barriers' | 'actions' | 'risks' | 'recommendations';

export default function HumanReviewPanel({ data, onUpdateData, onReset }: HumanReviewPanelProps) {
  const [activeSection, setActiveSection] = useState<SectionKey>('summary');
  
  // Review statuses
  const [reviewStates, setReviewStates] = useState<Record<SectionKey, 'Approved' | 'Rejected' | 'Pending'>>({
    summary: 'Pending',
    nutrition: 'Pending',
    exercise: 'Pending',
    sleep: 'Pending',
    water: 'Pending',
    stress: 'Pending',
    engagement: 'Pending',
    barriers: 'Pending',
    actions: 'Pending',
    risks: 'Pending',
    recommendations: 'Pending',
  });

  // Local state for edits
  const [weeklyText, setWeeklyText] = useState(data.weeklySummary.text);
  const [weeklyTrend, setWeeklyTrend] = useState(data.weeklySummary.trend);
  
  const [nutritionStatus, setNutritionStatus] = useState(data.nutrition.status);
  const [nutritionConf, setNutritionConf] = useState(data.nutrition.confidence);
  const [nutritionClass, setNutritionClass] = useState<ClassificationType>(data.nutrition.classification);
  const [nutritionDetails, setNutritionDetails] = useState(data.nutrition.details);
  const [nutritionQuote, setNutritionQuote] = useState(data.nutrition.evidence);

  const [exerciseStatus, setExerciseStatus] = useState(data.exercise.status);
  const [exerciseConf, setExerciseConf] = useState(data.exercise.confidence);
  const [exerciseClass, setExerciseClass] = useState<ClassificationType>(data.exercise.classification);
  const [exerciseFreq, setExerciseFreq] = useState(data.exercise.frequency);
  const [exerciseSteps, setExerciseSteps] = useState(data.exercise.avgSteps);
  const [exerciseDetails, setExerciseDetails] = useState(data.exercise.details);
  const [exerciseQuote, setExerciseQuote] = useState(data.exercise.evidence);

  const [sleepStatus, setSleepStatus] = useState(data.sleep.status);
  const [sleepConf, setSleepConf] = useState(data.sleep.confidence);
  const [sleepClass, setSleepClass] = useState<ClassificationType>(data.sleep.classification);
  const [sleepDuration, setSleepDuration] = useState(data.sleep.duration);
  const [sleepQuality, setSleepQuality] = useState(data.sleep.quality);
  const [sleepDetails, setSleepDetails] = useState(data.sleep.details);
  const [sleepQuote, setSleepQuote] = useState(data.sleep.evidence);

  const [waterStatus, setWaterStatus] = useState(data.water.status);
  const [waterConf, setWaterConf] = useState(data.water.confidence);
  const [waterClass, setWaterClass] = useState<ClassificationType>(data.water.classification);
  const [waterIntake, setWaterIntake] = useState(data.water.averageIntake);
  const [waterDetails, setWaterDetails] = useState(data.water.details);
  const [waterQuote, setWaterQuote] = useState(data.water.evidence);

  const [stressStatus, setStressStatus] = useState(data.symptomsStress.status);
  const [stressConf, setStressConf] = useState(data.symptomsStress.confidence);
  const [stressClass, setStressClass] = useState<ClassificationType>(data.symptomsStress.classification);
  const [stressLevel, setStressLevel] = useState(data.symptomsStress.stressLevel);
  const [stressSymptoms, setStressSymptoms] = useState(data.symptomsStress.symptoms);
  const [stressMood, setStressMood] = useState(data.symptomsStress.mood);
  const [stressDetails, setStressDetails] = useState(data.symptomsStress.details);
  const [stressQuote, setStressQuote] = useState(data.symptomsStress.evidence);

  const [engagementLevel, setEngagementLevel] = useState(data.engagement.level);
  const [engagementConf, setEngagementConf] = useState(data.engagement.confidence);
  const [engagementReason, setEngagementReason] = useState(data.engagement.reasoning);

  // Lists state
  const [barriersList, setBarriersList] = useState<KeyBarrier[]>(data.barriers);
  const [actionsList, setActionsList] = useState<PendingAction[]>(data.pendingActions);
  const [risksList, setRisksList] = useState<RiskFlag[]>(data.risks);
  const [recsList, setRecsList] = useState<CoachRecommendation[]>(data.recommendations);

  // New list item helpers
  const [newBarrier, setNewBarrier] = useState('');
  const [newAction, setNewAction] = useState('');
  const [newRisk, setNewRisk] = useState({ title: '', severity: 'Medium' as any, category: 'General' });
  const [newRec, setNewRec] = useState({ recommendation: '', reasoning: '' });

  // Sync state if incoming data changes (e.g., when a new analysis is run)
  useEffect(() => {
    setWeeklyText(data.weeklySummary.text);
    setWeeklyTrend(data.weeklySummary.trend);
    
    setNutritionStatus(data.nutrition.status);
    setNutritionConf(data.nutrition.confidence);
    setNutritionClass(data.nutrition.classification);
    setNutritionDetails(data.nutrition.details);
    setNutritionQuote(data.nutrition.evidence);

    setExerciseStatus(data.exercise.status);
    setExerciseConf(data.exercise.confidence);
    setExerciseClass(data.exercise.classification);
    setExerciseFreq(data.exercise.frequency);
    setExerciseSteps(data.exercise.avgSteps);
    setExerciseDetails(data.exercise.details);
    setExerciseQuote(data.exercise.evidence);

    setSleepStatus(data.sleep.status);
    setSleepConf(data.sleep.confidence);
    setSleepClass(data.sleep.classification);
    setSleepDuration(data.sleep.duration);
    setSleepQuality(data.sleep.quality);
    setSleepDetails(data.sleep.details);
    setSleepQuote(data.sleep.evidence);

    setWaterStatus(data.water.status);
    setWaterConf(data.water.confidence);
    setWaterClass(data.water.classification);
    setWaterIntake(data.water.averageIntake);
    setWaterDetails(data.water.details);
    setWaterQuote(data.water.evidence);

    setStressStatus(data.symptomsStress.status);
    setStressConf(data.symptomsStress.confidence);
    setStressClass(data.symptomsStress.classification);
    setStressLevel(data.symptomsStress.stressLevel);
    setStressSymptoms(data.symptomsStress.symptoms);
    setStressMood(data.symptomsStress.mood);
    setStressDetails(data.symptomsStress.details);
    setStressQuote(data.symptomsStress.evidence);

    setEngagementLevel(data.engagement.level);
    setEngagementConf(data.engagement.confidence);
    setEngagementReason(data.engagement.reasoning);

    setBarriersList(data.barriers);
    setActionsList(data.pendingActions);
    setRisksList(data.risks);
    setRecsList(data.recommendations);

    // Reset review statuses
    setReviewStates({
      summary: 'Pending',
      nutrition: 'Pending',
      exercise: 'Pending',
      sleep: 'Pending',
      water: 'Pending',
      stress: 'Pending',
      engagement: 'Pending',
      barriers: 'Pending',
      actions: 'Pending',
      risks: 'Pending',
      recommendations: 'Pending',
    });
  }, [data]);

  const handleStateToggle = (section: SectionKey, status: 'Approved' | 'Rejected') => {
    setReviewStates(prev => ({
      ...prev,
      [section]: prev[section] === status ? 'Pending' : status
    }));
  };

  const handleSaveChanges = () => {
    // Reconstruct Client Intelligence object from editable state
    const updated: ClientIntelligence = {
      ...data,
      weeklySummary: {
        ...data.weeklySummary,
        text: weeklyText,
        trend: weeklyTrend
      },
      nutrition: {
        status: nutritionStatus,
        confidence: Number(nutritionConf),
        classification: nutritionClass,
        details: nutritionDetails,
        evidence: nutritionQuote
      },
      exercise: {
        status: exerciseStatus,
        confidence: Number(exerciseConf),
        classification: exerciseClass,
        details: exerciseDetails,
        evidence: exerciseQuote,
        frequency: exerciseFreq,
        avgSteps: Number(exerciseSteps),
        consistency: data.exercise.consistency // preserve
      },
      sleep: {
        status: sleepStatus,
        confidence: Number(sleepConf),
        classification: sleepClass,
        details: sleepDetails,
        evidence: sleepQuote,
        duration: Number(sleepDuration),
        quality: sleepQuality,
        issues: data.sleep.issues // preserve
      },
      water: {
        status: waterStatus,
        confidence: Number(waterConf),
        classification: waterClass,
        details: waterDetails,
        evidence: waterQuote,
        averageIntake: waterIntake,
        goalCompletion: data.water.goalCompletion // preserve
      },
      symptomsStress: {
        status: stressStatus,
        confidence: Number(stressConf),
        classification: stressClass,
        details: stressDetails,
        evidence: stressQuote,
        symptoms: stressSymptoms,
        stressLevel: Number(stressLevel),
        mood: stressMood,
        mentalWellbeing: data.symptomsStress.mentalWellbeing // preserve
      },
      engagement: {
        level: engagementLevel as any,
        confidence: Number(engagementConf),
        reasoning: engagementReason,
        frequency: data.engagement.frequency,
        motivation: data.engagement.motivation,
        consistency: data.engagement.consistency,
        tone: data.engagement.tone
      },
      barriers: barriersList,
      pendingActions: actionsList,
      risks: risksList,
      recommendations: recsList
    };

    onUpdateData(updated);
    
    // Automatically flag as Approved if saved
    setReviewStates(prev => {
      const keys = Object.keys(prev) as SectionKey[];
      const next = { ...prev };
      keys.forEach(k => {
        if (next[k] === 'Pending') {
          next[k] = 'Approved';
        }
      });
      return next;
    });
  };

  // List Item Mutation Handlers
  const addBarrier = () => {
    if (!newBarrier.trim()) return;
    const item: KeyBarrier = {
      id: `custom_bar_${Date.now()}`,
      text: newBarrier,
      category: 'Human Added'
    };
    setBarriersList([...barriersList, item]);
    setNewBarrier('');
  };

  const removeBarrier = (id: string) => {
    setBarriersList(barriersList.filter(b => b.id !== id));
  };

  const addAction = () => {
    if (!newAction.trim()) return;
    const item: PendingAction = {
      id: `custom_act_${Date.now()}`,
      text: newAction,
      completed: false
    };
    setActionsList([...actionsList, item]);
    setNewAction('');
  };

  const removeAction = (id: string) => {
    setActionsList(actionsList.filter(a => a.id !== id));
  };

  const addRisk = () => {
    if (!newRisk.title.trim()) return;
    const item: RiskFlag = {
      id: `custom_risk_${Date.now()}`,
      title: newRisk.title,
      severity: newRisk.severity,
      category: newRisk.category,
      evidence: 'Coaching observation'
    };
    setRisksList([...risksList, item]);
    setNewRisk({ title: '', severity: 'Medium', category: 'General' });
  };

  const removeRisk = (id: string) => {
    setRisksList(risksList.filter(r => r.id !== id));
  };

  const addRecommendation = () => {
    if (!newRec.recommendation.trim()) return;
    const item: CoachRecommendation = {
      id: `custom_rec_${Date.now()}`,
      recommendation: newRec.recommendation,
      reasoning: newRec.reasoning || 'Identified during human clinical review'
    };
    setRecsList([...recsList, item]);
    setNewRec({ recommendation: '', reasoning: '' });
  };

  const removeRecommendation = (id: string) => {
    setRecsList(recsList.filter(r => r.id !== id));
  };

  // EXPORT UTILITIES
  const exportAsJSON = () => {
    const fileData = JSON.stringify({
      meta: {
        exportedAt: new Date().toISOString(),
        coachApproved: reviewStates,
      },
      data
    }, null, 2);
    const blob = new Blob([fileData], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `client_intelligence_report_${Date.now()}.json`;
    link.click();
  };

  const exportAsCSV = () => {
    let csvContent = "data:text/csv;charset=utf-8,";
    csvContent += "Health Category,Status,Confidence Score,Classification Label,Supporting Quote/Evidence,AI Details\n";
    
    csvContent += `Weekly Summary,${data.weeklySummary.trend},100%,Confirmed,N/A,"${data.weeklySummary.text.replace(/"/g, '""')}"\n`;
    csvContent += `Nutrition,${data.nutrition.status},${data.nutrition.confidence}%,${data.nutrition.classification},"${data.nutrition.evidence.replace(/"/g, '""')}","${data.nutrition.details.replace(/"/g, '""')}"\n`;
    csvContent += `Exercise,${data.exercise.status},${data.exercise.confidence}%,${data.exercise.classification},"${data.exercise.evidence.replace(/"/g, '""')}","${data.exercise.details.replace(/"/g, '""')}"\n`;
    csvContent += `Sleep,${data.sleep.status},${data.sleep.confidence}%,${data.sleep.classification},"${data.sleep.evidence.replace(/"/g, '""')}","${data.sleep.details.replace(/"/g, '""')}"\n`;
    csvContent += `Hydration,${data.water.status},${data.water.confidence}%,${data.water.classification},"${data.water.evidence.replace(/"/g, '""')}","${data.water.details.replace(/"/g, '""')}"\n`;
    csvContent += `Stress Symptoms,${data.symptomsStress.status},${data.symptomsStress.confidence}%,${data.symptomsStress.classification},"${data.symptomsStress.evidence.replace(/"/g, '""')}","${data.symptomsStress.details.replace(/"/g, '""')}"\n`;
    csvContent += `Engagement,${data.engagement.level},${data.engagement.confidence}%,AI Inference,N/A,"${data.engagement.reasoning.replace(/"/g, '""')}"\n`;

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.href = encodedUri;
    link.download = `client_intelligence_log_${Date.now()}.csv`;
    link.click();
  };

  const triggerPDFPrint = () => {
    window.print();
  };

  return (
    <div id="right-panel" className="bg-white/85 dark:bg-slate-900/85 backdrop-blur-md rounded-2xl border border-slate-200/80 dark:border-slate-800/80 p-6 shadow-sm flex flex-col h-full">
      <div className="flex items-center justify-between mb-4 border-b border-slate-100 dark:border-slate-800/60 pb-3">
        <div>
          <h2 className="text-lg font-semibold text-slate-900 dark:text-white flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
            Human Review Panel
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Moderate, modify, or approve AI extracted insights
          </p>
        </div>
        <button
          onClick={onReset}
          className="p-1.5 hover:bg-slate-50 dark:hover:bg-slate-800 border border-slate-150 rounded-lg text-slate-500 dark:text-slate-400 transition-all"
          title="Reset Dashboard"
        >
          <RefreshCw className="w-4 h-4" />
        </button>
      </div>

      {/* Category selector for review */}
      <div className="mb-4">
        <label className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block mb-1.5">
          Select Section to Review & Edit:
        </label>
        <select
          value={activeSection}
          onChange={(e) => setActiveSection(e.target.value as SectionKey)}
          className="w-full px-3 py-2 text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-800 rounded-xl focus:outline-none focus:ring-1 focus:ring-indigo-500/30 text-slate-800 dark:text-slate-200 font-semibold"
        >
          <option value="summary">Weekly Summary & Progress</option>
          <option value="nutrition">Nutrition Adherence</option>
          <option value="exercise">Exercise / Steps</option>
          <option value="sleep">Sleep & Recovery</option>
          <option value="water">Water / Hydration</option>
          <option value="stress">Symptoms / Stress Level</option>
          <option value="engagement">Engagement Level</option>
          <option value="barriers">Barriers (List)</option>
          <option value="actions">Actions Checklist</option>
          <option value="risks">Risks & Flags</option>
          <option value="recommendations">Coach Recommendations</option>
        </select>
      </div>

      {/* Dynamic Form content depending on active category */}
      <div className="flex-1 overflow-y-auto pr-1 space-y-4 mb-4 min-h-[300px]">
        
        {/* Approve / Reject Toggle */}
        <div className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800/40 rounded-xl">
          <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
            Moderation Decision:
          </span>
          <div className="flex gap-1.5">
            <button
              type="button"
              onClick={() => handleStateToggle(activeSection, 'Approved')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1 transition-all ${
                reviewStates[activeSection] === 'Approved'
                  ? 'bg-emerald-600 text-white'
                  : 'bg-white hover:bg-slate-50 border border-slate-200 text-slate-600 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700'
              }`}
            >
              <CheckCircle className="w-3.5 h-3.5" />
              Approve
            </button>
            <button
              type="button"
              onClick={() => handleStateToggle(activeSection, 'Rejected')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1 transition-all ${
                reviewStates[activeSection] === 'Rejected'
                  ? 'bg-rose-600 text-white'
                  : 'bg-white hover:bg-slate-50 border border-slate-200 text-slate-600 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700'
              }`}
            >
              <XCircle className="w-3.5 h-3.5" />
              Reject
            </button>
          </div>
        </div>

        {/* --- WEEKLY SUMMARY EDIT --- */}
        {activeSection === 'summary' && (
          <div className="space-y-3">
            <div>
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">Weekly Summary Narrative:</label>
              <textarea
                value={weeklyText}
                onChange={(e) => setWeeklyText(e.target.value)}
                className="w-full h-32 p-3 text-xs bg-slate-50/50 dark:bg-slate-800/35 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-800 dark:text-slate-100 focus:outline-none"
              />
            </div>
            <div>
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">Weekly Trend Label:</label>
              <input
                type="text"
                value={weeklyTrend}
                onChange={(e) => setWeeklyTrend(e.target.value)}
                className="w-full p-2.5 text-xs bg-slate-50/50 dark:bg-slate-800/35 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-800 dark:text-slate-100 focus:outline-none"
              />
            </div>
          </div>
        )}

        {/* --- NUTRITION EDIT --- */}
        {activeSection === 'nutrition' && (
          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="text-[11px] font-bold text-slate-700 dark:text-slate-300 block mb-1">Status:</label>
                <select
                  value={nutritionStatus}
                  onChange={(e) => setNutritionStatus(e.target.value)}
                  className="w-full p-2 text-xs bg-slate-50 border border-slate-200 dark:bg-slate-800 rounded-lg text-slate-800 dark:text-slate-200"
                >
                  <option value="Excellent">Excellent</option>
                  <option value="Good">Good</option>
                  <option value="Moderate">Moderate</option>
                  <option value="Poor">Poor</option>
                </select>
              </div>
              <div>
                <label className="text-[11px] font-bold text-slate-700 dark:text-slate-300 block mb-1">Confidence (%):</label>
                <input
                  type="number"
                  value={nutritionConf}
                  onChange={(e) => setNutritionConf(Number(e.target.value))}
                  className="w-full p-2 text-xs bg-slate-50 border border-slate-200 dark:bg-slate-800 rounded-lg text-slate-800 dark:text-slate-200"
                />
              </div>
            </div>
            <div>
              <label className="text-[11px] font-bold text-slate-700 dark:text-slate-300 block mb-1">Classification Label:</label>
              <select
                value={nutritionClass}
                onChange={(e) => setNutritionClass(e.target.value as ClassificationType)}
                className="w-full p-2 text-xs bg-slate-50 border border-slate-200 dark:bg-slate-800 rounded-lg text-slate-800 dark:text-slate-200 font-semibold text-indigo-600 dark:text-indigo-400"
              >
                <option value="Confirmed Fact">Confirmed Fact</option>
                <option value="Client Reported">Client Reported</option>
                <option value="AI Inference">AI Inference</option>
                <option value="Missing Information">Missing Information</option>
              </select>
            </div>
            <div>
              <label className="text-[11px] font-bold text-slate-700 dark:text-slate-300 block mb-1">Extracted Details:</label>
              <textarea
                value={nutritionDetails}
                onChange={(e) => setNutritionDetails(e.target.value)}
                className="w-full h-20 p-2 text-xs bg-slate-50 border border-slate-200 dark:bg-slate-800 rounded-lg text-slate-800 dark:text-slate-200"
              />
            </div>
            <div>
              <label className="text-[11px] font-bold text-slate-700 dark:text-slate-300 block mb-1">Supporting Evidence Quote:</label>
              <input
                type="text"
                value={nutritionQuote}
                onChange={(e) => setNutritionQuote(e.target.value)}
                className="w-full p-2 text-xs bg-slate-50 border border-slate-200 dark:bg-slate-800 rounded-lg text-slate-800 dark:text-slate-200 font-mono italic"
              />
            </div>
          </div>
        )}

        {/* --- EXERCISE EDIT --- */}
        {activeSection === 'exercise' && (
          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="text-[11px] font-bold text-slate-700 dark:text-slate-300 block mb-1">Status:</label>
                <select
                  value={exerciseStatus}
                  onChange={(e) => setExerciseStatus(e.target.value)}
                  className="w-full p-2 text-xs bg-slate-50 border border-slate-200 dark:bg-slate-800 rounded-lg text-slate-800 dark:text-slate-200"
                >
                  <option value="Excellent">Excellent</option>
                  <option value="Good">Good</option>
                  <option value="Moderate">Moderate</option>
                  <option value="Poor">Poor</option>
                </select>
              </div>
              <div>
                <label className="text-[11px] font-bold text-slate-700 dark:text-slate-300 block mb-1">Confidence (%):</label>
                <input
                  type="number"
                  value={exerciseConf}
                  onChange={(e) => setExerciseConf(Number(e.target.value))}
                  className="w-full p-2 text-xs bg-slate-50 border border-slate-200 dark:bg-slate-800 rounded-lg text-slate-800 dark:text-slate-200"
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="text-[11px] font-bold text-slate-700 dark:text-slate-300 block mb-1">Workout Frequency:</label>
                <input
                  type="text"
                  value={exerciseFreq}
                  onChange={(e) => setExerciseFreq(e.target.value)}
                  className="w-full p-2 text-xs bg-slate-50 border border-slate-200 dark:bg-slate-800 rounded-lg text-slate-800"
                />
              </div>
              <div>
                <label className="text-[11px] font-bold text-slate-700 dark:text-slate-300 block mb-1">Daily Steps Count:</label>
                <input
                  type="number"
                  value={exerciseSteps}
                  onChange={(e) => setExerciseSteps(Number(e.target.value))}
                  className="w-full p-2 text-xs bg-slate-50 border border-slate-200 dark:bg-slate-800 rounded-lg text-slate-800"
                />
              </div>
            </div>
            <div>
              <label className="text-[11px] font-bold text-slate-700 dark:text-slate-300 block mb-1">Classification Label:</label>
              <select
                value={exerciseClass}
                onChange={(e) => setExerciseClass(e.target.value as ClassificationType)}
                className="w-full p-2 text-xs bg-slate-50 border border-slate-200 dark:bg-slate-800 rounded-lg font-semibold text-indigo-600"
              >
                <option value="Confirmed Fact">Confirmed Fact</option>
                <option value="Client Reported">Client Reported</option>
                <option value="AI Inference">AI Inference</option>
                <option value="Missing Information">Missing Information</option>
              </select>
            </div>
            <div>
              <label className="text-[11px] font-bold text-slate-700 dark:text-slate-300 block mb-1">Extracted Details:</label>
              <textarea
                value={exerciseDetails}
                onChange={(e) => setExerciseDetails(e.target.value)}
                className="w-full h-20 p-2 text-xs bg-slate-50 border border-slate-200 dark:bg-slate-800 rounded-lg"
              />
            </div>
            <div>
              <label className="text-[11px] font-bold text-slate-700 dark:text-slate-300 block mb-1">Supporting Evidence Quote:</label>
              <input
                type="text"
                value={exerciseQuote}
                onChange={(e) => setExerciseQuote(e.target.value)}
                className="w-full p-2 text-xs bg-slate-50 border border-slate-200 dark:bg-slate-800 rounded-lg font-mono italic"
              />
            </div>
          </div>
        )}

        {/* --- SLEEP EDIT --- */}
        {activeSection === 'sleep' && (
          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="text-[11px] font-bold text-slate-700 dark:text-slate-300 block mb-1">Status:</label>
                <select
                  value={sleepStatus}
                  onChange={(e) => setSleepStatus(e.target.value)}
                  className="w-full p-2 text-xs bg-slate-50 border border-slate-200 dark:bg-slate-800 rounded-lg"
                >
                  <option value="Excellent">Excellent</option>
                  <option value="Good">Good</option>
                  <option value="Moderate">Moderate</option>
                  <option value="Poor">Poor</option>
                </select>
              </div>
              <div>
                <label className="text-[11px] font-bold text-slate-700 dark:text-slate-300 block mb-1">Confidence (%):</label>
                <input
                  type="number"
                  value={sleepConf}
                  onChange={(e) => setSleepConf(Number(e.target.value))}
                  className="w-full p-2 text-xs bg-slate-50 border border-slate-200 dark:bg-slate-800 rounded-lg"
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="text-[11px] font-bold text-slate-700 dark:text-slate-300 block mb-1">Duration (Hours):</label>
                <input
                  type="number"
                  value={sleepDuration}
                  onChange={(e) => setSleepDuration(Number(e.target.value))}
                  className="w-full p-2 text-xs bg-slate-50 border border-slate-200 dark:bg-slate-800 rounded-lg"
                />
              </div>
              <div>
                <label className="text-[11px] font-bold text-slate-700 dark:text-slate-300 block mb-1">Quality Text:</label>
                <input
                  type="text"
                  value={sleepQuality}
                  onChange={(e) => setSleepQuality(e.target.value)}
                  className="w-full p-2 text-xs bg-slate-50 border border-slate-200 dark:bg-slate-800 rounded-lg"
                />
              </div>
            </div>
            <div>
              <label className="text-[11px] font-bold text-slate-700 dark:text-slate-300 block mb-1">Classification Label:</label>
              <select
                value={sleepClass}
                onChange={(e) => setSleepClass(e.target.value as ClassificationType)}
                className="w-full p-2 text-xs bg-slate-50 border border-slate-200 dark:bg-slate-800 rounded-lg font-semibold text-indigo-600"
              >
                <option value="Confirmed Fact">Confirmed Fact</option>
                <option value="Client Reported">Client Reported</option>
                <option value="AI Inference">AI Inference</option>
                <option value="Missing Information">Missing Information</option>
              </select>
            </div>
            <div>
              <label className="text-[11px] font-bold text-slate-700 dark:text-slate-300 block mb-1">Sleep Details Narrative:</label>
              <textarea
                value={sleepDetails}
                onChange={(e) => setSleepDetails(e.target.value)}
                className="w-full h-20 p-2 text-xs bg-slate-50 border border-slate-200 dark:bg-slate-800 rounded-lg"
              />
            </div>
            <div>
              <label className="text-[11px] font-bold text-slate-700 dark:text-slate-300 block mb-1">Evidence Quote:</label>
              <input
                type="text"
                value={sleepQuote}
                onChange={(e) => setSleepQuote(e.target.value)}
                className="w-full p-2 text-xs bg-slate-50 border border-slate-200 dark:bg-slate-800 rounded-lg font-mono italic"
              />
            </div>
          </div>
        )}

        {/* --- WATER EDIT --- */}
        {activeSection === 'water' && (
          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="text-[11px] font-bold text-slate-700 dark:text-slate-300 block mb-1">Status:</label>
                <select
                  value={waterStatus}
                  onChange={(e) => setWaterStatus(e.target.value)}
                  className="w-full p-2 text-xs bg-slate-50 border border-slate-200 dark:bg-slate-800 rounded-lg"
                >
                  <option value="Excellent">Excellent</option>
                  <option value="Good">Good</option>
                  <option value="Moderate">Moderate</option>
                  <option value="Poor">Poor</option>
                </select>
              </div>
              <div>
                <label className="text-[11px] font-bold text-slate-700 dark:text-slate-300 block mb-1">Confidence (%):</label>
                <input
                  type="number"
                  value={waterConf}
                  onChange={(e) => setWaterConf(Number(e.target.value))}
                  className="w-full p-2 text-xs bg-slate-50 border border-slate-200 dark:bg-slate-800 rounded-lg"
                />
              </div>
            </div>
            <div>
              <label className="text-[11px] font-bold text-slate-700 dark:text-slate-300 block mb-1">Average Daily Intake:</label>
              <input
                type="text"
                value={waterIntake}
                onChange={(e) => setWaterIntake(e.target.value)}
                className="w-full p-2 text-xs bg-slate-50 border border-slate-200 dark:bg-slate-800 rounded-lg"
              />
            </div>
            <div>
              <label className="text-[11px] font-bold text-slate-700 dark:text-slate-300 block mb-1">Classification Label:</label>
              <select
                value={waterClass}
                onChange={(e) => setWaterClass(e.target.value as ClassificationType)}
                className="w-full p-2 text-xs bg-slate-50 border border-slate-200 dark:bg-slate-800 rounded-lg font-semibold text-indigo-600"
              >
                <option value="Confirmed Fact">Confirmed Fact</option>
                <option value="Client Reported">Client Reported</option>
                <option value="AI Inference">AI Inference</option>
                <option value="Missing Information">Missing Information</option>
              </select>
            </div>
            <div>
              <label className="text-[11px] font-bold text-slate-700 dark:text-slate-300 block mb-1">Extracted Details:</label>
              <textarea
                value={waterDetails}
                onChange={(e) => setWaterDetails(e.target.value)}
                className="w-full h-20 p-2 text-xs bg-slate-50 border border-slate-200 dark:bg-slate-800 rounded-lg"
              />
            </div>
            <div>
              <label className="text-[11px] font-bold text-slate-700 dark:text-slate-300 block mb-1">Evidence Quote:</label>
              <input
                type="text"
                value={waterQuote}
                onChange={(e) => setWaterQuote(e.target.value)}
                className="w-full p-2 text-xs bg-slate-50 border border-slate-200 dark:bg-slate-800 rounded-lg font-mono italic"
              />
            </div>
          </div>
        )}

        {/* --- STRESS EDIT --- */}
        {activeSection === 'stress' && (
          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="text-[11px] font-bold text-slate-700 dark:text-slate-300 block mb-1">Stress Status:</label>
                <select
                  value={stressStatus}
                  onChange={(e) => setStressStatus(e.target.value)}
                  className="w-full p-2 text-xs bg-slate-50 border border-slate-200 dark:bg-slate-800 rounded-lg"
                >
                  <option value="Normal">Normal</option>
                  <option value="Elevated">Elevated</option>
                  <option value="Severe">Severe</option>
                  <option value="Not discussed">Not discussed</option>
                </select>
              </div>
              <div>
                <label className="text-[11px] font-bold text-slate-700 dark:text-slate-300 block mb-1">Confidence (%):</label>
                <input
                  type="number"
                  value={stressConf}
                  onChange={(e) => setStressConf(Number(e.target.value))}
                  className="w-full p-2 text-xs bg-slate-50 border border-slate-200 dark:bg-slate-800 rounded-lg"
                />
              </div>
            </div>
            <div className="grid grid-cols-3 gap-1.5">
              <div className="col-span-1">
                <label className="text-[10px] font-bold text-slate-700 dark:text-slate-300 block mb-1">Stress (1-10):</label>
                <input
                  type="number"
                  min={0}
                  max={10}
                  value={stressLevel}
                  onChange={(e) => setStressLevel(Number(e.target.value))}
                  className="w-full p-2 text-xs bg-slate-50 border border-slate-200 dark:bg-slate-800 rounded-lg"
                />
              </div>
              <div className="col-span-1">
                <label className="text-[10px] font-bold text-slate-700 dark:text-slate-300 block mb-1">Symptoms:</label>
                <input
                  type="text"
                  value={stressSymptoms}
                  onChange={(e) => setStressSymptoms(e.target.value)}
                  className="w-full p-2 text-xs bg-slate-50 border border-slate-200 dark:bg-slate-800 rounded-lg"
                />
              </div>
              <div className="col-span-1">
                <label className="text-[10px] font-bold text-slate-700 dark:text-slate-300 block mb-1">Mood:</label>
                <input
                  type="text"
                  value={stressMood}
                  onChange={(e) => setStressMood(e.target.value)}
                  className="w-full p-2 text-xs bg-slate-50 border border-slate-200 dark:bg-slate-800 rounded-lg"
                />
              </div>
            </div>
            <div>
              <label className="text-[11px] font-bold text-slate-700 dark:text-slate-300 block mb-1">Classification:</label>
              <select
                value={stressClass}
                onChange={(e) => setStressClass(e.target.value as ClassificationType)}
                className="w-full p-2 text-xs bg-slate-50 border border-slate-200 dark:bg-slate-800 rounded-lg font-semibold text-indigo-600"
              >
                <option value="Confirmed Fact">Confirmed Fact</option>
                <option value="Client Reported">Client Reported</option>
                <option value="AI Inference">AI Inference</option>
                <option value="Missing Information">Missing Information</option>
              </select>
            </div>
            <div>
              <label className="text-[11px] font-bold text-slate-700 dark:text-slate-300 block mb-1">Extracted Stress Details:</label>
              <textarea
                value={stressDetails}
                onChange={(e) => setStressDetails(e.target.value)}
                className="w-full h-16 p-2 text-xs bg-slate-50 border border-slate-200 dark:bg-slate-800 rounded-lg"
              />
            </div>
            <div>
              <label className="text-[11px] font-bold text-slate-700 dark:text-slate-300 block mb-1">Evidence Quote:</label>
              <input
                type="text"
                value={stressQuote}
                onChange={(e) => setStressQuote(e.target.value)}
                className="w-full p-2 text-xs bg-slate-50 border border-slate-200 dark:bg-slate-800 rounded-lg font-mono italic"
              />
            </div>
          </div>
        )}

        {/* --- ENGAGEMENT EDIT --- */}
        {activeSection === 'engagement' && (
          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="text-[11px] font-bold text-slate-700 dark:text-slate-300 block mb-1">Engagement Level:</label>
                <select
                  value={engagementLevel}
                  onChange={(e) => setEngagementLevel(e.target.value as any)}
                  className="w-full p-2 text-xs bg-slate-50 border border-slate-200 dark:bg-slate-800 rounded-lg"
                >
                  <option value="High">High</option>
                  <option value="Medium">Medium</option>
                  <option value="Low">Low</option>
                </select>
              </div>
              <div>
                <label className="text-[11px] font-bold text-slate-700 dark:text-slate-300 block mb-1">Confidence Score (%):</label>
                <input
                  type="number"
                  value={engagementConf}
                  onChange={(e) => setEngagementConf(Number(e.target.value))}
                  className="w-full p-2 text-xs bg-slate-50 border border-slate-200 dark:bg-slate-800 rounded-lg"
                />
              </div>
            </div>
            <div>
              <label className="text-[11px] font-bold text-slate-700 dark:text-slate-300 block mb-1">AI Reasoning Context:</label>
              <textarea
                value={engagementReason}
                onChange={(e) => setEngagementReason(e.target.value)}
                className="w-full h-32 p-2 text-xs bg-slate-50 border border-slate-200 dark:bg-slate-800 rounded-lg"
              />
            </div>
          </div>
        )}

        {/* --- BARRIERS EDIT LIST --- */}
        {activeSection === 'barriers' && (
          <div className="space-y-3">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Modify Key Barriers:</span>
            
            {/* List */}
            <div className="space-y-1.5 max-h-48 overflow-y-auto border border-slate-100 rounded-lg p-2 bg-slate-50/40">
              {barriersList.map(b => (
                <div key={b.id} className="flex items-center justify-between gap-2 p-1.5 bg-white dark:bg-slate-800/80 rounded border text-xs">
                  <span className="truncate flex-1 font-semibold text-slate-800 dark:text-slate-200">{b.text}</span>
                  <button
                    type="button"
                    onClick={() => removeBarrier(b.id)}
                    className="p-1 text-rose-500 hover:bg-rose-50 rounded"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>

            {/* Add Custom Barrier Form */}
            <div className="p-3 bg-slate-50/50 rounded-xl border border-slate-150">
              <label className="text-[11px] font-bold text-slate-700 block mb-1">Add Custom Barrier:</label>
              <div className="flex gap-1.5">
                <input
                  type="text"
                  placeholder="e.g., Busy holiday travel..."
                  value={newBarrier}
                  onChange={(e) => setNewBarrier(e.target.value)}
                  className="flex-1 p-2 text-xs bg-white border border-slate-200 rounded-lg text-slate-800 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={addBarrier}
                  className="p-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg flex items-center justify-center shrink-0"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* --- PENDING ACTIONS LIST --- */}
        {activeSection === 'actions' && (
          <div className="space-y-3">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Modify Actions Checklist:</span>
            
            {/* List */}
            <div className="space-y-1.5 max-h-48 overflow-y-auto border border-slate-100 rounded-lg p-2 bg-slate-50/40">
              {actionsList.map(a => (
                <div key={a.id} className="flex items-center justify-between gap-2 p-1.5 bg-white dark:bg-slate-800/80 rounded border text-xs">
                  <span className="truncate flex-1 font-semibold text-slate-800 dark:text-slate-200">{a.text}</span>
                  <button
                    type="button"
                    onClick={() => removeAction(a.id)}
                    className="p-1 text-rose-500 hover:bg-rose-50 rounded"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>

            {/* Add Custom Action Form */}
            <div className="p-3 bg-slate-50/50 rounded-xl border border-slate-150">
              <label className="text-[11px] font-bold text-slate-700 block mb-1">Add Custom Action Item:</label>
              <div className="flex gap-1.5">
                <input
                  type="text"
                  placeholder="e.g., Complete 3 strength sessions..."
                  value={newAction}
                  onChange={(e) => setNewAction(e.target.value)}
                  className="flex-1 p-2 text-xs bg-white border border-slate-200 rounded-lg text-slate-800 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={addAction}
                  className="p-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg flex items-center justify-center shrink-0"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* --- RISKS EDIT LIST --- */}
        {activeSection === 'risks' && (
          <div className="space-y-3">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Modify Risks & Flags:</span>
            
            {/* List */}
            <div className="space-y-1.5 max-h-48 overflow-y-auto border border-slate-100 rounded-lg p-2 bg-slate-50/40">
              {risksList.map(r => (
                <div key={r.id} className="flex items-center justify-between gap-2 p-1.5 bg-white dark:bg-slate-800/80 rounded border text-xs">
                  <div className="flex flex-col flex-1 truncate">
                    <span className="font-bold text-slate-850 dark:text-slate-100 truncate">{r.title}</span>
                    <span className="text-[9px] text-slate-400 font-semibold">{r.severity} Severity</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeRisk(r.id)}
                    className="p-1 text-rose-500 hover:bg-rose-50 rounded"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>

            {/* Add Custom Risk Form */}
            <div className="p-3 bg-slate-50/50 rounded-xl border border-slate-150 space-y-2">
              <span className="text-[11px] font-bold text-slate-700 block">Add Custom Attention Flag:</span>
              <input
                type="text"
                placeholder="Risk description (e.g., Skipped checkins)"
                value={newRisk.title}
                onChange={(e) => setNewRisk({ ...newRisk, title: e.target.value })}
                className="w-full p-2 text-xs bg-white border border-slate-200 rounded-lg text-slate-800 focus:outline-none"
              />
              <div className="grid grid-cols-2 gap-1.5">
                <select
                  value={newRisk.severity}
                  onChange={(e) => setNewRisk({ ...newRisk, severity: e.target.value as any })}
                  className="p-2 text-xs bg-white border border-slate-200 rounded-lg text-slate-800"
                >
                  <option value="Low">Low</option>
                  <option value="Medium">Medium</option>
                  <option value="High">High</option>
                  <option value="Critical">Critical</option>
                </select>
                <button
                  type="button"
                  onClick={addRisk}
                  className="p-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg flex items-center justify-center gap-1 font-semibold text-xs text-center"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Add Flag
                </button>
              </div>
            </div>
          </div>
        )}

        {/* --- RECOMMENDATIONS EDIT LIST --- */}
        {activeSection === 'recommendations' && (
          <div className="space-y-3">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Modify Coach Recommendations:</span>
            
            {/* List */}
            <div className="space-y-1.5 max-h-48 overflow-y-auto border border-slate-100 rounded-lg p-2 bg-slate-50/40">
              {recsList.map(r => (
                <div key={r.id} className="flex items-center justify-between gap-2 p-1.5 bg-white dark:bg-slate-800/80 rounded border text-xs">
                  <span className="truncate flex-1 font-bold text-slate-850 dark:text-slate-100">{r.recommendation}</span>
                  <button
                    type="button"
                    onClick={() => removeRecommendation(r.id)}
                    className="p-1 text-rose-500 hover:bg-rose-50 rounded"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>

            {/* Add Custom Rec Form */}
            <div className="p-3 bg-slate-50/50 rounded-xl border border-slate-150 space-y-2">
              <span className="text-[11px] font-bold text-slate-700 block">Add Coach Recommendation:</span>
              <input
                type="text"
                placeholder="Actionable recommendation (e.g. Discuss stress triggers)"
                value={newRec.recommendation}
                onChange={(e) => setNewRec({ ...newRec, recommendation: e.target.value })}
                className="w-full p-2 text-xs bg-white border border-slate-200 rounded-lg text-slate-800 focus:outline-none"
              />
              <textarea
                placeholder="Backing reasoning / evidence..."
                value={newRec.reasoning}
                onChange={(e) => setNewRec({ ...newRec, reasoning: e.target.value })}
                className="w-full h-12 p-2 text-xs bg-white border border-slate-200 rounded-lg text-slate-850 focus:outline-none"
              />
              <button
                type="button"
                onClick={addRecommendation}
                className="w-full py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg flex items-center justify-center gap-1 font-semibold text-xs"
              >
                <Plus className="w-3.5 h-3.5" />
                Add Recommendation
              </button>
            </div>
          </div>
        )}

      </div>

      {/* Save Button for form edits */}
      <div className="space-y-3 pt-3 border-t border-slate-100 dark:border-slate-800/60">
        <button
          type="button"
          onClick={handleSaveChanges}
          className="w-full py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-xl text-xs flex items-center justify-center gap-1.5 shadow-sm transition-all"
        >
          <Save className="w-4 h-4" />
          Apply & Save Moderated Changes
        </button>

        {/* EXPORT OPTIONS DROP DOWN GRID */}
        <div>
          <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">
            Export Moderated Clinic Output:
          </label>
          <div className="grid grid-cols-3 gap-1.5">
            <button
              type="button"
              onClick={triggerPDFPrint}
              className="py-2 px-1 bg-slate-50 hover:bg-slate-100 border border-slate-150 dark:bg-slate-800 dark:hover:bg-slate-850 dark:border-slate-800 rounded-lg text-[10px] font-semibold text-slate-700 dark:text-slate-300 flex flex-col items-center justify-center gap-1 transition-all"
            >
              <FileText className="w-4 h-4 text-red-500" />
              <span>PDF Report</span>
            </button>
            <button
              type="button"
              onClick={exportAsCSV}
              className="py-2 px-1 bg-slate-50 hover:bg-slate-100 border border-slate-150 dark:bg-slate-800 dark:hover:bg-slate-850 dark:border-slate-800 rounded-lg text-[10px] font-semibold text-slate-700 dark:text-slate-300 flex flex-col items-center justify-center gap-1 transition-all"
            >
              <FileSpreadsheet className="w-4 h-4 text-emerald-500" />
              <span>CSV Log</span>
            </button>
            <button
              type="button"
              onClick={exportAsJSON}
              className="py-2 px-1 bg-slate-50 hover:bg-slate-100 border border-slate-150 dark:bg-slate-800 dark:hover:bg-slate-850 dark:border-slate-800 rounded-lg text-[10px] font-semibold text-slate-700 dark:text-slate-300 flex flex-col items-center justify-center gap-1 transition-all"
            >
              <FileJson className="w-4 h-4 text-amber-500" />
              <span>JSON Raw</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
