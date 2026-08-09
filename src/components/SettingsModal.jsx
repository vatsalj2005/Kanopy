import React, { useState } from 'react';
import { X, Save, Lock, Building, User, Mail, Key, Shield } from 'lucide-react';
import { verifyOldPassword } from '../utils/storage';

export const SettingsModal = ({
  isOpen,
  onClose,
  settings,
  onSaveSettings,
  onShowToast
}) => {
  const [formData, setFormData] = useState({ ...settings });
  const [showPasswordChange, setShowPasswordChange] = useState(false);
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [showOldPassword, setShowOldPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);

  if (!isOpen) return null;

  const handleChangePassword = () => {
    setPasswordError('');

    if (!oldPassword) {
      setPasswordError('Please enter your current password');
      return;
    }

    if (!verifyOldPassword(settings, oldPassword)) {
      setPasswordError('Current password is incorrect');
      return;
    }

    if (!newPassword) {
      setPasswordError('Please enter a new password');
      return;
    }

    if (newPassword.length < 4) {
      setPasswordError('Password must be at least 4 characters');
      return;
    }

    if (newPassword !== confirmPassword) {
      setPasswordError('New passwords do not match');
      return;
    }

    if (oldPassword === newPassword) {
      setPasswordError('New password must be different from current password');
      return;
    }

    // Update password
    setFormData({ ...formData, masterPassword: newPassword });
    setOldPassword('');
    setNewPassword('');
    setConfirmPassword('');
    setShowPasswordChange(false);
    onShowToast('✓ Password will be updated on save', 'info');
  };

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

          {/* Section: Security - Password Management */}
          <div>
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 mb-3 flex items-center gap-1.5">
              <Shield className="w-4 h-4" /> Master Security Password
            </h3>
            
            <div className="bg-slate-50 dark:bg-slate-800/30 p-4 rounded-xl border border-slate-200 dark:border-slate-700 space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold text-muted">Current Password</p>
                  <p className="text-xs text-subtle mt-0.5">••••••••</p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setShowPasswordChange(!showPasswordChange);
                    setPasswordError('');
                    setOldPassword('');
                    setNewPassword('');
                    setConfirmPassword('');
                  }}
                  className="px-3 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold btn-interactive"
                >
                  {showPasswordChange ? 'Cancel' : 'Change Password'}
                </button>
              </div>

              {showPasswordChange && (
                <div className="space-y-3 pt-3 border-t border-slate-200 dark:border-slate-700">
                  {/* Old Password */}
                  <div>
                    <label className="block text-xs font-bold text-muted mb-1">Current Password</label>
                    <div className="relative">
                      <input
                        type={showOldPassword ? 'text' : 'password'}
                        value={oldPassword}
                        onChange={(e) => {
                          setOldPassword(e.target.value);
                          setPasswordError('');
                        }}
                        placeholder="Enter current password"
                        className="w-full"
                      />
                      <button
                        type="button"
                        onClick={() => setShowOldPassword(!showOldPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-muted hover:text-main text-sm"
                      >
                        {showOldPassword ? '🙈' : '👁️'}
                      </button>
                    </div>
                  </div>

                  {/* New Password */}
                  <div>
                    <label className="block text-xs font-bold text-muted mb-1">New Password</label>
                    <div className="relative">
                      <input
                        type={showNewPassword ? 'text' : 'password'}
                        value={newPassword}
                        onChange={(e) => {
                          setNewPassword(e.target.value);
                          setPasswordError('');
                        }}
                        placeholder="Enter new password (min 4 characters)"
                        className="w-full"
                      />
                      <button
                        type="button"
                        onClick={() => setShowNewPassword(!showNewPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-muted hover:text-main text-sm"
                      >
                        {showNewPassword ? '🙈' : '👁️'}
                      </button>
                    </div>
                  </div>

                  {/* Confirm Password */}
                  <div>
                    <label className="block text-xs font-bold text-muted mb-1">Confirm New Password</label>
                    <input
                      type={showNewPassword ? 'text' : 'password'}
                      value={confirmPassword}
                      onChange={(e) => {
                        setConfirmPassword(e.target.value);
                        setPasswordError('');
                      }}
                      placeholder="Re-enter new password"
                      className="w-full"
                    />
                  </div>

                  {/* Error Message */}
                  {passwordError && (
                    <div className="p-2.5 bg-red-500/10 border border-red-500/30 rounded-lg">
                      <p className="text-xs font-semibold text-red-600 dark:text-red-400">⚠️ {passwordError}</p>
                    </div>
                  )}

                  {/* Change Button */}
                  <button
                    type="button"
                    onClick={handleChangePassword}
                    className="w-full py-2 px-4 rounded-lg bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold btn-interactive"
                  >
                    Update Password
                  </button>
                </div>
              )}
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
