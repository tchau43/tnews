import type { INews } from '@/features/news/types/type';

export type TrendingItemProps = {
  title?: string;
  data: INews[];
  onPressItem?: (item: INews) => void;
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

export type NotificationItem = {
  id: string;
  title: string;
  description: string;
  time: string;
  createdAt: string;
  iconUri?: string;
  read?: boolean;
};

export type NotificationSection = {
  title: string;
  data: NotificationItem[];
};

export type Post = {
  id?: string;
  createdAt?: string;
  updatedAt?: string;
  content?: string;
  imageUrl?: string;
  source?: string;
  sourceUrl?: string;
  sourceId?: string;
  author?: string;
  authorUrl?: string;
};

export type ApiResponse<T = any> = {
  data: T;
  statusCode: number;
  message: string;
  timestamp: string;
};
