// src/features/news/hooks/usePostBookmarks.ts
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { postBookmark } from '../api/Bookmarks/postBookmarks';

export const usePostBookmark = () => {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: (postId: string) => {
      console.log('🔄 usePostBookmark called with:', postId);
      return postBookmark(postId);
    },
    onSuccess: data => {
      console.log('✅ usePostBookmark success:', data);
      qc.invalidateQueries({ queryKey: ['bookmarks'] });
    },
    onError: error => {
      console.error('❌ usePostBookmark error:', error);
    },
  });
};
