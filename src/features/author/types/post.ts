import { ImageSourcePropType } from 'react-native';

export type Post = {
  id: string;
  publisherId: string;
  postImage: ImageSourcePropType;
  title: string;
  createdAt: string;
  readMins: number;
};
