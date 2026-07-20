import React, { useState, useEffect } from 'react';
import { 
  Sparkles, Search, Filter, AlertTriangle, ShieldCheck, 
  Trash2, BrainCircuit, HeartPulse, HelpCircle, ArrowUpRight,
  Sun, Moon
} from 'lucide-react';
import { ClientIntelligence, CategoryDetail } from './types';
import { defaultClientIntelligence } from './data/defaultData';
import ConversationInput from './components/ConversationInput';
import DashboardStats from './components/DashboardStats';
import ClientSummary from './components/ClientSummary';
import MetricCards from './components/MetricCards';
import DashboardCharts from './components/DashboardCharts';
import BarriersAndActions from './components/BarriersAndActions';
import RisksAndRecs from './components/RisksAndRecs';
import HumanReviewPanel from './components/HumanReviewPanel';

export default function App() {
  const [data, setData] = useState<ClientIntelligence>(defaultClientIntelligence);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [loadingPhase, setLoadingPhase] = useState<string>('');
  const [error, setError] = useState<string | null>(null);

  // Dark Mode State
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('darkMode');
      if (saved !== null) {
        return saved === 'true';
      }
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    return false;
  });

  // Dark Mode Side Effect
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const toggleDarkMode = () => {
    setDarkMode(prev => {
      const newVal = !prev;
      localStorage.setItem('darkMode', String(newVal));
      return newVal;
    });
  };

  // Search & Filter State
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [activeFilter, setActiveFilter] = useState<string>('all');

  const handleAnalyze = async (conversationText: string) => {
    setIsLoading(true);
    setError(null);
    setLoadingPhase('Connecting to analyzer engine...');

    const timer1 = setTimeout(() => setLoadingPhase('Parsing transcript structure...'), 800);
    const timer2 = setTimeout(() => setLoadingPhase('Extracting physical health markers & nutrition logs...'), 2000);
    const timer3 = setTimeout(() => setLoadingPhase('Evaluating stress levels, moods, and risk severity...'), 3500);
    const timer4 = setTimeout(() => setLoadingPhase('Synthesizing professional coaching guidelines...'), 5000);

    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ conversationText }),
      });

      if (!response.ok) {
        const errData = await response.json();
        throw new Error(errData.error || 'Server error occurred during transcript analysis.');
      }

      const parsedData = await response.json();
      setData(parsedData);
      setLoadingPhase('');
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'An unexpected error occurred. Verify that GEMINI_API_KEY is configured correctly.');
    } finally {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
      clearTimeout(timer4);
      setIsLoading(false);
    }
  };

  const handleUpdateData = (newData: ClientIntelligence) => {
    setData(newData);
  };

  const handleReset = () => {
    setData(defaultClientIntelligence);
    setSearchTerm('');
    setActiveFilter('all');
    setError(null);
  };

  const handleToggleAction = (actionId: string) => {
    const updatedActions = data.pendingActions.map(act => {
      if (act.id === actionId) {
        return { ...act, completed: !act.completed };
      }
      return act;
    });
    setData({
      ...data,
      pendingActions: updatedActions
    });
  };

  // Advanced dynamic search & filter resolver
  const getFilteredData = (): ClientIntelligence => {
    let filteredRisks = [...data.risks];
    let filteredRecs = [...data.recommendations];

    // Filter by quick filter category selector
    if (activeFilter !== 'all') {
      if (activeFilter === 'risk') {
        filteredRisks = data.risks.filter(r => r.severity === 'Critical' || r.severity === 'High');
      } else if (activeFilter === 'nutrition') {
        filteredRisks = data.risks.filter(r => r.category.toLowerCase().includes('nutrition'));
        filteredRecs = data.recommendations.filter(r => r.recommendation.toLowerCase().includes('nutrition') || r.recommendation.toLowerCase().includes('diet') || r.recommendation.toLowerCase().includes('hydration') || r.recommendation.toLowerCase().includes('calorie'));
      } else if (activeFilter === 'exercise') {
        filteredRisks = data.risks.filter(r => r.category.toLowerCase().includes('exercise') || r.category.toLowerCase().includes('workout'));
        filteredRecs = data.recommendations.filter(r => r.recommendation.toLowerCase().includes('workout') || r.recommendation.toLowerCase().includes('exercise') || r.recommendation.toLowerCase().includes('step') || r.recommendation.toLowerCase().includes('training'));
      } else if (activeFilter === 'sleep') {
        filteredRisks = data.risks.filter(r => r.category.toLowerCase().includes('sleep') || r.category.toLowerCase().includes('recovery'));
        filteredRecs = data.recommendations.filter(r => r.recommendation.toLowerCase().includes('sleep') || r.recommendation.toLowerCase().includes('rest') || r.recommendation.toLowerCase().includes('recovery'));
      } else if (activeFilter === 'symptoms') {
        filteredRisks = data.risks.filter(r => r.category.toLowerCase().includes('symptom') || r.category.toLowerCase().includes('headache') || r.category.toLowerCase().includes('pain') || r.category.toLowerCase().includes('stress'));
      } else if (activeFilter === 'recs') {
        filteredRisks = []; // hide risks, focus strictly on recs
      } else if (activeFilter === 'evidence') {
        filteredRisks = data.risks.filter(r => r.evidence.trim() !== '');
      } else if (activeFilter === 'confidence') {
        filteredRisks = data.risks.filter(r => r.severity === 'Critical');
      }
    }

    // Apply Search Term Filter on top
    if (searchTerm.trim() !== '') {
      const term = searchTerm.toLowerCase();
      filteredRisks = filteredRisks.filter(r => 
        r.title.toLowerCase().includes(term) || 
        r.evidence.toLowerCase().includes(term) || 
        r.category.toLowerCase().includes(term)
      );
      filteredRecs = filteredRecs.filter(r => 
        r.recommendation.toLowerCase().includes(term) || 
        r.reasoning.toLowerCase().includes(term)
      );
    }

    return {
      ...data,
      risks: filteredRisks,
      recommendations: filteredRecs
    };
  };

  const filteredData = getFilteredData();

  return (
    <div className={`min-h-screen ${darkMode ? 'dark bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-800'} antialiased selection:bg-indigo-100 selection:text-indigo-900 pb-12 print:bg-white print:pb-0 transition-colors duration-200`}>
      
      {/* Printable Clinic report cover header */}
      <div className="hidden print:block p-8 border-b-2 border-slate-900 mb-6">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 uppercase">
              Clinical Client Intelligence Report
            </h1>
            <p className="text-xs text-slate-500 font-semibold">
              EXTRACTED VIA HEALTH COACH TELEMETRY DEEP ANALYSIS
            </p>
          </div>
          <div className="text-right text-xs text-slate-500">
            <p>Generated At: {new Date().toLocaleDateString()}</p>
            <p>Average AI Confidence: {data.stats.avgConfidence}%</p>
          </div>
        </div>
      </div>

      {/* Main interactive header */}
      <header className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800/80 sticky top-0 z-40 px-6 py-4 print:hidden">
        <div className="max-w-[1700px] mx-auto flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-indigo-600 rounded-xl shadow-md shadow-indigo-600/10">
              <BrainCircuit className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-slate-900 dark:text-white tracking-tight">
                Client Intelligence Dashboard
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              id="dark-mode-toggle"
              type="button"
              onClick={toggleDarkMode}
              className="p-2 bg-slate-50 hover:bg-slate-100 dark:bg-slate-800 dark:hover:bg-slate-700/80 border border-slate-200/60 dark:border-slate-800 rounded-xl transition-all text-slate-500 dark:text-slate-300 flex items-center justify-center cursor-pointer"
              aria-label="Toggle dark mode"
              title={darkMode ? "Switch to light mode" : "Switch to dark mode"}
            >
              {darkMode ? <Sun className="w-4 h-4 text-amber-500" /> : <Moon className="w-4 h-4 text-slate-500" />}
            </button>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
              <span className="text-xs text-slate-500 dark:text-slate-400 font-bold uppercase tracking-wider">
                Health Analyst Engine: Active
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* Primary responsive 3-column workspace */}
      <main className="max-w-[1700px] mx-auto px-4 sm:px-6 py-6 print:p-0">
        
        {error && (
          <div className="mb-6 p-4 bg-rose-50 border border-rose-200 rounded-2xl flex items-start gap-3 print:hidden">
            <AlertTriangle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
            <div>
              <h4 className="text-sm font-bold text-rose-900">Analysis Pipeline Failure</h4>
              <p className="text-xs text-rose-700 mt-1 leading-relaxed">{error}</p>
              <p className="text-[11px] text-slate-500 mt-2 font-semibold">
                Tip: Ensure you have saved your GEMINI_API_KEY inside the Secrets/Settings panel in AI Studio.
              </p>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* LEFT COLUMN: Conversation Input */}
          <div className="lg:col-span-3 h-auto lg:sticky lg:top-24 print:hidden">
            <ConversationInput 
              onAnalyze={handleAnalyze} 
              isLoading={isLoading} 
              loadingPhase={loadingPhase} 
            />
          </div>

          {/* CENTER COLUMN: Generated Client Intelligence */}
          <div className="lg:col-span-6 space-y-6">
            
            {/* Search & Filter Toolbar */}
            <div className="bg-white/85 backdrop-blur-md rounded-2xl border border-slate-200/85 p-4 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4 print:hidden">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  id="dashboard-search"
                  type="text"
                  placeholder="Search extracted evidence or coach actions (e.g. pizza, sleep)..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 text-xs bg-slate-50 border border-slate-150 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/10 focus:border-indigo-500/80 text-slate-800 placeholder-slate-400 font-medium"
                />
              </div>

              {/* Filtering selector chips */}
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0">
                <span className="text-[11px] font-bold text-slate-400 uppercase flex items-center gap-1 shrink-0">
                  <Filter className="w-3 h-3" />
                  Filter:
                </span>
                {[
                  { id: 'all', label: 'All' },
                  { id: 'risk', label: 'Risks' },
                  { id: 'nutrition', label: 'Nutrition' },
                  { id: 'exercise', label: 'Exercise' },
                  { id: 'sleep', label: 'Sleep' },
                  { id: 'stress', label: 'Symptoms' },
                  { id: 'recs', label: 'Recommendations' },
                ].map(chip => (
                  <button
                    key={chip.id}
                    id={`filter-chip-${chip.id}`}
                    type="button"
                    onClick={() => setActiveFilter(chip.id)}
                    className={`px-2.5 py-1 rounded-lg text-[10px] font-bold transition-all shrink-0 ${
                      activeFilter === chip.id
                        ? 'bg-indigo-600 text-white shadow-sm'
                        : 'bg-slate-50 border border-slate-150 text-slate-500 hover:text-slate-800 hover:bg-slate-100'
                    }`}
                  >
                    {chip.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Dashboard Statistics row */}
            <DashboardStats stats={filteredData.stats} />

            {/* Weekly Summary overview */}
            <ClientSummary summary={filteredData.weeklySummary} />

            {/* Health Category Metric Cards */}
            <MetricCards data={filteredData} />

            {/* Timelines and visualizations */}
            <div className="print:break-inside-avoid">
              <DashboardCharts chartData={filteredData.chartData} />
            </div>

            {/* Barriers and checklist */}
            <div className="print:break-inside-avoid">
              <BarriersAndActions 
                barriers={filteredData.barriers} 
                pendingActions={filteredData.pendingActions} 
                onToggleAction={handleToggleAction} 
              />
            </div>

            {/* Critical Risks & Coach Recommendations */}
            <div className="print:break-inside-avoid">
              <RisksAndRecs 
                risks={filteredData.risks} 
                recommendations={filteredData.recommendations} 
              />
            </div>

          </div>

          {/* RIGHT COLUMN: Human Review Controls */}
          <div className="lg:col-span-3 lg:sticky lg:top-24 print:hidden">
            <HumanReviewPanel 
              data={data} 
              onUpdateData={handleUpdateData} 
              onReset={handleReset} 
            />
          </div>

        </div>
      </main>

      {/* Footer / Credits */}
      <footer className="mt-12 text-center text-slate-400 text-[11px] font-medium leading-loose border-t border-slate-150 pt-6 max-w-lg mx-auto print:hidden">
        © 2026 Dwarika Nath Pandey All Rights Reserved
      </footer>
    </div>
  );
}
