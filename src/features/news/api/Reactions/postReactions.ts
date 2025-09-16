import { ApiResponse } from '@/features/home/types';
import { GetParamsPostReactions, Reactions } from '@/features/saved/types/api';
import apiClient from '@/lib/axios';
export const postReactions = async (
  params: GetParamsPostReactions,
): Promise<ApiResponse<Reactions>> => {
  console.log(params);
  const { data } = await apiClient.post<ApiResponse<Reactions>>(
    `/api/reactions`,
    {
      postId: params.postId,
      type: params.type,
    },
  );
  return data;
};
