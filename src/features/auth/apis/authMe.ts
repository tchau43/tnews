import apiManager from '@/managers/APIManager';
import type { User } from '@/types/types';

export async function getMe(): Promise<User> {
  const res = await apiManager.get<User>('/api/auth/me');

  if (res.response?.data) return res.response.data;
  throw new Error(res.error?.message || 'Failed to fetch /auth/me');
}