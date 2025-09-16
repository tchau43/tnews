import { useMutation, useQueryClient } from '@tanstack/react-query';
import { deleteReactions } from '../api/Reactions/deleteReactions';

type PostReactionsParams = {
  postId: string;
  type: string;
};

export const useDeleteReactions = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (params: PostReactionsParams) => {
      console.log('🔄 useDeleteReactions called with:', params);
      return deleteReactions(params);
    },
    onSuccess: data => {
      console.log('✅ useDeleteReactions success:', data);
      qc.invalidateQueries({ queryKey: ['reactions'] });
    },
    onError: error => {
      console.error('❌ useDeleteReactions error:', error);
    },
  });
};
