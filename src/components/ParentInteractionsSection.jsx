import React from 'react';
import { MessageSquare, Plus, Minus, Users } from 'lucide-react';

export const ParentInteractionsSection = ({
  parentsSpokenCount,
  parentInteractionPurposes,
  parentInteractionSummary,
  onChangeParentsSpokenCount,
  onChangePurposes,
  onChangeSummary
}) => {
  const purposeList = [
    'Admission',
    'Child Progress',
    'Behaviour',
    'Health',
    'Fee',
    'General Support'
  ];

  const handlePurposeToggle = (purpose) => {
    let updated = [...parentInteractionPurposes];
    if (updated.includes(purpose)) {
      updated = updated.filter(p => p !== purpose);
    } else {
      updated.push(purpose);
    }
    onChangePurposes(updated);
  };

  const handleAddSummaryTemplate = (tag) => {
    const snippet = `${tag}: `;
    if (!parentInteractionSummary) {
      onChangeSummary(snippet);
    } else {
      onChangeSummary(`${parentInteractionSummary}\n${snippet}`);
    }
  };

  return (
    <div className="glass-card p-6 md:p-7 mb-6 border border-slate-200/80 dark:border-slate-800/80 shadow-lg rounded-3xl">
      <div className="flex items-center gap-3 mb-5 pb-3 border-b border-slate-200/60 dark:border-slate-800/60">
        <span className="text-2xl">6️⃣</span>
        <div>
          <h3 className="text-xl font-bold text-main tracking-tight flex items-center gap-2">
            PARENT INTERACTIONS <span className="text-xl">👨‍👩‍👧</span>
          </h3>
          <p className="text-xs text-muted">Log parent conversations, queries & admission updates</p>
        </div>
      </div>

      {/* Number of Parents Spoken To Counter */}
      <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/60">
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-muted">
            Number of Parents Spoken To:
          </label>
          <span className="text-xs text-subtle">Use buttons or type directly</span>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => onChangeParentsSpokenCount(Math.max(0, parentsSpokenCount - 1))}
            className="w-10 h-10 rounded-xl bg-slate-200 dark:bg-slate-700 flex items-center justify-center font-bold text-lg hover:bg-slate-300 btn-interactive"
          >
            <Minus className="w-4 h-4" />
          </button>

          <input
            type="number"
            min={0}
            value={parentsSpokenCount}
            onChange={(e) => onChangeParentsSpokenCount(parseInt(e.target.value) || 0)}
            className="w-20 text-center font-extrabold text-lg py-1.5"
          />

          <button
            type="button"
            onClick={() => onChangeParentsSpokenCount(parentsSpokenCount + 1)}
            className="w-10 h-10 rounded-xl bg-emerald-500 text-white flex items-center justify-center font-bold text-lg hover:bg-emerald-600 shadow-md shadow-emerald-500/20 btn-interactive"
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Purpose Reference List */}
      <div className="mb-6">
        <label className="block text-xs font-bold uppercase tracking-wider text-muted mb-2">
          Interaction Purpose Reference:
        </label>
        <div className="flex flex-wrap gap-2">
          {purposeList.map((purpose) => {
            return (
              <span
                key={purpose}
                className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-muted flex items-center gap-1.5"
              >
                · {purpose}
              </span>
            );
          })}
        </div>
      </div>

      {/* Summary */}
      <div>
        <label className="block text-xs font-bold uppercase tracking-wider text-muted mb-1.5 flex items-center gap-1.5">
          <MessageSquare className="w-4 h-4 text-emerald-500" /> Summary:
        </label>
        <textarea
          rows={4}
          value={parentInteractionSummary}
          onChange={(e) => onChangeSummary(e.target.value)}
          placeholder={`Nihit-child progress\nAnvay-Health\nNew Nursery Parent - Called by Neha maam...`}
          className="w-full text-sm font-medium leading-relaxed"
        />
      </div>

    </div>
  );
};
