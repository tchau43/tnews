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
  createdAt: string; // ISO date string
  updatedAt: string; // ISO date string
  content: string;
  imageUrl: string;
  source: string;
  sourceUrl: string;
  sourceId: string;
  author: string;
  authorUrl: string | null;
  reactionCount: number;
  isReacted: boolean;
  isBookmarked: boolean;
};

export type GetParamsPostDetails = {
  postId: string;
  userId?: string;
};

export type getParamsPostReactions = {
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

/*
  {
      "data": [
        {
          "id": "a0c83f2d-7fa2-4ad2-ac00-7b08e5cad3a8",
          "createdAt": "2023-01-01T00:00:00Z",
          "updatedAt": "2023-01-01T00:00:00Z",
          "post": {
            "id": "a0c83f2d-7fa2-4ad2-ac00-7b08e5cad3a8",
            "createdAt": "2023-01-01T00:00:00Z",
            "updatedAt": "2023-01-01T00:00:00Z",
            "content": "Content about AI that is very detailed...",
            "imageUrl": "https://example.com/image.jpg",
            "source": "medium",
            "sourceUrl": "https://vnexpress.net/ai-thay-doi-the-gioi-123456.html",
            "sourceId": "vnexpress-123456",
            "originalAuthor": "author-name",
            "originalAuthorUrl": "https://vnexpress.net/tac-gia/nguyenvana",
            "userId": "18f50f6d-1f40-4c8c-83d4-e999aeafd393",
            "sourceLink": "https://techcrunch.com/ai-news"
          },
          "user": {
            "id": "a0c83f2d-7fa2-4ad2-ac00-7b08e5cad3a8",
            "createdAt": "2023-01-01T00:00:00Z",
            "updatedAt": "2023-01-01T00:00:00Z",
            "discordId": "123456789012345678",
            "email": "user@example.com",
            "name": "John Doe",
            "phone": "+1234567890"
          }
        }
      ],
      "pagination": {
        "limit": 0,
        "afterCursor": "string",
        "beforeCursor": "string",
        "totalRecords": 0
      },
      "statusCode": 0,
      "message": "string",
      "timestamp": "2025-09-11T03:01:59.060Z"
    }
    */
