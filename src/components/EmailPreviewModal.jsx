import React, { useState } from 'react';
import { X, Copy, Mail, Download, Send, Check, Sparkles, ExternalLink } from 'lucide-react';
import confetti from 'canvas-confetti';
import emailjs from '@emailjs/browser';

export const EmailPreviewModal = ({
  isOpen,
  onClose,
  reportText,
  formData,
  settings,
  onShowToast
}) => {
  const [isCopied, setIsCopied] = useState(false);
  const [isSendingEmailJs, setIsSendingEmailJs] = useState(false);

  if (!isOpen) return null;

  const subject = `CENTER HEAD – DAILY WORK DONE REPORT - ${formData.date || 'Today'}`;
  const recipientEmail = settings.recipientEmail || 'sunaina@kanopyschool.com';

  // 1. Copy formatted text
  const handleCopy = () => {
    navigator.clipboard.writeText(reportText);
    setIsCopied(true);
    confetti({ particleCount: 60, spread: 60, origin: { y: 0.7 } });
    onShowToast('📋 Report copied to clipboard!', 'success');
    setTimeout(() => setIsCopied(false), 2500);
  };

  // 2. Open Mailto Link
  const handleOpenMailto = () => {
    const encodedSubject = encodeURIComponent(subject);
    const encodedBody = encodeURIComponent(reportText);
    const mailtoUrl = `mailto:${recipientEmail}?subject=${encodedSubject}&body=${encodedBody}`;
    
    // Trigger mailto link
    window.location.href = mailtoUrl;
    onShowToast('✉️ Opening email client...', 'info');
  };

  // 3. Direct Email via EmailJS (if configured)
  const handleSendEmailJS = async () => {
    if (!settings.emailJsServiceId || !settings.emailJsTemplateId || !settings.emailJsPublicKey) {
      onShowToast('⚠️ Please setup EmailJS keys in Settings first', 'error');
      return;
    }

    setIsSendingEmailJs(true);
    try {
      await emailjs.send(
        settings.emailJsServiceId,
        settings.emailJsTemplateId,
        {
          to_email: recipientEmail,
          subject: subject,
          message: reportText,
          center_name: formData.center,
          center_head: formData.centerHead,
          date: formData.date
        },
        settings.emailJsPublicKey
      );
      confetti({ particleCount: 100, spread: 80, origin: { y: 0.6 } });
      onShowToast('🚀 Email sent successfully via EmailJS!', 'success');
    } catch (err) {
      console.error('EmailJS error:', err);
      onShowToast(`❌ Email error: ${err.text || 'Failed to send'}`, 'error');
    } finally {
      setIsSendingEmailJs(false);
    }
  };

  // 4. Download file
  const handleDownload = () => {
    const element = document.createElement('a');
    const file = new Blob([reportText], { type: 'text/plain;charset=utf-8' });
    element.href = URL.createObjectURL(file);
    element.download = `Kanopy_Daily_Report_${formData.date || 'today'}.txt`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
    onShowToast('📁 Report text file downloaded!', 'success');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-md animate-fade-in">
      <div className="w-full max-w-3xl glass-card bg-surface border border-emerald-500/20 shadow-2xl rounded-3xl overflow-hidden max-h-[90vh] flex flex-col">
        
        {/* Modal Header */}
        <div className="flex items-center justify-between p-6 border-b border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30">
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-xs font-bold uppercase tracking-wider mb-1">
              <Sparkles className="w-3.5 h-3.5" /> Email Preview
            </span>
            <h2 className="text-xl font-bold text-main">Your Daily Work Done Report</h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-muted hover:text-main hover:bg-slate-200 dark:hover:bg-slate-700 btn-interactive"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Recipient Header Info */}
        <div className="px-6 py-3 bg-emerald-500/5 border-b border-slate-200 dark:border-slate-800 text-xs font-medium text-muted flex flex-wrap items-center justify-between gap-2">
          <div>
            To: <strong className="text-emerald-700 dark:text-emerald-300 font-mono">{recipientEmail}</strong>
          </div>
          <div>
            Subject: <strong className="text-main font-semibold">{subject}</strong>
          </div>
        </div>

        {/* Report Text Output Box */}
        <div className="p-6 overflow-y-auto flex-1 bg-slate-950 text-slate-100 font-mono text-sm leading-relaxed whitespace-pre-wrap select-all">
          {reportText}
        </div>

        {/* Modal Actions Footer */}
        <div className="p-5 border-t border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40 flex flex-wrap items-center justify-between gap-3">
          
          <div className="flex items-center gap-2">
            <button
              onClick={handleCopy}
              className="px-4 py-2.5 rounded-xl bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600 text-main font-bold text-xs btn-interactive flex items-center gap-1.5"
            >
              {isCopied ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
              {isCopied ? 'Copied!' : 'Copy Text'}
            </button>

            <button
              onClick={handleDownload}
              className="px-3.5 py-2.5 rounded-xl bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600 text-main font-bold text-xs btn-interactive flex items-center gap-1.5"
              title="Download .txt file"
            >
              <Download className="w-4 h-4" /> Download
            </button>
          </div>

          <div className="flex items-center gap-2">
            {settings.emailJsServiceId && (
              <button
                onClick={handleSendEmailJS}
                disabled={isSendingEmailJs}
                className="px-4 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs shadow-md btn-interactive flex items-center gap-1.5 disabled:opacity-50"
              >
                <Send className="w-4 h-4" /> {isSendingEmailJs ? 'Sending...' : 'Direct EmailJS'}
              </button>
            )}

            <button
              onClick={handleOpenMailto}
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white font-extrabold text-sm shadow-lg shadow-emerald-500/30 btn-interactive flex items-center gap-2"
            >
              <Mail className="w-4.5 h-4.5" /> Send via Mail App <ExternalLink className="w-3.5 h-3.5" />
            </button>
          </div>

        </div>

      </div>
    </div>
  );
};
