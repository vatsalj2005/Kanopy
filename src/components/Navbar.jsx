import React from 'react';
import { Sun, Moon, Settings, Lock, CheckCircle2, Building2, User } from 'lucide-react';

export const Navbar = ({
  theme,
  onToggleTheme,
  onOpenSettings,
  onLock,
  centerName,
  centerHeadName,
  lastSavedTime
}) => {
  return (
    <header className="sticky top-0 z-40 w-full glass-card border-b border-slate-200/50 dark:border-slate-800/50 px-4 md:px-8 py-3 mb-6 transition-colors">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        
        {/* Left Branding */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-500 to-teal-500 flex items-center justify-center text-white shadow-md shadow-emerald-500/20 font-extrabold text-xl">
            K
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-lg md:text-xl font-bold tracking-tight text-main leading-none">
                Kanopy
              </h1>
              <span className="hidden sm:inline-block text-[10px] uppercase font-bold tracking-widest px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                Centre Head
              </span>
            </div>
            <p className="text-xs text-muted font-medium">Daily Work Done Portal</p>
          </div>
        </div>

        {/* Center & Head Badges (Desktop) */}
        <div className="hidden md:flex items-center gap-3 text-xs font-semibold text-muted">
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
            <Building2 className="w-3.5 h-3.5 text-emerald-500" />
            <span>Center: <strong className="text-main">{centerName}</strong></span>
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
            <User className="w-3.5 h-3.5 text-emerald-500" />
            <span>Head: <strong className="text-main">{centerHeadName}</strong></span>
          </div>
        </div>

        {/* Actions & Utilities */}
        <div className="flex items-center gap-2 md:gap-3">
          {/* Auto-save badge */}
          <div className="hidden lg:flex items-center gap-1.5 text-xs text-emerald-600 dark:text-emerald-400 font-medium px-2.5 py-1 rounded-full bg-emerald-500/10">
            <CheckCircle2 className="w-3.5 h-3.5 animate-pulse" />
            <span>Saved in Browser</span>
          </div>

          {/* Theme Toggle */}
          <button
            onClick={onToggleTheme}
            className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-muted hover:text-main hover:bg-slate-200 dark:hover:bg-slate-700 btn-interactive transition-colors"
            title={`Switch to ${theme === 'light' ? 'Dark' : 'Light'} Mode`}
          >
            {theme === 'light' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5 text-amber-400" />}
          </button>

          {/* Settings */}
          <button
            onClick={onOpenSettings}
            className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-muted hover:text-main hover:bg-slate-200 dark:hover:bg-slate-700 btn-interactive transition-colors"
            title="Settings & Config"
          >
            <Settings className="w-5 h-5" />
          </button>

          {/* Lock Screen */}
          <button
            onClick={onLock}
            className="p-2.5 rounded-xl bg-red-500/10 text-red-600 dark:text-red-400 hover:bg-red-500/20 btn-interactive transition-colors"
            title="Lock Dashboard"
          >
            <Lock className="w-5 h-5" />
          </button>
        </div>

      </div>
    </header>
  );
};
