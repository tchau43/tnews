import type { ApiResponse, PostDetail } from '@/features/saved/types/api';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { deleteReactions } from '../api/Reactions/deleteReactions';

type DeleteReactionsParams = {
  postId: string;
  type: string;
};

export const useDeleteReactions = () => {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: (params: DeleteReactionsParams) => deleteReactions(params),

    onMutate: async vars => {
      await qc.cancelQueries({ queryKey: ['newsDetails'] });

      const prevDetails = qc.getQueriesData<ApiResponse<PostDetail>>({
        queryKey: ['newsDetails'],
      });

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
              isReacted: false,
              reactionCount: Math.max(0, (current.reactionCount ?? 0) - 1),
            },
          };
        });
      });

      return { prevDetails };
    },

    onError: (_err, vars, ctx) => {
      ctx?.prevDetails?.forEach(([key, prev]) => {
        const params = Array.isArray(key) ? (key[1] as any) : undefined;
        if (!params || params.postId !== vars.postId) return;
        qc.setQueryData(key, prev);
      });
    },

    onSettled: (_data, _error, vars) => {
      const keys = qc
        .getQueryCache()
        .findAll({ queryKey: ['newsDetails'] })
        .map(q => q.queryKey)
        .filter(k => Array.isArray(k) && (k[1] as any)?.postId === vars.postId);

      keys.forEach(k => qc.invalidateQueries({ queryKey: k }));
    },
  });
};
