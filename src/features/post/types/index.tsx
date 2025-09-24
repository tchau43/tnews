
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
