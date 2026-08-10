import React from 'react';
import { X } from 'lucide-react';

export const ClassroomObsSection = ({
  classesObserved,
  observedAreas,
  strengthsObserved,
  areasForImprovement,
  onChangeClassesObserved,
  onChangeObservedArea,
  onChangeStrengths,
  onChangeAreasForImprovement
}) => {
  const classOptions = [
    { key: 'playgroupSeedling', label: 'Playgroup Seedling' },
    { key: 'playgroupSapling', label: 'Playgroup Sapling' },
    { key: 'nursery1', label: 'Nursery 1' },
    { key: 'nursery2', label: 'Nursery 2' },
    { key: 'kg1', label: 'Kindergarten 1' },
    { key: 'kg2', label: 'Kindergarten 2' }
  ];

  const observedAreasList = [
    { key: 'lessonPlanning', label: 'Lesson Planning' },
    { key: 'teacherPresentation', label: 'Teacher Presentation' },
    { key: 'childEngagement', label: 'Child Engagement' },
    { key: 'classroomManagement', label: 'Classroom Management' },
    { key: 'montessoriMaterials', label: 'Use of TLM/Montessori Materials' },
    { key: 'learningEnv', label: 'Learning Environment' },
    { key: 'transitionMgmt', label: 'Transition Management' },
    { key: 'circleTime', label: 'Circle Time' },
    { key: 'activityExec', label: 'Activity Execution' }
  ];

  const quickStrengthSuggestions = [
    'Circle Time', 'Activity Execution', 'Child Engagement', 'Teacher Presentation', 'Montessori TLM'
  ];

  const quickImprovementSuggestions = [
    'Child Engagement', 'Use of TLM', 'Learning Environment', 'Classroom Management', 'Transition Time'
  ];

  // Parse selected classes from string (comma-separated)
  const selectedClasses = classesObserved 
    ? classesObserved.split(',').map(c => c.trim()).filter(c => c)
    : [];

  // Toggle class selection
  const toggleClass = (className) => {
    if (selectedClasses.includes(className)) {
      const updated = selectedClasses.filter(c => c !== className).join(', ');
      onChangeClassesObserved(updated);
    } else {
      const updated = selectedClasses.length > 0 
        ? `${classesObserved}, ${className}`
        : className;
      onChangeClassesObserved(updated);
    }
  };

  const appendSuggestion = (currentVal, suggestion, updateFn) => {
    if (!currentVal) {
      updateFn(suggestion.toLowerCase());
    } else if (!currentVal.toLowerCase().includes(suggestion.toLowerCase())) {
      updateFn(`${currentVal}, ${suggestion.toLowerCase()}`);
    }
  };

  return (
    <div className="glass-card p-6 md:p-7 mb-6 border border-slate-200/80 dark:border-slate-800/80 shadow-lg rounded-3xl">
      
      {/* Title Header */}
      <div className="flex items-center gap-3 mb-5 pb-3 border-b border-slate-200/60 dark:border-slate-800/60">
        <span className="text-2xl">2️⃣</span>
        <div>
          <h3 className="text-xl font-bold text-main tracking-tight flex items-center gap-2">
            CLASSROOM OBSERVATIONS <span className="text-xl">👀</span>
          </h3>
          <p className="text-xs text-muted">Monitor teaching quality, child engagement & classroom dynamics</p>
        </div>
      </div>

      {/* Classes Observed - Multi-select */}
      <div className="mb-6">
        <label className="block text-xs font-bold uppercase tracking-wider text-muted mb-2.5">
          Classes Invigilated (Select multiple classes - you can observe more than one class per day):
        </label>
        <div className="space-y-3">
          {/* Selected Classes Display */}
          {selectedClasses.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-3">
              {selectedClasses.map((cls) => (
                <div
                  key={cls}
                  className="px-3 py-2 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-700 dark:text-emerald-200 text-xs font-bold flex items-center gap-2"
                >
                  {cls}
                  <button
                    type="button"
                    onClick={() => toggleClass(cls)}
                    className="hover:text-emerald-900 dark:hover:text-emerald-100 transition-colors"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          )}
          
          {/* Class Selection Buttons */}
          <div className="flex flex-wrap gap-2">
            {classOptions.map((cls) => {
              const isSelected = selectedClasses.includes(cls.label);
              return (
                <button
                  key={cls.key}
                  type="button"
                  onClick={() => toggleClass(cls.label)}
                  className={`px-3.5 py-2.5 rounded-xl border text-xs font-bold btn-interactive transition-all ${
                    isSelected
                      ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-700 dark:text-emerald-200'
                      : 'bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-muted hover:bg-emerald-500/10 hover:text-emerald-600 dark:hover:text-emerald-400'
                  }`}
                >
                  {isSelected ? '✔ ' : '+ '} {cls.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Observed Areas Buttons */}
      <div className="mb-6">
        <label className="block text-xs font-bold uppercase tracking-wider text-muted mb-2">
          Observed Areas (Tap to toggle inclusion ✔):
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
          {observedAreasList.map((item) => {
            const isChecked = Boolean(observedAreas[item.key]);
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => onChangeObservedArea(item.key, !isChecked)}
                className={`px-3.5 py-2.5 rounded-xl border text-left text-xs font-bold flex items-center justify-between gap-2 btn-interactive transition-all ${
                  isChecked
                    ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-800 dark:text-emerald-200'
                    : 'bg-slate-50 dark:bg-slate-800/40 border-slate-200 dark:border-slate-700 text-muted'
                }`}
              >
                <span>{item.label}</span>
                <span className="text-sm font-bold">{isChecked ? '✔' : '☐'}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Strengths Observed */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-muted mb-1.5">
            Strengths Observed:
          </label>
          <div className="flex flex-wrap gap-1.5 mb-2">
            {quickStrengthSuggestions.map((sug) => (
              <button
                key={sug}
                type="button"
                onClick={() => appendSuggestion(strengthsObserved, sug, onChangeStrengths)}
                className="px-2.5 py-1 rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-[11px] font-semibold hover:bg-emerald-500/20 btn-interactive"
              >
                + {sug}
              </button>
            ))}
          </div>
          <input
            type="text"
            value={strengthsObserved}
            onChange={(e) => onChangeStrengths(e.target.value)}
            placeholder="e.g. circle time, activity execution..."
            className="text-sm"
          />
        </div>

        {/* Areas for Improvement */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-muted mb-1.5">
            Areas for Improvement Shared:
          </label>
          <div className="flex flex-wrap gap-1.5 mb-2">
            {quickImprovementSuggestions.map((sug) => (
              <button
                key={sug}
                type="button"
                onClick={() => appendSuggestion(areasForImprovement, sug, onChangeAreasForImprovement)}
                className="px-2.5 py-1 rounded-lg bg-amber-500/10 text-amber-600 dark:text-amber-400 text-[11px] font-semibold hover:bg-amber-500/20 btn-interactive"
              >
                + {sug}
              </button>
            ))}
          </div>
          <input
            type="text"
            value={areasForImprovement}
            onChange={(e) => onChangeAreasForImprovement(e.target.value)}
            placeholder="e.g. Child engagement, use of TLM..."
            className="text-sm"
          />
        </div>
      </div>

    </div>
  );
};
