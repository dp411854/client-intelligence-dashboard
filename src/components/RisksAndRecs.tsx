import React from 'react';
import { ShieldAlert, Lightbulb, Quote, ThumbsUp, HeartPulse } from 'lucide-react';
import { RiskFlag, CoachRecommendation } from '../types';

interface RisksAndRecsProps {
  risks: RiskFlag[];
  recommendations: CoachRecommendation[];
}

export default function RisksAndRecs({ risks, recommendations }: RisksAndRecsProps) {
  const getSeverityStyle = (severity: string) => {
    switch (severity.toLowerCase()) {
      case 'critical':
        return 'bg-rose-50 border-rose-200 text-rose-800 dark:bg-rose-950/30 dark:border-rose-900/40 dark:text-rose-300';
      case 'high':
        return 'bg-orange-50 border-orange-200 text-orange-800 dark:bg-orange-950/30 dark:border-orange-900/40 dark:text-orange-300';
      case 'medium':
        return 'bg-amber-50 border-amber-200 text-amber-800 dark:bg-amber-950/30 dark:border-amber-900/40 dark:text-amber-300';
      case 'low':
      default:
        return 'bg-slate-50 border-slate-200 text-slate-800 dark:bg-slate-850 dark:border-slate-800 dark:text-slate-300';
    }
  };

  const getSeverityBadge = (severity: string) => {
    switch (severity.toLowerCase()) {
      case 'critical':
        return 'bg-rose-600 text-white';
      case 'high':
        return 'bg-orange-500 text-white';
      case 'medium':
        return 'bg-amber-500 text-white';
      case 'low':
      default:
        return 'bg-slate-500 text-white';
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
      {/* Risk / Attention Flags */}
      <div id="risk-flags-card" className="bg-white/85 dark:bg-slate-900/85 backdrop-blur-md rounded-2xl border border-slate-200/80 dark:border-slate-800/80 p-6 shadow-sm flex flex-col justify-between transition-all hover:shadow-md">
        <div>
          <div className="flex items-center gap-2 mb-4 border-b border-slate-100 dark:border-slate-800/60 pb-3">
            <div className="p-1.5 rounded-lg bg-rose-50 text-rose-600 dark:bg-rose-950/30 dark:text-rose-400">
              <ShieldAlert className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white leading-tight">
                Attention & Risk Flags
              </h3>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                Key client health or adherence challenges requiring intervention
              </p>
            </div>
          </div>

          {risks && risks.length > 0 ? (
            <div className="space-y-3.5">
              {risks.map((risk) => (
                <div
                  key={risk.id}
                  className={`border rounded-xl p-4 transition-all ${getSeverityStyle(risk.severity)}`}
                >
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <h4 className="text-xs font-bold leading-tight flex items-center gap-1.5">
                      <span className={`w-2 h-2 rounded-full ${
                        risk.severity.toLowerCase() === 'critical' ? 'bg-rose-500 animate-ping' : ''
                      }`} />
                      {risk.title}
                    </h4>
                    <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold tracking-wider uppercase shrink-0 ${getSeverityBadge(risk.severity)}`}>
                      {risk.severity} Risk
                    </span>
                  </div>

                  {risk.evidence && (
                    <div className="mt-2.5 pl-3 border-l-2 border-current/20 opacity-90">
                      <p className="text-[11px] italic font-medium leading-relaxed flex items-start gap-1">
                        <Quote className="w-3 h-3 shrink-0 mt-0.5 opacity-60" />
                        "{risk.evidence}"
                      </p>
                    </div>
                  )}

                  <div className="mt-2 text-[10px] opacity-75 font-semibold">
                    Health Category: {risk.category || "General"}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-8 text-center bg-slate-50/50 dark:bg-slate-800/25 rounded-2xl border border-dashed border-slate-150">
              <ThumbsUp className="w-8 h-8 text-emerald-500 mx-auto mb-2" />
              <p className="text-xs text-slate-600 dark:text-slate-300 font-semibold">
                No active critical risk markers detected
              </p>
              <p className="text-[10px] text-slate-400 dark:text-slate-500 mt-1">
                Client showing excellent baseline recovery indicators
              </p>
            </div>
          )}
        </div>

        <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800/60 flex items-center gap-1 text-[10px] text-slate-400">
          <HeartPulse className="w-3.5 h-3.5 text-rose-500" />
          <span>Critically flagged alerts are synthesized automatically from conversation telemetry</span>
        </div>
      </div>

      {/* Recommended Next Actions for Coach */}
      <div id="coach-recommendations-card" className="bg-white/85 dark:bg-slate-900/85 backdrop-blur-md rounded-2xl border border-slate-200/80 dark:border-slate-800/80 p-6 shadow-sm flex flex-col justify-between transition-all hover:shadow-md">
        <div>
          <div className="flex items-center gap-2 mb-4 border-b border-slate-100 dark:border-slate-800/60 pb-3">
            <div className="p-1.5 rounded-lg bg-amber-50 text-amber-600 dark:bg-amber-950/30 dark:text-amber-400">
              <Lightbulb className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white leading-tight">
                Recommended Actions for Coach
              </h3>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                AI suggestions for coaching touchpoints and adjustments
              </p>
            </div>
          </div>

          {recommendations && recommendations.length > 0 ? (
            <div className="space-y-3">
              {recommendations.map((rec) => (
                <div
                  key={rec.id}
                  className="p-3.5 rounded-xl bg-slate-50/50 dark:bg-slate-800/20 border border-slate-100 dark:border-slate-800/40 hover:bg-slate-50 dark:hover:bg-slate-850 transition-all"
                >
                  <p className="text-xs font-bold text-slate-900 dark:text-white">
                    {rec.recommendation}
                  </p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1.5 leading-relaxed bg-white/60 dark:bg-slate-900/40 p-2 rounded-lg border border-slate-100/40 dark:border-slate-850">
                    <span className="font-semibold text-indigo-600 dark:text-indigo-400">Reasoning:</span> {rec.reasoning}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-xs text-slate-400 italic p-6 text-center">No recommendations generated.</p>
          )}
        </div>

        <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800/60 text-[10px] text-slate-400 leading-relaxed">
          💡 Suggestion: Click **Export** in the review panel to package these recommendations for your coaching checklist.
        </div>
      </div>
    </div>
  );
}
