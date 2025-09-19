import { ImageSourcePropType } from 'react-native';

export type PublisherDetail = {
  id: string;
  avatar?: ImageSourcePropType;
  name: string;
  isFollowed?: boolean;
  storiesCount: number;
  followersCount: number;
  clickable?: boolean;
};
