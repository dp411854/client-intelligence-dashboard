import React, { useState } from 'react';
import { 
  ResponsiveContainer, AreaChart, Area, XAxis, YAxis, 
  CartesianGrid, Tooltip, BarChart, Bar, LineChart, Line, Legend 
} from 'recharts';
import { Apple, Dumbbell, Moon, Droplets, TrendingUp } from 'lucide-react';
import { ChartData } from '../types';

interface DashboardChartsProps {
  chartData: ChartData;
}

export default function DashboardCharts({ chartData }: DashboardChartsProps) {
  const [activeTab, setActiveTab] = useState<'nutrition' | 'exercise' | 'sleep' | 'water_stress'>('nutrition');

  // Safely grab trends or fallbacks
  const nutritionTrend = chartData?.nutritionTrend || [];
  const exerciseTrend = chartData?.exerciseTrend || [];
  const sleepTrend = chartData?.sleepTrend || [];
  
  // Combine water and stress for a combined recovery timeline view
  const combinedWaterStress = (chartData?.waterTrend || []).map((wt, i) => {
    const st = chartData?.stressTrend?.[i];
    return {
      day: wt.day,
      liters: wt.liters,
      stressLevel: st ? st.stressLevel : 5
    };
  });

  const tabs = [
    { id: 'nutrition', label: 'Nutrition Adherence', icon: Apple, color: 'border-emerald-500 text-emerald-600' },
    { id: 'exercise', label: 'Steps & Exercise', icon: Dumbbell, color: 'border-blue-500 text-blue-600' },
    { id: 'sleep', label: 'Sleep & Recovery', icon: Moon, color: 'border-indigo-500 text-indigo-600' },
    { id: 'water_stress', label: 'Hydration & Stress', icon: Droplets, color: 'border-cyan-500 text-cyan-600' },
  ] as const;

  return (
    <div className="bg-white/85 dark:bg-slate-900/85 backdrop-blur-md rounded-2xl border border-slate-200/80 dark:border-slate-800/80 p-6 shadow-sm mb-6 transition-all hover:shadow-md">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800/60 pb-3 mb-4">
        <div>
          <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
            <TrendingUp className="w-5 h-5 text-indigo-500" />
            7-Day Client Health Timelines
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Chronological trend mapping synthesized from transcript analysis
          </p>
        </div>

        {/* Tab selection */}
        <div className="flex flex-wrap gap-1 bg-slate-50 dark:bg-slate-800/60 p-1 rounded-xl border border-slate-150">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                id={`chart-tab-${tab.id}`}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  isActive
                    ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm border border-slate-200/60'
                    : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="h-[280px] w-full">
        {activeTab === 'nutrition' && (
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={nutritionTrend} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="colorNutrition" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.25}/>
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0.01}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis dataKey="day" stroke="#94a3b8" fontSize={10} tickLine={false} axisLine={false} />
              <YAxis domain={[0, 100]} stroke="#94a3b8" fontSize={10} tickLine={false} axisLine={false} unit="%" />
              <Tooltip 
                contentStyle={{ borderRadius: '12px', border: '1px solid #e2e8f0', fontSize: '11px' }}
                formatter={(val) => [`${val}%`, 'Daily Adherence']}
              />
              <Area type="monotone" dataKey="adherence" stroke="#10b981" strokeWidth={2.5} fillOpacity={1} fill="url(#colorNutrition)" />
            </AreaChart>
          </ResponsiveContainer>
        )}

        {activeTab === 'exercise' && (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={exerciseTrend} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis dataKey="day" stroke="#94a3b8" fontSize={10} tickLine={false} axisLine={false} />
              <YAxis stroke="#94a3b8" fontSize={10} tickLine={false} axisLine={false} />
              <Tooltip
                contentStyle={{ borderRadius: '12px', border: '1px solid #e2e8f0', fontSize: '11px' }}
                formatter={(val, name) => [
                  name === 'steps' ? `${val?.toLocaleString()} steps` : val === 1 ? 'Yes' : 'No',
                  name === 'steps' ? 'Daily Steps' : 'Workout Completed'
                ]}
              />
              <Legend verticalAlign="top" height={36} iconSize={10} wrapperStyle={{ fontSize: '11px' }} />
              <Bar dataKey="steps" fill="#3b82f6" radius={[4, 4, 0, 0]} name="Steps Activity" />
              {/* Overlay workout completion marker as separate line or visual */}
              <Bar dataKey="workouts" fill="#f59e0b" name="Workout Done (Yes/No)" radius={[4, 4, 0, 0]} maxBarSize={15} />
            </BarChart>
          </ResponsiveContainer>
        )}

        {activeTab === 'sleep' && (
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={sleepTrend} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis dataKey="day" stroke="#94a3b8" fontSize={10} tickLine={false} axisLine={false} />
              <YAxis stroke="#94a3b8" fontSize={10} tickLine={false} axisLine={false} />
              <Tooltip 
                contentStyle={{ borderRadius: '12px', border: '1px solid #e2e8f0', fontSize: '11px' }}
              />
              <Legend verticalAlign="top" height={36} iconSize={10} wrapperStyle={{ fontSize: '11px' }} />
              <Line type="monotone" dataKey="hours" stroke="#6366f1" strokeWidth={2.5} name="Sleep Duration (Hrs)" activeDot={{ r: 6 }} />
              <Line type="monotone" dataKey="quality" stroke="#a855f7" strokeWidth={2} name="Sleep Quality (1-10)" />
            </LineChart>
          </ResponsiveContainer>
        )}

        {activeTab === 'water_stress' && (
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={combinedWaterStress} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis dataKey="day" stroke="#94a3b8" fontSize={10} tickLine={false} axisLine={false} />
              <YAxis stroke="#94a3b8" fontSize={10} tickLine={false} axisLine={false} />
              <Tooltip 
                contentStyle={{ borderRadius: '12px', border: '1px solid #e2e8f0', fontSize: '11px' }}
                formatter={(val, name) => [
                  name === 'liters' ? `${val} L` : `${val}/10`,
                  name === 'liters' ? 'Water Intake' : 'Stress Scale'
                ]}
              />
              <Legend verticalAlign="top" height={36} iconSize={10} wrapperStyle={{ fontSize: '11px' }} />
              <Line type="monotone" dataKey="liters" stroke="#06b6d4" strokeWidth={2.5} name="Hydration (Liters)" />
              <Line type="monotone" dataKey="stressLevel" stroke="#ef4444" strokeWidth={2.5} name="Stress Intensity (1-10)" />
            </LineChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
}
