import type { StyleProp, ViewStyle } from 'react-native';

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
  width?: number;
  height?: number;
  color?: string;
  strokeWidth?: number;
  style?: StyleProp<ViewStyle>;
};
