export type ApiPostBookmarkResponse<T = any> = {
  data: T;
  statusCode: number;
  message: string;
  timestamp: string;
};

export type Reactions = {
  count: number;
};

export type Bookmark = {
  id: string;
  createdAt: string;
  updatedAt: string;
  post: Post;
  user: User;
};

export type Post = {
  id: string;
  createdAt: string;
  updatedAt: string;
  content: string;
  imageUrl?: string;
  source: string;
  sourceUrl: string;
  sourceId: string;
  author: string;
  authorUrl: string;
  userId: string;
  sourceLink: string;
};
export type User = {
  id: string;
  createAt: string;
  updateAt: string;
  discordId: string | null;
  email: string;
  name: string;
  phone: string | null;
};

export type GetRequestBody = {
  postId: string;
};

export type NewsApiItem = {
  id: string;
  author: string;
  authorUrl: string | null;
  content: string;
  createdAt: string; // ISO datetime
  updatedAt: string; // ISO datetime
  imageUrl: string;
  source: string;
  sourceId: string;
  sourceUrl: string;
};

export type UiNews = {
  id: string;
  title: string;
  image: string;
  timeAgo: number;
  timeRead: number;
};
