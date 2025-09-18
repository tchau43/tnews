export type User = {
  id: string;
  discordId?: string;
  name: string;
  displayName?: string;
  phone?: string;
  email?: string;
  dateOfBirth?: string;
  dateFormat?: string;
  gender?: Gender;
  avatar?: string;
  homeTown?: string;
  nationalIdNumber?: string;
  jobTitle?: string;
  dateOfJoining?: string;
  userRoles?: UserRole;
};

export enum Gender {
  MALE = 'male',
  FEMALE = 'female',
  OTHER = 'other',
}

export type UserRole = {
  id: string;
  name: string;
  description?: string;
};
