import React from 'react';
import { FileText, MessageSquare, BrainCircuit, ShieldAlert, ClipboardCheck, Sparkles } from 'lucide-react';
import { DashboardStats as StatsType } from '../types';

interface DashboardStatsProps {
  stats: StatsType;
}

export default function DashboardStats({ stats }: DashboardStatsProps) {
  const cards = [
    {
      id: "stat-char-count",
      label: "Conversation Length",
      value: `${stats.charCount.toLocaleString()} chars`,
      desc: "Raw check-in volume",
      icon: FileText,
      color: "text-blue-600 bg-blue-50 dark:text-blue-400 dark:bg-blue-950/40 border-blue-100 dark:border-blue-900/20"
    },
    {
      id: "stat-msg-count",
      label: "Messages Processed",
      value: stats.msgCount,
      desc: "Turn-based structure",
      icon: MessageSquare,
      color: "text-indigo-600 bg-indigo-50 dark:text-indigo-400 dark:bg-indigo-950/40 border-indigo-100 dark:border-indigo-900/20"
    },
    {
      id: "stat-insights-extracted",
      label: "Insights Extracted",
      value: stats.insightsCount,
      desc: "Key health categories",
      icon: BrainCircuit,
      color: "text-emerald-600 bg-emerald-50 dark:text-emerald-400 dark:bg-emerald-950/40 border-emerald-100 dark:border-emerald-900/20"
    },
    {
      id: "stat-risks-found",
      label: "Risks Found",
      value: stats.risksCount,
      desc: "Attention or stress flags",
      icon: ShieldAlert,
      color: stats.risksCount > 0 
        ? "text-rose-600 bg-rose-50 dark:text-rose-400 dark:bg-rose-950/40 border-rose-100 dark:border-rose-900/20 animate-pulse"
        : "text-slate-600 bg-slate-50 dark:text-slate-400 dark:bg-slate-950/40 border-slate-100 dark:border-slate-900/20"
    },
    {
      id: "stat-coach-recs",
      label: "Coach Recommendations",
      value: stats.recsCount,
      desc: "Actionable responses",
      icon: ClipboardCheck,
      color: "text-amber-600 bg-amber-50 dark:text-amber-400 dark:bg-amber-950/40 border-amber-100 dark:border-amber-900/20"
    },
    {
      id: "stat-avg-confidence",
      label: "Confidence Average",
      value: `${stats.avgConfidence}%`,
      desc: "AI reliability score",
      icon: Sparkles,
      color: "text-purple-600 bg-purple-50 dark:text-purple-400 dark:bg-purple-950/40 border-purple-100 dark:border-purple-900/20"
    }
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-6">
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <div
            key={card.id}
            id={card.id}
            className={`border rounded-2xl p-4 bg-white/85 dark:bg-slate-900/85 backdrop-blur-md shadow-sm flex flex-col justify-between transition-all hover:shadow-md border-slate-200/80 dark:border-slate-800/80`}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 leading-tight">
                {card.label}
              </span>
              <div className={`p-1.5 rounded-lg border ${card.color}`}>
                <Icon className="w-4 h-4" />
              </div>
            </div>
            <div>
              <p className="text-xl font-bold text-slate-900 dark:text-white tracking-tight">
                {card.value}
              </p>
              <p className="text-[10px] text-slate-400 dark:text-slate-500 mt-0.5 font-medium">
                {card.desc}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
