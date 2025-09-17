export const overtime = {
  // Screen Titles
  title: {
    createOTRequest: 'Create OT request',
    editOTRequest: 'Edit OT request',
    otRequestHistory: 'OT request history',
  },

  // Warning Message
  warning:
    "This form goes to Teaser Fox. Don't share passwords or sensitive info",

  // Form Fields
  from: 'From',
  to: 'To',
  startTime: 'Start time',
  endTime: 'End time',
  reasonForOT: 'Reason for OT',

  // Placeholders
  datePlaceholder: 'DD/MM/YYYY',
  timePlaceholder: '--:-- --',
  reasonPlaceholder: 'What is your reason for this request?',

  // Buttons
  submit: 'Submit',

  // Validation Messages
  errors: {
    fromRequired: 'Please select a from',
    toRequired: 'Please select a to',
    startTimeRequired: 'Please select start time',
    endTimeRequired: 'Please select end time',
    endTimeInvalid: 'End time must be after start time',
    reasonRequired: 'Please enter reason for overtime',
  },

  // Success/Error Messages
  submitSuccess: 'Overtime request submitted successfully!',
  submitError: 'An error occurred while submitting request. Please try again.',

  // Status Filters
  pending: 'Pending',
  approved: 'Approved',
  rejected: 'Rejected',

  // History Item Fields
  time: 'Time',
  reason: 'Reason',

  // Character Counter
  characterCount: '0/200',

  // Common
  ok: 'OK',
  cancel: 'Cancel',

  // Approval/Rejection Info
  approvedBy: 'Approved by',
  rejectedBy: 'Rejected by',

  // Sample Reasons (từ hình ảnh)
  taskReason: 'Task: EH-6464, EH-6465, EH-6566',
  workFromHomeReason: 'Work from home do thời tiết',
  remoteMorningReason: 'Remote buổi sáng do đường đến công ty bị ngập',

  // Time Period Filter
  thisMonth: 'This month',
  lastMonth: 'Last month',
  lastThreeMonths: 'Last three months',
  thisYear: 'This year',
  
  // Filter Actions
  reset: 'Reset',
  apply: 'Apply',
};
