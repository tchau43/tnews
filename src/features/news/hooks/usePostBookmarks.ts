// src/features/news/hooks/usePostBookmarks.ts
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { postBookmark } from '../api/Bookmarks/postBookmarks';

export const usePostBookmark = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (postId: string) => postBookmark(postId),
    onSuccess: () => {
      // làm mới danh sách saved sau khi thêm
      qc.invalidateQueries({ queryKey: ['bookmarks'] });
    },
  });
};
