import type { ImageSourcePropType } from 'react-native';

export type ExploreThemeBg = '#FFFFFF' | '#0D0D12';
export type ExploreThemeColor = 'light' | 'dark';
export type ExploreThemeSocial = 'light' | 'dark';

export interface INews {
  id: string;
  createdAt: string;
  updatedAt: string;
  content: string;
  imageUrl: string;
  source: string;
  sourceUrl?: string;
  sourceId?: string;
  author?: string;
  authorUrl?: string;
  comments: any[];
  reactions: any[];
}

export type SuggestedPublisher = {
  id: string;
  avatar: ImageSourcePropType;
  name: string;
  tag: string;
  storiesCount?: number;
};
