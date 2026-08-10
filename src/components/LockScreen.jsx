import React, { useState } from 'react';
import { Lock, Eye, EyeOff, ShieldCheck, Sparkles } from 'lucide-react';

export const LockScreen = ({ onAuthenticate }) => {
  const [passwordInput, setPasswordInput] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState(false);
  const [isShaking, setIsShaking] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const result = onAuthenticate(passwordInput, rememberMe);
    if (!result) {
      // Authentication failed
      setError(true);
      setIsShaking(true);
      setTimeout(() => setIsShaking(false), 500);
    } else {
      // Success - clear input
      setPasswordInput('');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80">
      <div className={`w-full max-w-md p-8 bg-surface border border-emerald-500/20 shadow-2xl rounded-3xl transition-transform ${isShaking ? 'animate-bounce' : ''}`}>
        
        {/* Header Branding */}
        <div className="flex flex-col items-center text-center mb-8">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-emerald-500 to-teal-400 flex items-center justify-center shadow-lg mb-4 text-white">
            <Lock className="w-8 h-8" />
          </div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-xs font-bold uppercase tracking-wider mb-2">
            <Sparkles className="w-3.5 h-3.5" /> Kanopy Nursery School
          </span>
          <h1 className="text-2xl font-extrabold tracking-tight">Centre Head Dashboard</h1>
          <p className="text-sm text-muted mt-1">Enter your security password to access daily logs</p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-muted mb-2">
              Master Password
            </label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                value={passwordInput}
                onChange={(e) => {
                  setPasswordInput(e.target.value);
                  setError(false);
                }}
                placeholder="Enter password..."
                className={`w-full px-4 py-3.5 pr-12 rounded-xl border text-base outline-none transition-all ${
                  error 
                    ? 'border-red-500 focus:ring-2 focus:ring-red-500/20 bg-red-50/10' 
                    : 'border-slate-300 dark:border-slate-700 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20'
                }`}
                autoFocus
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted hover:text-main p-1 transition-colors"
                title={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
            {error && (
              <p className="mt-2 text-xs font-semibold text-red-500 flex items-center gap-1">
                ⚠️ Incorrect password. Please try again.
              </p>
            )}
          </div>

          {/* Stay Logged In Checkbox */}
          <div className="flex items-center gap-2.5">
            <input
              type="checkbox"
              id="rememberMe"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              className="w-4 h-4 rounded border-slate-300 dark:border-slate-700 text-emerald-500 focus:ring-2 focus:ring-emerald-500/20 cursor-pointer"
            />
            <label htmlFor="rememberMe" className="text-sm text-muted font-medium cursor-pointer select-none">
              Stay logged in on this device (until manual logout)
            </label>
          </div>

          <button
            type="submit"
            className="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white font-bold text-base shadow-lg btn-interactive flex items-center justify-center gap-2"
          >
            <ShieldCheck className="w-5 h-5" /> Unlock Dashboard
          </button>
        </form>

        <div className="mt-6 pt-4 border-t border-slate-200 dark:border-slate-800 text-center">
          <p className="text-xs text-subtle">
            🔒 Secure local session • Data stays in your browser
          </p>
        </div>
      </div>
    </div>
  );
};
