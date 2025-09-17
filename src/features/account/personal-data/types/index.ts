export type User = {
  id: string;
  createdAt: string; // ISO date string
  updatedAt: string; // ISO date string
  discordId: string | null;
  email: string;
  name: string;
  phone: string;
};

export type GetParamsPatchUser = {
  name: string;
  phone: string;
  avatar: string;
  email: string;
  dateOfBirth: string; // ISO format: YYYY-MM-DD
  gender: 'male' | 'female' | 'other';
};

export enum Gender {
  MALE = 'male',
  FEMALE = 'female',
  OTHER = 'other',
}

export enum EmploymentStatus {
  FULL_TIME = 'Full-time',
  PART_TIME = 'Part-time',
  PROBATIONARY = 'Probationary',
  CONTRACT = 'Contract',
  INTERN = 'Intern'
}

export interface AccountInfo {
  displayName: string;
  userName: string;
  discordId: string;
}

export interface EmployeeInfo {
  fullName: string;
  dateOfBirth: string;
  gender: Gender;
  hometown: string;
  nationalIdNumber: string;
  phoneNumber: string;
  jobTitle: string;
  dateOfJoining: string;
  employmentStatus: EmploymentStatus[];
}

export interface PersonalData {
  account: AccountInfo;
  employee: EmployeeInfo;
  avatar: string;
  name: string;
}