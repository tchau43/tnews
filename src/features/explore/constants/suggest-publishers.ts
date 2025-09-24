import type { SuggestedPublisher } from '../types';

export const SuggestedCreators: ReadonlyArray<SuggestedPublisher> = [
  {
    id: 'pu1',
    avatar: require('@/assets/images/bbc-news.png'),
    name: 'BBC News',
    tag: 'bbcnews',
  },
  {
    id: 'pu2',
    avatar: require('@/assets/images/fox-news.png'),
    name: 'Fox News',
    tag: 'foxnews',
  },
  {
    id: 'pu3',
    avatar: require('@/assets/images/cnn-news.png'),
    name: 'CNN News',
    tag: 'cnnnews',
  },
];
