// LocalStorage helper module for transient browser caching & user preferences

const FORM_KEY = 'kanopy_daily_report_form_data';
const SETTINGS_KEY = 'kanopy_user_settings';
const AUTH_KEY = 'kanopy_auth_session';

export const getInitialFormData = (settings) => {
  const today = new Date();
  const defaultDate = today.toISOString().split('T')[0]; // YYYY-MM-DD format

  return {
    date: defaultDate,
    center: settings?.center || 'Thubrahalli',
    centerHead: settings?.centerHead || 'Sunaina Jain',

    // Section 1: SOP Checks (default checked for standard daily checks)
    sopChecks: {
      arrival: true,
      hygiene: true,
      classroomSetup: true,
      safety: true,
      meal: false,
      illumine: true,
      cleaning: true,
      parentComm: true,
    },
    sopObservations: '',

    // Section 2: Classroom Observations (now supports multiple classes)
    classesObserved: 'Nursery 1', // Can now contain multiple classes separated by commas
    observedAreas: {
      lessonPlanning: false,
      teacherPresentation: false,
      childEngagement: false,
      classroomManagement: false,
      montessoriMaterials: false,
      learningEnv: false,
      transitionMgmt: false,
      circleTime: false,
      activityExec: false,
    },
    strengthsObserved: '',
    areasForImprovement: '',

    // Section 3: Child Support
    childrenSupportedText: '',
    childrenCalledText: '',

    // Section 4: Teacher Training
    teachersMentored: '',
    trainingChecks: {
      classMgmt: false,
      curriculum: false,
      phonics: false,
      montessoriPres: false,
      activityDemo: false,
      obsAssessment: false,
      childBehaviour: false,
      parentComm: false,
      documentation: false,
    },
    trainingTopics: '',

    // Section 5: Center Operations
    operationsChecks: {
      admissionsFollowup: false,
      parentEnquiries: false,
      feeFollowup: false,
      inventoryCheck: false,
      materialPrep: false,
      maintenance: false,
      vendorCoord: false,
      staffAttendance: false,
      timetablePlanning: false,
      eventPlanning: false,
      displayBoard: false,
      erpUpdates: false,
    },
    operationsWorkCompleted: '',

    // Section 6: Parent Interactions
    parentsSpokenCount: 0,
    parentInteractionPurposes: [],
    parentInteractionSummary: '',

    // Section 7: Issues Requiring Support
    issuesList: ['', '', ''],

    // Section 8: Plan for Tomorrow
    tomorrowPlanList: ['Discussed with teachers', '', ''],
  };
};

export const loadFormData = (settings) => {
  try {
    const saved = localStorage.getItem(FORM_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      return { ...getInitialFormData(settings), ...parsed };
    }
  } catch (err) {
    console.error('Error loading form data from localStorage:', err);
  }
  return getInitialFormData(settings);
};

export const saveFormData = (formData) => {
  try {
    localStorage.setItem(FORM_KEY, JSON.stringify(formData));
  } catch (err) {
    console.error('Error saving form data to localStorage:', err);
  }
};

export const clearFormData = (settings) => {
  try {
    localStorage.removeItem(FORM_KEY);
  } catch (err) {
    console.error('Error clearing form data:', err);
  }
  return getInitialFormData(settings);
};

// Settings handling
export const loadSettings = () => {
  // Default password from environment variable or hardcoded fallback
  const DEFAULT_PASSWORD = import.meta.env.VITE_DEFAULT_PASSWORD || 'admin';
  
  const defaults = {
    masterPassword: DEFAULT_PASSWORD,
    center: 'Thubrahalli',
    centerHead: 'Sunaina Jain',
    recipientEmail: 'sunaina@kanopyschool.com',
    theme: 'light',
    emailJsServiceId: '',
    emailJsTemplateId: '',
    emailJsPublicKey: '',
  };
  try {
    const saved = localStorage.getItem(SETTINGS_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      // Migrate old password format if needed
      if (!parsed.masterPassword && parsed.password) {
        parsed.masterPassword = parsed.password;
      }
      return { ...defaults, ...parsed };
    }
  } catch (err) {
    console.error('Error loading settings:', err);
  }
  return defaults;
};

export const verifyOldPassword = (settings, oldPassword) => {
  return oldPassword === settings.masterPassword;
};

export const updatePassword = (settings, newPassword) => {
  const updated = { ...settings, masterPassword: newPassword };
  saveSettings(updated);
  return updated;
};

export const saveSettings = (settings) => {
  try {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  } catch (err) {
    console.error('Error saving settings:', err);
  }
};

// Auth handling
export const checkIsAuthenticated = () => {
  return localStorage.getItem(AUTH_KEY) === 'true';
};

export const setAuthenticated = (status) => {
  if (status) {
    localStorage.setItem(AUTH_KEY, 'true');
  } else {
    localStorage.removeItem(AUTH_KEY);
  }
};
