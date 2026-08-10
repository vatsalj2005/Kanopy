import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { HeaderBanner } from './components/HeaderBanner';
import { SopSection } from './components/SopSection';
import { ClassroomObsSection } from './components/ClassroomObsSection';
import { ChildSupportSection } from './components/ChildSupportSection';
import { TrainingSection } from './components/TrainingSection';
import { OperationsSection } from './components/OperationsSection';
import { ParentInteractionsSection } from './components/ParentInteractionsSection';
import { IssuesSection } from './components/IssuesSection';
import { TomorrowPlanSection } from './components/TomorrowPlanSection';
import { EmailPreviewModal } from './components/EmailPreviewModal';
import { SettingsModal } from './components/SettingsModal';
import { LockScreen } from './components/LockScreen';
import { Toast } from './components/Toast';

import {
  loadFormData,
  saveFormData,
  clearFormData,
  loadSettings,
  saveSettings,
  checkIsAuthenticated,
  setAuthenticated,
  verifyPassword
} from './utils/storage';
import { formatReportText } from './utils/formatReport';

export default function App() {
  const [settings, setSettingsState] = useState(loadSettings);
  const [isAuthenticated, setIsAuthenticated] = useState(checkIsAuthenticated);
  const [theme, setTheme] = useState(settings.theme || 'light');
  
  const [formData, setFormData] = useState(() => loadFormData(settings));
  
  const [isEmailModalOpen, setIsEmailModalOpen] = useState(false);
  const [isSettingsModalOpen, setIsSettingsModalOpen] = useState(false);
  
  const [toast, setToast] = useState({ visible: false, message: '', type: 'info' });

  // Apply theme to html root tag
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  // Auto-save form data on change
  useEffect(() => {
    saveFormData(formData);
  }, [formData]);

  const showToast = (message, type = 'info') => {
    setToast({ visible: true, message, type });
    setTimeout(() => {
      setToast(prev => ({ ...prev, visible: false }));
    }, 3000);
  };

  const handleToggleTheme = () => {
    const nextTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(nextTheme);
    const updated = { ...settings, theme: nextTheme };
    setSettingsState(updated);
    saveSettings(updated);
  };

  const handleFieldChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleNestedCheckChange = (sectionKey, checkKey, value) => {
    setFormData(prev => ({
      ...prev,
      [sectionKey]: {
        ...prev[sectionKey],
        [checkKey]: value
      }
    }));
  };

  // Quick Preset Routine Ticks
  const handleFillPresets = () => {
    setFormData(prev => ({
      ...prev,
      sopChecks: {
        arrival: true,
        hygiene: true,
        classroomSetup: true,
        safety: true,
        meal: false,
        illumine: true,
        cleaning: true,
        parentComm: true
      },
      operationsChecks: {
        admissionsFollowup: true,
        parentEnquiries: true,
        feeFollowup: false,
        inventoryCheck: true,
        materialPrep: true,
        maintenance: false,
        vendorCoord: false,
        staffAttendance: true,
        timetablePlanning: false,
        eventPlanning: false,
        displayBoard: true,
        erpUpdates: true
      }
    }));
    showToast('🚀 Quick routine checklist presets applied!', 'success');
  };

  // Clear All Fields
  const handleClearAll = () => {
    if (window.confirm('Are you sure you want to clear all form fields for a new report? (Header defaults will be preserved)')) {
      const resetData = clearFormData(settings);
      setFormData(resetData);
      showToast('🧹 All fields cleared for fresh report!', 'info');
    }
  };

  // Quick Copy
  const handleCopyReport = () => {
    const text = formatReportText(formData);
    navigator.clipboard.writeText(text);
    showToast('📋 Report copied to clipboard!', 'success');
  };

  const handleSaveSettings = (newSettings) => {
    setSettingsState(newSettings);
    saveSettings(newSettings);
    // Sync center & head name if changed
    setFormData(prev => ({
      ...prev,
      center: newSettings.center,
      centerHead: newSettings.centerHead
    }));
  };

  const handleAuthChange = (passwordInput, rememberMe = false) => {
    // Verify password against environment variable
    if (verifyPassword(passwordInput)) {
      setIsAuthenticated(true);
      setAuthenticated(true, rememberMe);
      showToast('🔓 Dashboard Unlocked! Welcome Sunaina', 'success');
      return true; // Success
    }
    return false; // Failed authentication
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setAuthenticated(false); // Clear both localStorage and sessionStorage
    showToast('🔒 Logged out successfully', 'info');
  };

  const formattedReportText = formatReportText(formData);

  return (
    <div className={`min-h-screen pb-16 transition-colors ${!isAuthenticated ? 'overflow-hidden bg-black' : ''}`}>
      
      {/* Top Navbar - Hidden when locked */}
      {isAuthenticated && (
        <Navbar
          theme={theme}
          onToggleTheme={handleToggleTheme}
          onOpenSettings={() => setIsSettingsModalOpen(true)}
          onLock={handleLogout}
          centerName={formData.center || settings.center}
          centerHeadName={formData.centerHead || settings.centerHead}
        />
      )}

      {/* Main Container */}
      <main className="max-w-6xl mx-auto px-4 md:px-6">
        
        {/* Header Action Banner */}
        <HeaderBanner
          formData={formData}
          onChange={handleFieldChange}
          onClearAll={handleClearAll}
          onCopyReport={handleCopyReport}
          onSubmitEmail={() => setIsEmailModalOpen(true)}
          onFillPresets={handleFillPresets}
          onPrint={() => window.print()}
        />

        {/* Form Sections */}
        <div className="space-y-6">
          
          {/* Section 1: SOP & Quality Checks */}
          <SopSection
            sopChecks={formData.sopChecks || {}}
            sopObservations={formData.sopObservations || ''}
            onChangeSopCheck={(key, val) => handleNestedCheckChange('sopChecks', key, val)}
            onChangeObservations={(val) => handleFieldChange('sopObservations', val)}
          />

          {/* Section 2: Classroom Observations */}
          <ClassroomObsSection
            classesObserved={formData.classesObserved || ''}
            observedAreas={formData.observedAreas || {}}
            strengthsObserved={formData.strengthsObserved || ''}
            areasForImprovement={formData.areasForImprovement || ''}
            onChangeClassesObserved={(val) => handleFieldChange('classesObserved', val)}
            onChangeObservedArea={(key, val) => handleNestedCheckChange('observedAreas', key, val)}
            onChangeStrengths={(val) => handleFieldChange('strengthsObserved', val)}
            onChangeAreasForImprovement={(val) => handleFieldChange('areasForImprovement', val)}
          />

          {/* Section 3: Child Support & Interventions */}
          <ChildSupportSection
            childrenSupportedText={formData.childrenSupportedText || ''}
            childrenCalledText={formData.childrenCalledText || ''}
            onChangeChildrenSupported={(val) => handleFieldChange('childrenSupportedText', val)}
            onChangeChildrenCalled={(val) => handleFieldChange('childrenCalledText', val)}
          />

          {/* Section 4: Teacher Training & Coaching */}
          <TrainingSection
            teachersMentored={formData.teachersMentored || ''}
            trainingChecks={formData.trainingChecks || {}}
            trainingTopics={formData.trainingTopics || ''}
            onChangeTeachersMentored={(val) => handleFieldChange('teachersMentored', val)}
            onChangeTrainingCheck={(key, val) => handleNestedCheckChange('trainingChecks', key, val)}
            onChangeTrainingTopics={(val) => handleFieldChange('trainingTopics', val)}
          />

          {/* Section 5: Center Operations */}
          <OperationsSection
            operationsChecks={formData.operationsChecks || {}}
            operationsWorkCompleted={formData.operationsWorkCompleted || ''}
            onChangeOperationsCheck={(key, val) => handleNestedCheckChange('operationsChecks', key, val)}
            onChangeWorkCompleted={(val) => handleFieldChange('operationsWorkCompleted', val)}
          />

          {/* Section 6: Parent Interactions */}
          <ParentInteractionsSection
            parentsSpokenCount={formData.parentsSpokenCount || 0}
            parentInteractionSummary={formData.parentInteractionSummary || ''}
            onChangeParentsSpokenCount={(val) => handleFieldChange('parentsSpokenCount', val)}
            onChangeSummary={(val) => handleFieldChange('parentInteractionSummary', val)}
          />

          {/* Section 7: Issues Requiring Support */}
          <IssuesSection
            issuesList={formData.issuesList || []}
            onChangeIssues={(val) => handleFieldChange('issuesList', val)}
          />

          {/* Section 8: Plan for Tomorrow */}
          <TomorrowPlanSection
            tomorrowPlanList={formData.tomorrowPlanList || []}
            onChangeTomorrowPlan={(val) => handleFieldChange('tomorrowPlanList', val)}
          />

        </div>

      </main>

      {/* Floating Bottom Submit Action Bar (Mobile Sticky UX) - Only show when authenticated */}
      {isAuthenticated && (
        <div className="fixed bottom-0 left-0 right-0 z-30 p-3 bg-surface/90 backdrop-blur-lg border-t border-slate-200/80 dark:border-slate-800/80 shadow-2xl md:hidden flex items-center justify-between gap-3">
          <button
            onClick={handleClearAll}
            className="px-3 py-2 rounded-xl bg-red-500/10 text-red-600 dark:text-red-400 text-xs font-bold btn-interactive"
          >
            Clear
          </button>
          <button
            onClick={handleCopyReport}
            className="px-3.5 py-2 rounded-xl bg-slate-200 dark:bg-slate-800 text-main text-xs font-bold btn-interactive"
          >
            Copy
          </button>
          <button
            onClick={() => setIsEmailModalOpen(true)}
            className="flex-1 py-2.5 px-4 rounded-xl bg-emerald-500 text-white font-extrabold text-xs shadow-lg shadow-emerald-500/30 btn-interactive text-center"
          >
            ✉️ Email Report
          </button>
        </div>
      )}

      {/* Password Lock Screen Modal - MUST be after main content for proper z-index layering */}
      {!isAuthenticated && (
        <>
          {/* Full screen blocker - prevents all interaction with complete blur */}
          <div className="fixed inset-0 z-40 bg-black/95" style={{ backdropFilter: 'blur(20px)' }} />
          {/* Lock Screen Modal */}
          <LockScreen
            onAuthenticate={handleAuthChange}
          />
        </>
      )}

      {/* Email Preview Modal - Only show when authenticated */}
      {isAuthenticated && (
        <EmailPreviewModal
          isOpen={isEmailModalOpen}
          onClose={() => setIsEmailModalOpen(false)}
          reportText={formattedReportText}
          formData={formData}
          settings={settings}
          onShowToast={showToast}
        />
      )}

      {/* Settings Modal - Only show when authenticated */}
      {isAuthenticated && (
        <SettingsModal
          isOpen={isSettingsModalOpen}
          onClose={() => setIsSettingsModalOpen(false)}
          settings={settings}
          onSaveSettings={handleSaveSettings}
          onShowToast={showToast}
        />
      )}

      {/* Toast Notification */}
      <Toast toast={toast} />

    </div>
  );
}
