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
