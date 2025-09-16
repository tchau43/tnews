import { useMutation, useQueryClient } from '@tanstack/react-query';
import { deleteBookmark2 } from '../api/Bookmarks/deleteBookmarks';

export const useDeleteBookmarks = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (bookmarkId: string) => deleteBookmark2(bookmarkId),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['bookmarks'] });
    },
    onError: error => {
      console.error('❌ useDeleteBookmarks error:', error);
    },
  });
};
