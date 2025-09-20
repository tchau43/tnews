import apiManager from '@/managers/APIManager';
import type { User } from '@/types/user';
import type { UpdateUserProfileRequest } from '../types';

const ENDPOINT = '/api/users';

export async function updateUserProfile(
  data: UpdateUserProfileRequest,
): Promise<User> {
  const res = await apiManager.patch<User>(ENDPOINT, data);
  console.log('res', res);
  if (res.response?.data) return res.response.data;
  throw res.error.data.details;
}
