import { apiClient } from '@/lib/axios';
import type {
  ApiResponse,
  GetParamsPostDetails,
  PostDetail,
} from '../../../saved/types/api';

export const getNewsDetails = async (
  params: GetParamsPostDetails,
): Promise<ApiResponse<PostDetail>> => {
  console.log(params);
  const { data } = await apiClient.get<ApiResponse<PostDetail>>(
    `/api/posts/${params.postId}`,
    {
      params: {
        userId: params.userId,
      },
    },
  );

  return data;
};
