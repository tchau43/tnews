import type { Bookmark } from './api';

export interface INews {
  id: number;
  imageUrl: string;
  title: string;
  authorName: string;
  readMins: number;
}

// đinh nghĩa type cho bookmarkCardItem

export type BookmarkCardItem = {
  id: string;
  imageUrl?: string;
  title: string;
  authorName: string;
  readMins: number;
  source: string;
  sourceUrl: string;
  createdAt: string;
};

export const toBookmarkCardItem = (b: Bookmark): BookmarkCardItem => ({
  id: b.id,
  imageUrl: b.post?.imageUrl || '',
  title: b.post?.content || '',
  authorName: b.post?.originalAuthor || '',
  readMins: Math.max(1, Math.ceil((b.post?.content?.length || 0) / 500)), // ước lượng
  source: b.post?.source || '',
  sourceUrl: b.post?.sourceUrl || '',
  createdAt: b.createdAt,
});
