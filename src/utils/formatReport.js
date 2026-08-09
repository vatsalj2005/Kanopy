// Helper to format the daily report state into the EXACT email report string matching the 8 example screenshots

export const formatReportText = (formData) => {
  const {
    date = '',
    center = 'Thubrahalli',
    centerHead = 'Sunaina Jain',

    // Section 1: SOP
    sopChecks = {},
    sopObservations = '',

    // Section 2: Classroom Observations
    classesObserved = '',
    observedAreas = {},
    strengthsObserved = '',
    areasForImprovement = '',

    // Section 3: Child Support
    childrenSupportedText = '',
    childrenCalledText = '',

    // Section 4: Teacher Training
    teachersMentored = '',
    trainingChecks = {},
    trainingTopics = '',

    // Section 5: Operations
    operationsChecks = {},
    operationsWorkCompleted = '',

    // Section 6: Parent Interactions
    parentsSpokenCount = 0,
    parentInteractionPurposes = [],
    parentInteractionSummary = '',

    // Section 7: Issues
    issuesList = [],

    // Section 8: Plan for Tomorrow
    tomorrowPlanList = []
  } = formData;

  // Format Date from YYYY-MM-DD to D-M-YY format
  let formattedDate = date;
  if (date && date.includes('-')) {
    // Date is in YYYY-MM-DD format from date input
    const [year, month, day] = date.split('-');
    formattedDate = `${parseInt(day)}-${parseInt(month)}-${String(year).slice(2)}`;
  } else if (!formattedDate) {
    // Fallback: if no date, use today
    const today = new Date();
    formattedDate = `${today.getDate()}-${today.getMonth() + 1}-${String(today.getFullYear()).slice(2)}`;
  }

  // SOP List definition matching screenshot 1
  const sopList = [
    { key: 'arrival', label: 'Arrival & Dispersal SOP' },
    { key: 'hygiene', label: 'Hygiene & Washroom Check' },
    { key: 'classroomSetup', label: 'Classroom Setup & Prepared Environment' },
    { key: 'safety', label: 'Safety & Security Check' },
    { key: 'meal', label: 'Meal/Snack SOP' },
    { key: 'illumine', label: 'Illumine/App Documentation' },
    { key: 'cleaning', label: 'Cleaning & Sanitization' },
    { key: 'parentComm', label: 'Parent Communication Follow-up' }
  ];

  const sopFormatted = sopList
    .map(item => `${sopChecks[item.key] ? '✅' : '☐'} ${item.label}`)
    .join('\n');

  // Observed Areas List matching screenshot 2
  const observedAreasList = [
    { key: 'lessonPlanning', label: 'Lesson Planning' },
    { key: 'teacherPresentation', label: 'Teacher Presentation' },
    { key: 'childEngagement', label: 'Child Engagement' },
    { key: 'classroomManagement', label: 'Classroom Management' },
    { key: 'montessoriMaterials', label: 'Use of TLM/Montessori Materials' },
    { key: 'learningEnv', label: 'Learning Environment' },
    { key: 'transitionMgmt', label: 'Transition Management' },
    { key: 'circleTime', label: 'Circle Time' },
    { key: 'activityExec', label: 'Activity Execution' }
  ];

  const observedAreasFormatted = observedAreasList
    .map(item => `${observedAreas[item.key] ? '✔' : '☐'} ${item.label}`)
    .join('\n');

  // Teacher Training List matching screenshot 4
  const trainingList = [
    { key: 'classMgmt', label: 'Classroom Management' },
    { key: 'curriculum', label: 'Curriculum Planning' },
    { key: 'phonics', label: 'Phonics' },
    { key: 'montessoriPres', label: 'Montessori Presentation' },
    { key: 'activityDemo', label: 'Activity Demonstration' },
    { key: 'obsAssessment', label: 'Observation & Assessment' },
    { key: 'childBehaviour', label: 'Child Behaviour Management' },
    { key: 'parentComm', label: 'Parent Communication' },
    { key: 'documentation', label: 'Documentation' }
  ];

  const trainingFormatted = trainingList
    .map(item => `${trainingChecks[item.key] ? '✅' : '☐'} ${item.label}`)
    .join('\n');

  // Center Operations List matching screenshot 5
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

  const operationsFormatted = operationsList
    .map(item => `${operationsChecks[item.key] ? '✔' : '☐'} ${item.label}`)
    .join('\n');

  // Format Children Supported lines
  const childrenLines = childrenSupportedText.trim()
    ? childrenSupportedText.split('\n').map(line => line.startsWith('·') ? line : `· ${line}`).join('\n')
    : '· Name – Issue – Action Taken';

  // Format Issues List (1., 2., 3.)
  const issuesFormatted = issuesList && issuesList.length > 0
    ? issuesList.map((issue, idx) => `${idx + 1}. ${issue}`).join('\n')
    : '1.\n2.\n3.';

  // Format Tomorrow Plan List
  const planFormatted = tomorrowPlanList && tomorrowPlanList.length > 0
    ? tomorrowPlanList.map(plan => plan.startsWith('·') ? plan : `· ${plan}`).join('\n')
    : '· Discussed with teachers\n· \n· ';

  const reportContent = `📋 CENTER HEAD – DAILY WORK DONE REPORT

📅 Date: _${formattedDate}__
🏫 Center: _${center}___
🧑‍💼 Center Head: __${centerHead}___

### 1️⃣ SOP & QUALITY CHECKS

${sopFormatted}

*Observations:*

${sopObservations.trim() || '---\n\n---'}

### 2️⃣ CLASSROOM OBSERVATIONS 👀

Classes Invigilated: __${classesObserved || 'Nursery 1'}_____ 
(You can observe multiple classes per day. Each class observation is documented separately)

*Observed Areas*
${observedAreasFormatted}

*Strengths Observed*
· __${strengthsObserved || ''}_______

*Areas for Improvement Shared*
· __${areasForImprovement || ''}________

---

### 3️⃣ CHILD SUPPORT & INTERVENTIONS 🧑‍🦱

*Children Supported*
${childrenLines}
called- ${childrenCalledText}
Examples:
· Settled crying child
· Supported behaviour management
· Assisted with sharing/conflict resolution
· Parent discussion conducted
· Health/Safety concern addressed

---

### 4️⃣ TEACHER TRAINING & COACHING 👩‍🏫

*Teachers Mentored:* __${teachersMentored || ''}___

*Training/Coaching Provided*
${trainingFormatted}

*Topic Covered:*

${trainingTopics.trim() || '---\n\n---'}

### 5️⃣ CENTER OPERATIONS 🏫

${operationsFormatted}

*Work Completed*

${operationsWorkCompleted.trim() || '---\n\n---'}

### 6️⃣ PARENT INTERACTIONS 👨‍👩‍👧

Number of Parents Spoken To: __${parentsSpokenCount}___

Purpose:
· Admission
· Child Progress
· Behaviour
· Health
· Fee
· General Support

Summary:
${parentInteractionSummary.trim() || '---\n\n---'}

### 7️⃣ ISSUES REQUIRING SUPPORT 🚨

${issuesFormatted}

---

### 8️⃣ PLAN FOR TOMORROW 🎯

${planFormatted}

End of Report ✅`;

  return reportContent;
};
