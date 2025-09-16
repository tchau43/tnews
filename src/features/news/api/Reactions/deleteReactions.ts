import { ApiResponse } from '@/features/saved/types/api';
import { apiClient } from '@/lib/axios';
import { getParamsPostReactions, Reactions } from './../../../saved/types/api';

export const deleteReactions = async (
  params: getParamsPostReactions,
): Promise<ApiResponse<Reactions>> => {
  const { data } = await apiClient.delete<ApiResponse<Reactions>>(
    `/api/reactions`,
    {
      data: {
        postId: params.postId,
        type: params.type,
      },
    },
  );
  return data;
};
