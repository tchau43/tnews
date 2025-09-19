import type { ApiResponse, PostDetail } from '@/features/saved/types/api';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { postReactions } from '../api/Reactions/postReactions';

type PostReactionsParams = {
  postId: string;
  type: string;
};

export const usePostReactions = () => {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: (params: PostReactionsParams) => postReactions(params),

    // Optimistic update: +1 reactionCount, isReacted = true
    onMutate: async vars => {
      await qc.cancelQueries({ queryKey: ['newsDetails'] });

      // Lưu snapshot để rollback khi lỗi
      const prevDetails = qc.getQueriesData<ApiResponse<PostDetail>>({
        queryKey: ['newsDetails'],
      });

      // Update mọi cache newsDetails có postId trùng
      prevDetails.forEach(([key, cached]) => {
        const params = Array.isArray(key) ? (key[1] as any) : undefined;
        if (!params || params.postId !== vars.postId) return;

        qc.setQueryData<ApiResponse<PostDetail>>(key, old => {
          if (!old?.data) return old;
          const current = old.data;
          return {
            ...old,
            data: {
              ...current,
              isReacted: true,
              reactionCount: (current.reactionCount ?? 0) + 1,
            },
          };
        });
      });

      // Trả về context để rollback
      return { prevDetails };
    },

    // Rollback nếu lỗi
    onError: (_err, vars, ctx) => {
      ctx?.prevDetails?.forEach(([key, prev]) => {
        const params = Array.isArray(key) ? (key[1] as any) : undefined;
        if (!params || params.postId !== vars.postId) return;
        qc.setQueryData(key, prev);
      });
    },

    // Xác nhận dữ liệu hoặc làm tươi nhẹ sau khi server phản hồi
    onSettled: (_data, _error, vars) => {
      // Chỉ invalidate các newsDetails của postId này (tránh refetch toàn bộ)
      const keys = qc
        .getQueryCache()
        .findAll({ queryKey: ['newsDetails'] })
        .map(q => q.queryKey)
        .filter(k => Array.isArray(k) && (k[1] as any)?.postId === vars.postId);

      keys.forEach(k => qc.invalidateQueries({ queryKey: k }));
    },
  });
};
