import type { ApiResponse, Reactions } from '@/features/saved/types/api';
import apiClient from '@/lib/axios';

export type Params = { reactionsId: Reactions; type?: string };

export const getReactions = async ({ reactionsId, type }: Params) => {
  const { data } = await apiClient.get<ApiResponse<Reactions>>(
    `/api/reactions/${reactionsId}`,
    { params: { type } },
  );
  return data;
};
