import React from 'react';
import { Award, AlertTriangle, TrendingUp, TrendingDown, ArrowRight } from 'lucide-react';
import { WeeklySummary } from '../types';

interface ClientSummaryProps {
  summary: WeeklySummary;
}

export default function ClientSummary({ summary }: ClientSummaryProps) {
  const isImproving = summary.trend?.toLowerCase().includes('improve');
  const isDeclining = summary.trend?.toLowerCase().includes('decline') || summary.trend?.toLowerCase().includes('poor');

  return (
    <div id="client-weekly-summary-card" className="bg-white/85 dark:bg-slate-900/85 backdrop-blur-md rounded-2xl border border-slate-200/80 dark:border-slate-800/80 p-6 shadow-sm mb-6 transition-all hover:shadow-md">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800/60 pb-4 mb-4">
        <div>
          <h3 className="text-base font-semibold text-slate-900 dark:text-white flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-indigo-500"></span>
            Weekly Progress Summary
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Synthesized overview of active check-in outcomes
          </p>
        </div>
        <div className="flex items-center gap-1.5 self-start sm:self-auto">
          <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">Trajectory:</span>
          <span className={`px-2.5 py-1 rounded-full text-xs font-semibold flex items-center gap-1 ${
            isImproving 
              ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300' 
              : isDeclining
                ? 'bg-rose-50 text-rose-700 dark:bg-rose-950/40 dark:text-rose-300'
                : 'bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-300'
          }`}>
            {isImproving ? (
              <TrendingUp className="w-3.5 h-3.5" />
            ) : isDeclining ? (
              <TrendingDown className="w-3.5 h-3.5" />
            ) : (
              <ArrowRight className="w-3.5 h-3.5" />
            )}
            {summary.trend}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed bg-slate-50/50 dark:bg-slate-800/20 p-4 rounded-xl border border-slate-100 dark:border-slate-800/40">
            {summary.text || "No summary available. Analyze a conversation to generate an overview."}
          </p>
        </div>

        <div className="space-y-4">
          {/* Achievements */}
          <div>
            <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400 flex items-center gap-1 uppercase tracking-wider mb-2">
              <Award className="w-4.5 h-4.5" />
              Achievements
            </span>
            {summary.achievements && summary.achievements.length > 0 ? (
              <ul className="space-y-1.5">
                {summary.achievements.map((item, idx) => (
                  <li key={idx} className="text-xs text-slate-700 dark:text-slate-300 flex items-start gap-1.5 leading-relaxed">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0 mt-1.5"></span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-xs text-slate-400 italic">No achievements recorded.</p>
            )}
          </div>

          {/* Setbacks */}
          <div>
            <span className="text-xs font-bold text-amber-700 dark:text-amber-400 flex items-center gap-1 uppercase tracking-wider mb-2">
              <AlertTriangle className="w-4.5 h-4.5" />
              Setbacks & Blockers
            </span>
            {summary.setbacks && summary.setbacks.length > 0 ? (
              <ul className="space-y-1.5">
                {summary.setbacks.map((item, idx) => (
                  <li key={idx} className="text-xs text-slate-700 dark:text-slate-300 flex items-start gap-1.5 leading-relaxed">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0 mt-1.5"></span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-xs text-slate-400 italic">No setbacks or blockers recorded.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
