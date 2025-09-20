// Base response structure
export type ApiResponse<T = any> = {
  data: T;
  pagination?: {
    limit: number;
    afterCursor?: string;
    beforeCursor?: string;
    totalRecords: number;
  };
  statusCode: number;
  message: string;
  timestamp: string;
};

export type Reactions = {
  id: string;
  createdAt: string;
  updatedAt: string;
  type: string;
  post: PostReactions;
  user: User;
};

// Error response structure
export type ApiError = {
  timestamp: string;
  statusCode: number;
  error: string;
  errorCode: string;
  message: string;
  details?: Array<{
    property: string;
    code: string;
    message: string;
  }>;
};

// Bookmark types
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

export type PostReactions = {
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
};

export type PostDetail = {
  id: string;
  content: string;
  imageUrl: string;
  source: string;
  sourceUrl: string;
  sourceId: string;
  author: string;
  authorUrl: string | null;
  createdAt: string;
  updatedAt: string;
  reactionCount: number;
  isReacted: boolean;
  isBookmarked: boolean;
  userBookmark: UserBookmark | null;
};

export type UserBookmark = {
  id: string;
  createdAt: string;
  updatedAt: string;
  post: {
    id: string;
    createdAt: string;
    updatedAt: string;
    content: string;
    imageUrl: string;
    source: string;
    sourceUrl: string;
    sourceId: string;
    author: string;
    authorUrl: string | null;
  };
  user: {
    id: string;
    createdAt: string;
    updatedAt: string;
    discordId: string | null;
    email: string;
    name: string;
    phone: string | null;
  };
};

export type GetParamsPostDetails = {
  postId: string;
  userId?: string;
};

export type GetParamsPostReactions = {
  postId: string;
  type: string;
};

export type User = {
  id: string;
  createdAt: string;
  updatedAt: string;
  discordId: string;
  email: string;
  name: string;
  phone: string;
};

export type Bookmark = {
  id: string;
  createdAt: string;
  updatedAt: string;
  post: Post;
  user: User;
};

// Query parameters
export type GetBookmarksParams = {
  limit?: number;
  afterCursor?: string;
  beforeCursor?: string;
};
export type GetReactionsParams = {
  reactionsId: string;
  type?: string;
};

// Query config types
export type QueryConfig<T extends (...args: any[]) => any> = Omit<
  ReturnType<T>,
  'queryKey' | 'queryFn'
>;

export type MutationConfig<
  MutationFnType extends (...args: any) => Promise<any>,
> = {
  onSuccess?: (data: any) => void;
  onError?: (error: any) => void;
};
