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

export const DELETE_REASONS_ORDERED: readonly DeleteReason[] = [
  'noLongerUsing',
  'foundABetter',
  'privacyConcerns',
  'tooManyEmailNoti',
  'difficultyNavigating',
  'securityConcerns',
  'personalReasons',
  'other',
] as const;
