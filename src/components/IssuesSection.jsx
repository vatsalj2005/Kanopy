import React from 'react';
import { AlertTriangle, Plus, Trash2 } from 'lucide-react';

export const IssuesSection = ({ issuesList, onChangeIssues }) => {
  const handleUpdateItem = (index, value) => {
    const updated = [...issuesList];
    updated[index] = value;
    onChangeIssues(updated);
  };

  const handleAddItem = () => {
    onChangeIssues([...issuesList, '']);
  };

  const handleRemoveItem = (index) => {
    if (issuesList.length <= 1) {
      onChangeIssues(['']);
      return;
    }
    const updated = issuesList.filter((_, idx) => idx !== index);
    onChangeIssues(updated);
  };

  return (
    <div className="glass-card p-6 md:p-7 mb-6 border border-slate-200/80 dark:border-slate-800/80 shadow-lg rounded-3xl">
      <div className="flex items-center justify-between gap-3 mb-5 pb-3 border-b border-slate-200/60 dark:border-slate-800/60">
        <div className="flex items-center gap-3">
          <span className="text-2xl">7️⃣</span>
          <div>
            <h3 className="text-xl font-bold text-main tracking-tight flex items-center gap-2">
              ISSUES REQUIRING SUPPORT <span className="text-xl">🚨</span>
            </h3>
            <p className="text-xs text-muted">Escalate urgent maintenance, staffing or management issues</p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleAddItem}
          className="px-3 py-1.5 rounded-xl bg-red-500/10 text-red-600 dark:text-red-400 text-xs font-bold hover:bg-red-500/20 btn-interactive flex items-center gap-1"
        >
          <Plus className="w-4 h-4" /> Add Issue
        </button>
      </div>

      {/* Numbered List */}
      <div className="space-y-3">
        {issuesList.map((issue, idx) => (
          <div key={idx} className="flex items-center gap-3">
            <span className="w-8 h-8 rounded-xl bg-red-500/10 text-red-600 dark:text-red-400 font-extrabold text-sm flex items-center justify-center shrink-0">
              {idx + 1}.
            </span>
            <input
              type="text"
              value={issue}
              onChange={(e) => handleUpdateItem(idx, e.target.value)}
              placeholder={`Describe issue #${idx + 1} requiring head support...`}
              className="text-sm font-medium"
            />
            <button
              type="button"
              onClick={() => handleRemoveItem(idx)}
              className="p-2 rounded-xl text-subtle hover:text-red-500 hover:bg-red-500/10 btn-interactive transition-colors"
              title="Remove item"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
