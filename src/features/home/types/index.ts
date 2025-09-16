export type NewsItem = {
  id: string;
  title: string;
  imageUrl: string;
  timeText: string;
  readTimeText: string;
  category?: string;
};

export type TrendingItem = {
  id: string;
  rank: number;
  author: string;
  authorAvatar: string;
  title: string;
  timeText: string;
  category: string;
};

export type TrendingItemProps = {
  title?: string;
  data: TrendingItem[];
  onPressItem?: (item: TrendingItem) => void;
  onPressSeeAll?: () => void;
};

export type IconProps = {
  size?: number;
  color?: string;
};

export type CategoryId =
  | 'all'
  | 'sports'
  | 'business'
  | 'montserrat'
  | 'technology'
  | 'science'
  | 'world'
  | 'entertainment';

export type Category = {
  id: CategoryId;
  label: string;
};

export type EventCardItem = {
  imageUrl: string;
  category: string;
  title: string;
  timeText: string;
  readTimeText: string;
};

export type RecentNewsItem = {
  id: string;
  title: string;
  imageUrl: string;
  timeText: string;
  category: string;
};

export type TrendingNewsItem = {
  id: string;
  rank: number;
  author: string;
  authorAvatar: string;
  title: string;
  timeText: string;
  category: string;
};

export type NotificationItem = {
  id: string;
  title: string;
  description: string;
  time: string;
  createdAt: string;
  iconUri?: string;
};

export type NotificationSection = {
  title: string;
  data: NotificationItem[];
};

// Một item trong mảng "data"
export type Post = {
  id: string;
  createdAt: string; // ISO date string
  updatedAt: string; // ISO date string
  content: string;
  imageUrl: string;
  source: string;
  sourceUrl: string;
  sourceId: string;
  author: string;
  authorUrl: string | null; // có thể null
};

// Response tổng thể
export type ApiResponse<T = any> = {
  data: T;
  statusCode: number;
  message: string;
  timestamp: string;
};
