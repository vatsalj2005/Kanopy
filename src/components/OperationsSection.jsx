import React from 'react';
import { Building, ClipboardList } from 'lucide-react';

export const OperationsSection = ({
  operationsChecks,
  operationsWorkCompleted,
  onChangeOperationsCheck,
  onChangeWorkCompleted
}) => {
  const operationsList = [
    { key: 'admissionsFollowup', label: 'Admissions Follow-up' },
    { key: 'parentEnquiries', label: 'Parent Enquiries' },
    { key: 'feeFollowup', label: 'Fee Follow-up' },
    { key: 'inventoryCheck', label: 'Inventory Check' },
    { key: 'materialPrep', label: 'Material Preparation' },
    { key: 'maintenance', label: 'Maintenance Issues' },
    { key: 'vendorCoord', label: 'Vendor Coordination' },
    { key: 'staffAttendance', label: 'Staff Attendance' },
    { key: 'timetablePlanning', label: 'Timetable Planning' },
    { key: 'eventPlanning', label: 'Event Planning' },
    { key: 'displayBoard', label: 'Display Board Updates' },
    { key: 'erpUpdates', label: 'ERP/App Updates' }
  ];

  return (
    <div className="glass-card p-6 md:p-7 mb-6 border border-slate-200/80 dark:border-slate-800/80 shadow-lg rounded-3xl">
      <div className="flex items-center gap-3 mb-5 pb-3 border-b border-slate-200/60 dark:border-slate-800/60">
        <span className="text-2xl">5️⃣</span>
        <div>
          <h3 className="text-xl font-bold text-main tracking-tight flex items-center gap-2">
            CENTER OPERATIONS <span className="text-xl">🏫</span>
          </h3>
          <p className="text-xs text-muted">Daily administrative, facility & inventory maintenance tasks</p>
        </div>
      </div>

      {/* Operations Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 mb-6">
        {operationsList.map((item) => {
          const isChecked = Boolean(operationsChecks[item.key]);
          return (
            <button
              key={item.key}
              type="button"
              onClick={() => onChangeOperationsCheck(item.key, !isChecked)}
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

      {/* Work Completed */}
      <div>
        <label className="block text-xs font-bold uppercase tracking-wider text-muted mb-1.5 flex items-center gap-1.5">
          <ClipboardList className="w-4 h-4 text-emerald-500" /> Work Completed:
        </label>
        <textarea
          rows={3}
          value={operationsWorkCompleted}
          onChange={(e) => onChangeWorkCompleted(e.target.value)}
          placeholder="Details of center operational tasks completed today..."
          className="w-full text-sm"
        />
      </div>
    </div>
  );
};
