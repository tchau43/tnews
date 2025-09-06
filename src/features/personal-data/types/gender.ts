export enum Gender {
  MALE = 'male',
  FEMALE = 'female',
}

export const GENDER_LABELS = {
  [Gender.MALE]: 'Male',
  [Gender.FEMALE]: 'Female',
} as const;
