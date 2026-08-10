import React, { useState } from 'react';
import { X, Save, Lock, User, Mail, Key, Shield } from 'lucide-react';

export const SettingsModal = ({
  isOpen,
  onClose,
  settings,
  onSaveSettings,
  onShowToast
}) => {
  const [formData, setFormData] = useState({ ...settings });

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    onSaveSettings(formData);
    onShowToast('⚙️ Settings saved successfully!', 'success');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80">
      <div className="w-full max-w-xl bg-surface border border-emerald-500/20 shadow-2xl rounded-3xl overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center font-bold">
              ⚙️
            </div>
            <div>
              <h2 className="text-xl font-bold text-main">Portal Configuration & Settings</h2>
              <p className="text-xs text-muted">Customize defaults, password & email integration</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-muted hover:text-main hover:bg-slate-200 dark:hover:bg-slate-700 btn-interactive"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-6 flex-1">
          
          {/* Section: Profile Defaults */}
          <div>
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 mb-3 flex items-center gap-1.5">
              <User className="w-4 h-4" /> Profile Defaults
            </h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-muted mb-1">Center Name</label>
                <input
                  type="text"
                  value={formData.center || ''}
                  onChange={(e) => setFormData({ ...formData, center: e.target.value })}
                  placeholder="e.g. Thubrahalli"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-muted mb-1">Center Head Name</label>
                <input
                  type="text"
                  value={formData.centerHead || ''}
                  onChange={(e) => setFormData({ ...formData, centerHead: e.target.value })}
                  placeholder="e.g. Sunaina Jain"
                  required
                />
              </div>
            </div>
          </div>

          {/* Section: Security - Password Information */}
          <div>
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 mb-3 flex items-center gap-1.5">
              <Shield className="w-4 h-4" /> Master Security Password
            </h3>
            
            <div className="bg-amber-50 dark:bg-amber-900/20 p-4 rounded-xl border border-amber-200 dark:border-amber-800/50 space-y-2">
              <div className="flex items-start gap-2">
                <Lock className="w-4 h-4 text-amber-600 dark:text-amber-400 mt-0.5 shrink-0" />
                <div>
                  <p className="text-xs font-bold text-amber-800 dark:text-amber-300">Password Managed via GitHub Secrets</p>
                  <p className="text-xs text-amber-700 dark:text-amber-400 mt-1 leading-relaxed">
                    The master password is securely stored in GitHub repository secrets as <code className="px-1.5 py-0.5 bg-amber-100 dark:bg-amber-900/40 rounded font-mono text-[10px]">VITE_DEFAULT_PASSWORD</code>. 
                    To change the password, update the secret in your GitHub repository settings.
                  </p>
                </div>
              </div>
              <div className="pt-2 border-t border-amber-200 dark:border-amber-800/50">
                <p className="text-[11px] text-amber-600 dark:text-amber-500 font-medium">
                  🔐 Password is never stored locally - required on each new session for maximum security
                </p>
              </div>
            </div>
          </div>

          {/* Section: Email Destination */}
          <div>
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 mb-3 flex items-center gap-1.5">
              <Mail className="w-4 h-4" /> Email Recipient
            </h3>
            <div>
              <label className="block text-xs font-bold text-muted mb-1">
                Target Email Address
              </label>
              <input
                type="email"
                value={formData.recipientEmail || ''}
                onChange={(e) => setFormData({ ...formData, recipientEmail: e.target.value })}
                placeholder="e.g. sunaina@kanopyschool.com"
                required
              />
              <p className="text-[11px] text-subtle mt-1">
                Where the daily work report email will be sent upon clicking Submit.
              </p>
            </div>
          </div>

          {/* Section: EmailJS Integration (Optional) */}
          <div className="pt-4 border-t border-slate-200 dark:border-slate-800">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5">
                <Key className="w-4 h-4" /> Direct EmailJS API Integration (Optional)
              </h3>
              <span className="text-[10px] bg-slate-200 dark:bg-slate-700 text-muted px-2 py-0.5 rounded font-bold">
                Optional
              </span>
            </div>
            <p className="text-xs text-subtle mb-3">
              If provided, allows sending daily emails directly in 1-click without opening your mail app.
            </p>

            <div className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-muted mb-1">Service ID</label>
                <input
                  type="text"
                  value={formData.emailJsServiceId || ''}
                  onChange={(e) => setFormData({ ...formData, emailJsServiceId: e.target.value })}
                  placeholder="service_xxxxx"
                  className="font-mono text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-muted mb-1">Template ID</label>
                <input
                  type="text"
                  value={formData.emailJsTemplateId || ''}
                  onChange={(e) => setFormData({ ...formData, emailJsTemplateId: e.target.value })}
                  placeholder="template_xxxxx"
                  className="font-mono text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-muted mb-1">Public Key</label>
                <input
                  type="text"
                  value={formData.emailJsPublicKey || ''}
                  onChange={(e) => setFormData({ ...formData, emailJsPublicKey: e.target.value })}
                  placeholder="user_xxxxxx"
                  className="font-mono text-xs"
                />
              </div>
            </div>
          </div>

          {/* Footer Submit */}
          <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl bg-slate-200 dark:bg-slate-700 text-muted hover:text-main text-xs font-bold btn-interactive"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-extrabold text-xs shadow-lg btn-interactive flex items-center gap-1.5"
            >
              <Save className="w-4 h-4" /> Save Settings
            </button>
          </div>

        </form>

      </div>
    </div>
  );
};
