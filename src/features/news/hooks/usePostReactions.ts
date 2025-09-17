import { useMutation, useQueryClient } from '@tanstack/react-query';
import { postReactions } from '../api/Reactions/postReactions';

type PostReactionsParams = {
  postId: string;
  type: string;
};

export const usePostReactions = () => {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: (params: PostReactionsParams) => {
      console.log('🔄 usePostReactions called with:', params);
      return postReactions(params);
    },
    onSuccess: data => {
      console.log('✅ usePostReactions success:', data);
      qc.invalidateQueries({ queryKey: ['reactions'] });
    },
    onError: error => {
      console.error('❌ usePostReactions error:', error);
    },
  });
};
