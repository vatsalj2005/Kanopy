import React from 'react';

export const Toast = ({ toast }) => {
  if (!toast.visible) return null;

  const bgStyles = {
    success: 'bg-emerald-600 text-white shadow-emerald-500/30',
    error: 'bg-red-600 text-white shadow-red-500/30',
    info: 'bg-slate-900 dark:bg-slate-100 text-slate-100 dark:text-slate-900 shadow-slate-900/30'
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 animate-bounce">
      <div className={`px-5 py-3 rounded-2xl shadow-xl font-bold text-sm flex items-center gap-2 ${bgStyles[toast.type] || bgStyles.info}`}>
        <span>{toast.message}</span>
      </div>
    </div>
  );
};
