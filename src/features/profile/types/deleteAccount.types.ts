export const DELETE_REASONS = {
  noLongerUsing: 'noLongerUsing',
  foundABetter: 'foundABetter',
  privacyConcerns: 'privacyConcerns',
  tooManyEmailNoti: 'tooManyEmailNoti',
  difficultyNavigating: 'difficultyNavigating',
  securityConcerns: 'securityConcerns',
  personalReasons: 'personalReasons',
  other: 'other',
} as const;

export type DeleteReason = keyof typeof DELETE_REASONS;
