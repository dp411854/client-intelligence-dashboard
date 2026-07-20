import React from 'react';
import { ShieldAlert, CheckSquare, Square, ThumbsUp, AlertCircle } from 'lucide-react';
import { KeyBarrier, PendingAction } from '../types';

interface BarriersAndActionsProps {
  barriers: KeyBarrier[];
  pendingActions: PendingAction[];
  onToggleAction: (actionId: string) => void;
}

export default function BarriersAndActions({ barriers, pendingActions, onToggleAction }: BarriersAndActionsProps) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
      {/* Key Barriers */}
      <div id="barriers-card" className="bg-white/85 dark:bg-slate-900/85 backdrop-blur-md rounded-2xl border border-slate-200/80 dark:border-slate-800/80 p-6 shadow-sm flex flex-col justify-between transition-all hover:shadow-md">
        <div>
          <div className="flex items-center gap-2 mb-4 border-b border-slate-100 dark:border-slate-800/60 pb-3">
            <div className="p-1.5 rounded-lg bg-rose-50 text-rose-600 dark:bg-rose-950/30 dark:text-rose-400">
              <ShieldAlert className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white leading-tight">
                Key Progress Barriers
              </h3>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                AI-identified friction points and blockers
              </p>
            </div>
          </div>

          {barriers && barriers.length > 0 ? (
            <div className="space-y-3">
              {barriers.map((barrier) => (
                <div
                  key={barrier.id}
                  className="flex items-start gap-3 p-3 rounded-xl bg-slate-50/50 dark:bg-slate-800/20 border border-slate-100 dark:border-slate-800/40 hover:bg-slate-50 dark:hover:bg-slate-800/60 transition-all"
                >
                  <span className="w-2 h-2 rounded-full bg-rose-500 shrink-0 mt-1.5"></span>
                  <div>
                    <p className="text-xs font-bold text-slate-800 dark:text-slate-200">
                      {barrier.text}
                    </p>
                    <span className="inline-block px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-[9px] font-semibold text-slate-500 dark:text-slate-400 mt-1">
                      Category: {barrier.category || "General"}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-6 text-center">
              <ThumbsUp className="w-8 h-8 text-emerald-500 mx-auto mb-2" />
              <p className="text-xs text-slate-500 dark:text-slate-400">
                No major progression barriers identified. Great job!
              </p>
            </div>
          )}
        </div>

        <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800/60 flex items-center gap-1.5 text-[10px] text-slate-400">
          <AlertCircle className="w-3.5 h-3.5" />
          <span>Friction points can be customized in the Human Review panel</span>
        </div>
      </div>

      {/* Pending Actions Checklist */}
      <div id="pending-actions-card" className="bg-white/85 dark:bg-slate-900/85 backdrop-blur-md rounded-2xl border border-slate-200/80 dark:border-slate-800/80 p-6 shadow-sm flex flex-col justify-between transition-all hover:shadow-md">
        <div>
          <div className="flex items-center gap-2 mb-4 border-b border-slate-100 dark:border-slate-800/60 pb-3">
            <div className="p-1.5 rounded-lg bg-emerald-50 text-emerald-600 dark:bg-emerald-950/30 dark:text-emerald-400">
              <CheckSquare className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white leading-tight">
                Pending Actions & Habits
              </h3>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                Client task list for the upcoming weekly period
              </p>
            </div>
          </div>

          {pendingActions && pendingActions.length > 0 ? (
            <div className="space-y-2">
              {pendingActions.map((action) => (
                <button
                  key={action.id}
                  id={`action-item-${action.id}`}
                  type="button"
                  onClick={() => onToggleAction(action.id)}
                  className={`w-full text-left flex items-start gap-3 p-3 rounded-xl border transition-all ${
                    action.completed
                      ? 'bg-emerald-50/20 border-emerald-100/55 dark:bg-emerald-950/10 dark:border-emerald-900/20 opacity-75'
                      : 'bg-slate-50/50 border-slate-150 hover:bg-slate-50 dark:bg-slate-800/20 dark:border-slate-800/40 hover:border-slate-300 dark:hover:border-slate-700'
                  }`}
                >
                  <div className="mt-0.5 shrink-0">
                    {action.completed ? (
                      <CheckSquare className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                    ) : (
                      <Square className="w-4 h-4 text-slate-400 hover:text-slate-500" />
                    )}
                  </div>
                  <div>
                    <p className={`text-xs font-semibold ${
                      action.completed 
                        ? 'line-through text-slate-400 dark:text-slate-500' 
                        : 'text-slate-800 dark:text-slate-200'
                    }`}>
                      {action.text}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          ) : (
            <p className="text-xs text-slate-400 italic p-6 text-center">No pending actions generated.</p>
          )}
        </div>

        <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800/60 flex justify-between items-center text-[10px] text-slate-400">
          <span>Click checkboxes to mark as completed</span>
          <span className="font-semibold text-indigo-600 dark:text-indigo-400">
            {pendingActions.filter(a => a.completed).length}/{pendingActions.length} Completed
          </span>
        </div>
      </div>
    </div>
  );
}
