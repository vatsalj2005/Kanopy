import React, { useMemo } from 'react';
import {
  Calendar,
  Building2,
  User,
  Trash2,
  Copy,
  Send,
  Sparkles,
  CheckCheck,
  Printer
} from 'lucide-react';

const HeaderBannerComponent = ({
  formData,
  onChange,
  onClearAll,
  onCopyReport,
  onSubmitEmail,
  onFillPresets,
  onPrint
}) => {
  // Memoize progress calculation
  const progress = useMemo(() => {
    let completed = 0;
    const total = 8;

    if (Object.values(formData.sopChecks || {}).some(Boolean)) completed++;
    if (formData.classesObserved || formData.strengthsObserved || Object.values(formData.observedAreas || {}).some(Boolean)) completed++;
    if (formData.childrenSupportedText || formData.childrenCalledText) completed++;
    if (formData.teachersMentored || formData.trainingTopics || Object.values(formData.trainingChecks || {}).some(Boolean)) completed++;
    if (formData.operationsWorkCompleted || Object.values(formData.operationsChecks || {}).some(Boolean)) completed++;
    if (formData.parentsSpokenCount > 0 || formData.parentInteractionSummary) completed++;
    if (formData.issuesList?.some(i => i.trim() !== '')) completed++;
    if (formData.tomorrowPlanList?.some(p => p.trim() !== '')) completed++;

    return Math.round((completed / total) * 100);
  }, [formData]);

  return (
    <div className="w-full glass-card p-6 md:p-8 mb-8 border border-emerald-500/20 shadow-xl rounded-3xl relative overflow-hidden">
      
      {/* Subtle Background Glow */}
      <div className="absolute -right-20 -top-20 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Top Banner Content */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="p-1.5 rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-bold text-sm">
              📋 Daily Log
            </span>
            <span className="text-xs text-muted font-medium">Kanopy Preschool Center</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-extrabold text-main tracking-tight">
            Center Head Daily Work Done Report
          </h2>
          <p className="text-sm text-muted mt-1">
            Fill out your daily activity logs easily. All inputs auto-save locally to your browser cache.
          </p>
        </div>

        {/* Action Buttons Group */}
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            onClick={onFillPresets}
            className="px-3.5 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-emerald-500/10 hover:text-emerald-600 dark:hover:text-emerald-400 text-muted text-xs font-bold btn-interactive flex items-center gap-1.5 border border-slate-200 dark:border-slate-700"
            title="Auto-fill routine daily checklist"
          >
            <CheckCheck className="w-4 h-4 text-emerald-500" /> Quick Preset Ticks
          </button>

          <button
            onClick={onClearAll}
            className="px-3.5 py-2.5 rounded-xl bg-red-500/10 text-red-600 dark:text-red-400 hover:bg-red-500/20 text-xs font-bold btn-interactive flex items-center gap-1.5"
            title="Clear form to start a new day"
          >
            <Trash2 className="w-4 h-4" /> Clear All Fields
          </button>

          <button
            onClick={onCopyReport}
            className="px-3.5 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-main hover:bg-slate-200 dark:hover:bg-slate-700 text-xs font-bold btn-interactive flex items-center gap-1.5 border border-slate-200 dark:border-slate-700"
            title="Copy exact report text to clipboard"
          >
            <Copy className="w-4 h-4 text-slate-500" /> Copy Text
          </button>

          <button
            onClick={onPrint}
            className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-muted hover:text-main hover:bg-slate-200 dark:hover:bg-slate-700 btn-interactive"
            title="Print / Save PDF"
          >
            <Printer className="w-4 h-4" />
          </button>

          <button
            onClick={onSubmitEmail}
            className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white font-extrabold text-sm shadow-lg btn-interactive flex items-center gap-2"
          >
            <Send className="w-4 h-4" /> Submit & Email Report
          </button>
        </div>
      </div>

      {/* Header Form Inputs (Date, Center, Head Name) */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-slate-200/60 dark:border-slate-800/60">
        
        {/* Date Field with Quick-Pick Button */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-muted mb-1.5 flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5 text-emerald-500" /> 📅 Date
          </label>
          <div className="flex gap-2">
            <input
              type="date"
              value={formData.date || new Date().toISOString().split('T')[0]}
              onChange={(e) => onChange('date', e.target.value)}
              className="flex-1 font-mono font-semibold"
            />
            <button
              type="button"
              onClick={() => onChange('date', new Date().toISOString().split('T')[0])}
              className="px-3 py-2 rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-500/20 text-xs font-bold btn-interactive"
              title="Set to today's date"
            >
              Today
            </button>
          </div>
        </div>

        {/* Center Field */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-muted mb-1.5 flex items-center gap-1.5">
            <Building2 className="w-3.5 h-3.5 text-emerald-500" /> 🏫 Center Name
          </label>
          <input
            type="text"
            value={formData.center || ''}
            onChange={(e) => onChange('center', e.target.value)}
            placeholder="e.g. Thubrahalli"
            className="font-semibold"
          />
        </div>

        {/* Center Head Name */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-muted mb-1.5 flex items-center gap-1.5">
            <User className="w-3.5 h-3.5 text-emerald-500" /> 🧑‍💼 Center Head
          </label>
          <input
            type="text"
            value={formData.centerHead || ''}
            onChange={(e) => onChange('centerHead', e.target.value)}
            placeholder="e.g. Sunaina Jain"
            className="font-semibold"
          />
        </div>

      </div>

      {/* Progress Bar Footer */}
      <div className="mt-6 pt-4 border-t border-slate-200/40 dark:border-slate-800/40 flex items-center gap-4">
        <div className="flex-1 bg-slate-200/60 dark:bg-slate-800 h-2.5 rounded-full overflow-hidden">
          <div
            className="bg-gradient-to-r from-emerald-500 to-teal-400 h-full rounded-full transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
        <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 whitespace-nowrap">
          {progress}% Completed ({Math.round((progress / 100) * 8)}/8 sections)
        </span>
      </div>

    </div>
  );
};

export const HeaderBanner = React.memo(HeaderBannerComponent);
