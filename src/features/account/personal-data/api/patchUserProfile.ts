import { ApiResponse } from '@/features/home/types';
import apiClient from '@/lib/axios';
import type { GetParamsPatchUser } from '../types';
import { User } from '../types';

export const patchUserProfile = async (
  params: GetParamsPatchUser,
): Promise<ApiResponse<User>> => {
  const { data } = await apiClient.patch<ApiResponse<User>>(`/api/users`, {
    name: params.name,
    phone: params.phone,
    email: params.email,
    avatar: params.avatar,
    dateOfBirth: params.dateOfBirth,
    gender: params.gender,
  });
  return data;
};
