import React from 'react';
import { GraduationCap, Users } from 'lucide-react';

export const TrainingSection = ({
  teachersMentored,
  trainingChecks,
  trainingTopics,
  onChangeTeachersMentored,
  onChangeTrainingCheck,
  onChangeTrainingTopics
}) => {
  const trainingList = [
    { key: 'classMgmt', label: 'Classroom Management' },
    { key: 'curriculum', label: 'Curriculum Planning' },
    { key: 'phonics', label: 'Phonics' },
    { key: 'montessoriPres', label: 'Montessori Presentation' },
    { key: 'activityDemo', label: 'Activity Demonstration' },
    { key: 'obsAssessment', label: 'Observation & Assessment' },
    { key: 'childBehaviour', label: 'Child Behaviour Management' },
    { key: 'parentComm', label: 'Parent Communication' },
    { key: 'documentation', label: 'Documentation' }
  ];

  return (
    <div className="glass-card p-6 md:p-7 mb-6 border border-slate-200/80 dark:border-slate-800/80 shadow-lg rounded-3xl">
      <div className="flex items-center gap-3 mb-5 pb-3 border-b border-slate-200/60 dark:border-slate-800/60">
        <span className="text-2xl">4️⃣</span>
        <div>
          <h3 className="text-xl font-bold text-main tracking-tight flex items-center gap-2">
            TEACHER TRAINING & COACHING <span className="text-xl">👩‍🏫</span>
          </h3>
          <p className="text-xs text-muted">Document teacher mentoring, workshops & skill coaching</p>
        </div>
      </div>

      {/* Teachers Mentored */}
      <div className="mb-6">
        <label className="block text-xs font-bold uppercase tracking-wider text-muted mb-1.5 flex items-center gap-1.5">
          <Users className="w-4 h-4 text-emerald-500" /> Teachers Mentored:
        </label>
        <input
          type="text"
          value={teachersMentored}
          onChange={(e) => onChangeTeachersMentored(e.target.value)}
          placeholder="e.g. 2 or Teacher names (Neha, Priyanka)..."
          className="max-w-md font-semibold"
        />
      </div>

      {/* Training Checks Grid */}
      <div className="mb-6">
        <label className="block text-xs font-bold uppercase tracking-wider text-muted mb-2">
          Training/Coaching Provided (Tap to toggle ✅):
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
          {trainingList.map((item) => {
            const isChecked = Boolean(trainingChecks[item.key]);
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => onChangeTrainingCheck(item.key, !isChecked)}
                className={`px-3.5 py-2.5 rounded-xl border text-left text-xs font-bold flex items-center justify-between gap-2 btn-interactive transition-all ${
                  isChecked
                    ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-800 dark:text-emerald-200'
                    : 'bg-slate-50 dark:bg-slate-800/40 border-slate-200 dark:border-slate-700 text-muted'
                }`}
              >
                <span>{item.label}</span>
                <span className="text-sm font-bold">{isChecked ? '✅' : '☐'}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Topic Covered */}
      <div>
        <label className="block text-xs font-bold uppercase tracking-wider text-muted mb-1.5 flex items-center gap-1.5">
          <GraduationCap className="w-4 h-4 text-emerald-500" /> Topic Covered:
        </label>
        <textarea
          rows={3}
          value={trainingTopics}
          onChange={(e) => onChangeTrainingTopics(e.target.value)}
          placeholder="Enter topics covered during coaching sessions..."
          className="w-full text-sm"
        />
      </div>

    </div>
  );
};
