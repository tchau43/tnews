import type { Gender } from '@/types/user';

export type GetParamsPatchUser = {
  name: string;
  phone: string;
  avatar: string;
  email: string;
  dateOfBirth: string; // ISO format: YYYY-MM-DD
  gender: 'male' | 'female' | 'other';
};

export interface UpdateUserProfileRequest {
  name?: string;
  phone?: string;
  avatar?: string;
  email?: string;
  dateOfBirth?: string;
  gender?: Gender;
}
