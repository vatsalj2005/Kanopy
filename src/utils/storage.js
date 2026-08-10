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
    classesObserved: 'Playgroup Seedling', // Can now contain multiple classes separated by commas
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

// Settings handling - Password is NEVER stored, always from environment
export const loadSettings = () => {
  const defaults = {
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
      // Remove any stored passwords (migration/security cleanup)
      delete parsed.masterPassword;
      delete parsed.password;
      return { ...defaults, ...parsed };
    }
  } catch (err) {
    console.error('Error loading settings:', err);
  }
  return defaults;
};

// Get master password from environment variable only
export const getMasterPassword = () => {
  return import.meta.env.VITE_DEFAULT_PASSWORD || 'admin';
};

// Password verification against environment variable only
export const verifyPassword = (password) => {
  return password === getMasterPassword();
};

export const saveSettings = (settings) => {
  try {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  } catch (err) {
    console.error('Error saving settings:', err);
  }
};

// Auth handling - Session-based (cleared on tab close) unless "Stay Logged In" is checked
export const checkIsAuthenticated = () => {
  // Check both localStorage (stay logged in) and sessionStorage (current session)
  return localStorage.getItem(AUTH_KEY) === 'true' || sessionStorage.getItem(AUTH_KEY) === 'true';
};

export const setAuthenticated = (status, rememberMe = false) => {
  if (status) {
    if (rememberMe) {
      // Persistent across sessions (until manual logout)
      localStorage.setItem(AUTH_KEY, 'true');
      sessionStorage.removeItem(AUTH_KEY); // Clear session storage to avoid duplication
    } else {
      // Only for current session (clears when browser/tab closes)
      sessionStorage.setItem(AUTH_KEY, 'true');
      localStorage.removeItem(AUTH_KEY); // Clear localStorage to avoid duplication
    }
  } else {
    // Logout - clear both
    localStorage.removeItem(AUTH_KEY);
    sessionStorage.removeItem(AUTH_KEY);
  }
};

export const isStayLoggedIn = () => {
  return localStorage.getItem(AUTH_KEY) === 'true';
};
