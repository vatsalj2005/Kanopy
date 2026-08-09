import React from 'react';
import { Target, Plus, Trash2, CheckCircle } from 'lucide-react';

export const TomorrowPlanSection = ({ tomorrowPlanList, onChangeTomorrowPlan }) => {
  const handleUpdatePlan = (index, value) => {
    const updated = [...tomorrowPlanList];
    updated[index] = value;
    onChangeTomorrowPlan(updated);
  };

  const handleAddPlan = () => {
    onChangeTomorrowPlan([...tomorrowPlanList, '']);
  };

  const handleRemovePlan = (index) => {
    if (tomorrowPlanList.length <= 1) {
      onChangeTomorrowPlan(['']);
      return;
    }
    const updated = tomorrowPlanList.filter((_, idx) => idx !== index);
    onChangeTomorrowPlan(updated);
  };

  const suggestions = [
    'Discussed with teachers',
    'Montessori materials review',
    'Parent inquiry callbacks',
    'Classroom safety walkaround',
    'Curriculum planning sync'
  ];

  const handleAddSuggestion = (sug) => {
    // Fill empty line if available, or add new line
    const emptyIdx = tomorrowPlanList.findIndex(p => !p.trim());
    if (emptyIdx !== -1) {
      handleUpdatePlan(emptyIdx, sug);
    } else {
      onChangeTomorrowPlan([...tomorrowPlanList, sug]);
    }
  };

  return (
    <div className="glass-card p-6 md:p-7 mb-6 border border-slate-200/80 dark:border-slate-800/80 shadow-lg rounded-3xl">
      
      <div className="flex items-center justify-between gap-3 mb-5 pb-3 border-b border-slate-200/60 dark:border-slate-800/60">
        <div className="flex items-center gap-3">
          <span className="text-2xl">8️⃣</span>
          <div>
            <h3 className="text-xl font-bold text-main tracking-tight flex items-center gap-2">
              PLAN FOR TOMORROW <span className="text-xl">🎯</span>
            </h3>
            <p className="text-xs text-muted">Set priorities & action points for the next school day</p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleAddPlan}
          className="px-3 py-1.5 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-xs font-bold hover:bg-emerald-500/20 btn-interactive flex items-center gap-1"
        >
          <Plus className="w-4 h-4" /> Add Plan Item
        </button>
      </div>

      {/* Quick Suggestions */}
      <div className="mb-4">
        <label className="block text-xs font-bold uppercase tracking-wider text-muted mb-2">
          Quick Priority Suggestions:
        </label>
        <div className="flex flex-wrap gap-2">
          {suggestions.map((sug) => (
            <button
              key={sug}
              type="button"
              onClick={() => handleAddSuggestion(sug)}
              className="px-3 py-1 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-emerald-500/10 hover:text-emerald-600 dark:hover:text-emerald-400 text-xs font-semibold text-muted btn-interactive"
            >
              + {sug}
            </button>
          ))}
        </div>
      </div>

      {/* Plan List Inputs */}
      <div className="space-y-3 mb-6">
        {tomorrowPlanList.map((plan, idx) => (
          <div key={idx} className="flex items-center gap-3">
            <span className="text-lg text-emerald-500 font-bold shrink-0">·</span>
            <input
              type="text"
              value={plan}
              onChange={(e) => handleUpdatePlan(idx, e.target.value)}
              placeholder={`Priority #${idx + 1}...`}
              className="text-sm font-medium"
            />
            <button
              type="button"
              onClick={() => handleRemovePlan(idx)}
              className="p-2 rounded-xl text-subtle hover:text-red-500 hover:bg-red-500/10 btn-interactive transition-colors"
              title="Remove plan item"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>

      {/* End of Report Badge */}
      <div className="pt-4 border-t border-slate-200/60 dark:border-slate-800/60 flex items-center justify-between">
        <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 font-bold text-base">
          <CheckCircle className="w-5 h-5 text-emerald-500" />
          <span>End of Report</span>
          <span className="text-lg">✅</span>
        </div>
        <span className="text-xs text-subtle font-medium">Ready to email to yourself</span>
      </div>

    </div>
  );
};
