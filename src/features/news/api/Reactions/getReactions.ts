import type { ApiResponse, Reactions } from '@/features/saved/types/api';
import { GetReactionsParams } from '@/features/saved/types/api';
import { apiClient } from '@/lib/axios';
export type params = {
  reactionsId: string;
  type?: string;
};

export const getReactions = async (
  params: GetReactionsParams,
): Promise<ApiResponse<Reactions>> => {
  const { data } = await apiClient.get<ApiResponse<Reactions>>(
    `/api/reactions/${params.reactionsId}`,
    {
      params: {
        type: params.type,
      },
    },
  );
  return data;
};
