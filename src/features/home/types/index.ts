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
};

export type NotificationSection = {
  title: string;
  data: NotificationItem[];
};
