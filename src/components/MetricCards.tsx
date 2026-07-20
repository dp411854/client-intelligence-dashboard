import React, { useState } from 'react';
import { 
  Apple, Dumbbell, Moon, Droplets, Activity, HandMetal, 
  Quote, ShieldCheck, ChevronDown, ChevronUp, CheckCircle, Info 
} from 'lucide-react';
import { ClientIntelligence, ClassificationType } from '../types';

interface MetricCardsProps {
  data: ClientIntelligence;
}

export function ClassificationBadge({ type }: { type: ClassificationType }) {
  const styles = {
    'Confirmed Fact': 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/30 dark:text-emerald-400 dark:border-emerald-900/40',
    'Client Reported': 'bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950/30 dark:text-blue-400 dark:border-blue-900/40',
    'AI Inference': 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/30 dark:text-amber-400 dark:border-amber-900/40',
    'Missing Information': 'bg-slate-100 text-slate-600 border-slate-200 dark:bg-slate-800/60 dark:text-slate-400 dark:border-slate-700/60'
  };

  return (
    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${styles[type] || styles['Missing Information']}`}>
      {type}
    </span>
  );
}

export default function MetricCards({ data }: MetricCardsProps) {
  const [expandedCard, setExpandedCard] = useState<string | null>(null);

  const toggleExpand = (cardId: string) => {
    setExpandedCard(expandedCard === cardId ? null : cardId);
  };

  const getStatusColor = (status: string) => {
    const s = status.toLowerCase();
    if (s.includes('excel') || s.includes('good') || s.includes('normal')) return 'text-emerald-600 dark:text-emerald-400';
    if (s.includes('mod') || s.includes('elevated') || s.includes('steady')) return 'text-amber-600 dark:text-amber-400';
    if (s.includes('poor') || s.includes('severe') || s.includes('fail')) return 'text-rose-600 dark:text-rose-400';
    return 'text-slate-500 dark:text-slate-400';
  };

  const getConfidenceColor = (score: number) => {
    if (score >= 90) return 'text-emerald-600 dark:text-emerald-400 bg-emerald-50/50 dark:bg-emerald-950/20';
    if (score >= 70) return 'text-indigo-600 dark:text-indigo-400 bg-indigo-50/50 dark:bg-indigo-950/20';
    if (score >= 40) return 'text-amber-600 dark:text-amber-400 bg-amber-50/50 dark:bg-amber-950/20';
    return 'text-slate-500 dark:text-slate-400 bg-slate-50 dark:bg-slate-800';
  };

  const cards = [
    {
      id: "metric-nutrition",
      title: "Nutrition Adherence",
      icon: Apple,
      iconColor: "text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/30 border-emerald-100 dark:border-emerald-900/30",
      category: "nutrition",
      badge: data.nutrition.classification,
      confidence: data.nutrition.confidence,
      status: data.nutrition.status,
      evidence: data.nutrition.evidence,
      details: data.nutrition.details,
      metrics: [
        { label: "Compliance Status", value: data.nutrition.status, highlight: true }
      ]
    },
    {
      id: "metric-exercise",
      title: "Exercise / Steps",
      icon: Dumbbell,
      iconColor: "text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/30 border-blue-100 dark:border-blue-900/30",
      category: "exercise",
      badge: data.exercise.classification,
      confidence: data.exercise.confidence,
      status: data.exercise.status,
      evidence: data.exercise.evidence,
      details: data.exercise.details,
      metrics: [
        { label: "Weekly Frequency", value: data.exercise.frequency },
        { label: "Daily Avg Steps", value: data.exercise.avgSteps > 0 ? `${data.exercise.avgSteps.toLocaleString()} steps` : "Not discussed" },
        { label: "Consistency", value: data.exercise.consistency }
      ]
    },
    {
      id: "metric-sleep",
      title: "Sleep Quality & Recovery",
      icon: Moon,
      iconColor: "text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/30 border-indigo-100 dark:border-indigo-900/30",
      category: "sleep",
      badge: data.sleep.classification,
      confidence: data.sleep.confidence,
      status: data.sleep.status,
      evidence: data.sleep.evidence,
      details: data.sleep.details,
      metrics: [
        { label: "Average Duration", value: data.sleep.duration > 0 ? `${data.sleep.duration} hrs` : "Not discussed" },
        { label: "Sleep Quality", value: data.sleep.quality },
        { label: "Detected Issues", value: data.sleep.issues }
      ]
    },
    {
      id: "metric-water",
      title: "Water Intake & Hydration",
      icon: Droplets,
      iconColor: "text-cyan-600 dark:text-cyan-400 bg-cyan-50 dark:bg-cyan-950/30 border-cyan-100 dark:border-cyan-900/30",
      category: "water",
      badge: data.water.classification,
      confidence: data.water.confidence,
      status: data.water.status,
      evidence: data.water.evidence,
      details: data.water.details,
      metrics: [
        { label: "Average Intake", value: data.water.averageIntake },
        { label: "Goal Completion", value: data.water.goalCompletion }
      ]
    },
    {
      id: "metric-stress",
      title: "Symptoms / Stress Level",
      icon: Activity,
      iconColor: "text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/30 border-rose-100 dark:border-rose-900/30",
      category: "stress",
      badge: data.symptomsStress.classification,
      confidence: data.symptomsStress.confidence,
      status: data.symptomsStress.status,
      evidence: data.symptomsStress.evidence,
      details: data.symptomsStress.details,
      metrics: [
        { label: "Stress Score", value: data.symptomsStress.stressLevel > 0 ? `${data.symptomsStress.stressLevel}/10` : "Not discussed", highlight: true },
        { label: "Detected Symptoms", value: data.symptomsStress.symptoms },
        { label: "General Mood", value: data.symptomsStress.mood }
      ]
    },
    {
      id: "metric-engagement",
      title: "Engagement Level",
      icon: HandMetal,
      iconColor: "text-purple-600 dark:text-purple-400 bg-purple-50 dark:bg-purple-950/30 border-purple-100 dark:border-purple-900/30",
      category: "engagement",
      badge: "AI Inference" as ClassificationType, // Engagement estimation is always derived
      confidence: data.engagement.confidence,
      status: data.engagement.level,
      evidence: "N/A - Evaluated from conversational patterns",
      details: data.engagement.reasoning,
      metrics: [
        { label: "Check-in Frequency", value: data.engagement.frequency },
        { label: "Motivation Level", value: data.engagement.motivation },
        { label: "Tone & Sentiment", value: data.engagement.tone }
      ]
    }
  ];

  return (
    <div className="mb-6">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-base font-semibold text-slate-900 dark:text-white flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-indigo-500"></span>
            Extracted Client Metrics & Categories
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Expand cards to view direct transcripts and classification logic
          </p>
        </div>
        {/* Info Legend */}
        <div className="hidden sm:flex items-center gap-1.5 px-3 py-1 bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800/40 rounded-lg text-[10px] text-slate-500 dark:text-slate-400">
          <Info className="w-3.5 h-3.5 text-indigo-500" />
          <span>Legitimate classifications filter: Fact, Reported, AI Inference, Missing</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {cards.map((card) => {
          const Icon = card.icon;
          const isExpanded = expandedCard === card.id;

          return (
            <div
              key={card.id}
              id={card.id}
              className={`bg-white/85 dark:bg-slate-900/85 backdrop-blur-md rounded-2xl border border-slate-200/80 dark:border-slate-800/80 shadow-sm flex flex-col justify-between transition-all hover:shadow-md hover:border-slate-300 dark:hover:border-slate-700/80 ${
                isExpanded ? 'ring-2 ring-indigo-500/10' : ''
              }`}
            >
              {/* Card Header */}
              <div className="p-5 pb-3">
                <div className="flex items-start justify-between gap-2 mb-3">
                  <div className="flex items-center gap-2.5">
                    <div className={`p-2 rounded-xl border ${card.iconColor}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-slate-900 dark:text-white leading-tight">
                        {card.title}
                      </h4>
                      <p className="text-[11px] text-slate-400 dark:text-slate-500 mt-0.5 flex items-center gap-1">
                        Status: <span className={`font-semibold ${getStatusColor(card.status)}`}>{card.status}</span>
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-1 shrink-0">
                    <ClassificationBadge type={card.badge} />
                    <span className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${getConfidenceColor(card.confidence)}`}>
                      {card.confidence}% Conf
                    </span>
                  </div>
                </div>

                {/* Main mini-KPI list */}
                <div className="bg-slate-50/50 dark:bg-slate-800/20 border border-slate-100 dark:border-slate-800/40 rounded-xl p-3 space-y-2 mt-2">
                  {card.metrics.map((m, idx) => (
                    <div key={idx} className="flex justify-between items-center text-xs">
                      <span className="text-slate-500 dark:text-slate-400 font-medium">{m.label}</span>
                      <span className={`font-bold ${m.highlight ? getStatusColor(m.value) : 'text-slate-800 dark:text-slate-200'}`}>
                        {m.value || "Undiscussed"}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Collapsed / Expanded Evidence Section */}
              <div className="border-t border-slate-100 dark:border-slate-800/60 p-4 bg-slate-50/20">
                {isExpanded ? (
                  <div className="space-y-3">
                    {/* Expand Details */}
                    <div>
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                        AI Analysis Context
                      </span>
                      <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                        {card.details || "No additional context found."}
                      </p>
                    </div>

                    {/* Expand Supporting Quote */}
                    {card.evidence && card.evidence !== 'N/A - Evaluated from conversational patterns' && (
                      <div className="p-3 bg-indigo-50/30 dark:bg-indigo-950/15 border border-indigo-100/30 dark:border-indigo-900/20 rounded-xl">
                        <span className="text-[10px] font-bold text-indigo-700 dark:text-indigo-400 uppercase tracking-wider flex items-center gap-1 mb-1">
                          <Quote className="w-3 h-3" />
                          Supporting Evidence (Quote)
                        </span>
                        <p className="text-xs text-slate-700 dark:text-slate-300 italic font-medium leading-normal">
                          "{card.evidence}"
                        </p>
                      </div>
                    )}

                    <button
                      type="button"
                      onClick={() => toggleExpand(card.id)}
                      className="w-full py-1.5 border border-slate-200 hover:border-slate-300 dark:border-slate-800 dark:hover:border-slate-700 rounded-lg text-[11px] font-semibold text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 transition-all flex items-center justify-center gap-1 mt-2"
                    >
                      <ChevronUp className="w-3.5 h-3.5" />
                      Show Less
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => toggleExpand(card.id)}
                    className="w-full py-1.5 bg-slate-50 hover:bg-slate-100 dark:bg-slate-800/40 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 rounded-xl text-[11px] font-semibold transition-all flex items-center justify-center gap-1"
                  >
                    <ChevronDown className="w-3.5 h-3.5" />
                    Verify Quote & Analysis
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
