export type GetPostsParams = {
  afterCursor?: string;
  beforeCursor?: string;
  limit?: number;
  q?: string;
  sortBy?: string;
  order?: 'asc' | 'desc';
  source?: string;
};

export type Post = {
  id: string;
  createdAt: string;
  updatedAt: string;
  content: string;
  imageUrl: string | null;
  source: string;
  sourceUrl: string;
  sourceId: string;
  author: string;
  authorUrl: string | null;
};
