import React from 'react';
import { CheckSquare, Square, FileText, CheckCircle2, XCircle } from 'lucide-react';

export const SopSection = ({ sopChecks, sopObservations, onChangeSopCheck, onChangeObservations }) => {
  const sopList = [
    { key: 'arrival', label: 'Arrival & Dispersal SOP' },
    { key: 'hygiene', label: 'Hygiene & Washroom Check' },
    { key: 'classroomSetup', label: 'Classroom Setup & Prepared Environment' },
    { key: 'safety', label: 'Safety & Security Check' },
    { key: 'meal', label: 'Meal/Snack SOP' },
    { key: 'illumine', label: 'Illumine/App Documentation' },
    { key: 'cleaning', label: 'Cleaning & Sanitization' },
    { key: 'parentComm', label: 'Parent Communication Follow-up' }
  ];

  const handleSelectAll = (status) => {
    sopList.forEach(item => onChangeSopCheck(item.key, status));
  };

  return (
    <div className="glass-card p-6 md:p-7 mb-6 border border-slate-200/80 dark:border-slate-800/80 shadow-lg rounded-3xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5 pb-3 border-b border-slate-200/60 dark:border-slate-800/60">
        <div className="flex items-center gap-3">
          <span className="text-2xl">1️⃣</span>
          <div>
            <h3 className="text-xl font-bold text-main tracking-tight">SOP & QUALITY CHECKS</h3>
            <p className="text-xs text-muted">Daily operational compliance & safety standards</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => handleSelectAll(true)}
            className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-500/20 btn-interactive"
          >
            Check All
          </button>
          <button
            type="button"
            onClick={() => handleSelectAll(false)}
            className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-slate-200 dark:bg-slate-800 text-muted hover:text-main btn-interactive"
          >
            Uncheck All
          </button>
        </div>
      </div>

      {/* Toggle Buttons Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
        {sopList.map((item) => {
          const isChecked = Boolean(sopChecks[item.key]);
          return (
            <button
              key={item.key}
              type="button"
              onClick={() => onChangeSopCheck(item.key, !isChecked)}
              className={`p-3.5 rounded-2xl border text-left flex items-center justify-between gap-3 transition-all btn-interactive ${
                isChecked
                  ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-900 dark:text-emerald-200 font-bold shadow-sm'
                  : 'bg-slate-50 dark:bg-slate-800/50 border-slate-200 dark:border-slate-700/60 text-slate-600 dark:text-slate-400 hover:border-slate-300'
              }`}
            >
              <span className="text-sm leading-snug">{item.label}</span>
              <span className="text-xl shrink-0">
                {isChecked ? '✅' : '☐'}
              </span>
            </button>
          );
        })}
      </div>

      {/* Observations Text Area */}
      <div>
        <label className="block text-xs font-bold uppercase tracking-wider text-muted mb-2 flex items-center gap-1.5">
          <FileText className="w-4 h-4 text-emerald-500" /> Observations:
        </label>
        <textarea
          rows={3}
          value={sopObservations}
          onChange={(e) => onChangeObservations(e.target.value)}
          placeholder="Enter SOP observations or notes (leave empty for default ---)..."
          className="w-full text-sm resize-y"
        />
      </div>
    </div>
  );
};
