import type { SuggestedPublisher } from '../types';

export const SuggestedCreators: ReadonlyArray<SuggestedPublisher> = [
  {
    id: 'p1',
    avatar: require('@/assets/images/bbc-news.png'),
    name: 'BBC News',
    tag: 'bbcnews',
  },
  {
    id: 'p2',
    avatar: require('@/assets/images/fox-news.png'),
    name: 'Fox News',
    tag: 'foxnews',
  },
  {
    id: 'p3',
    avatar: require('@/assets/images/cnn-news.png'),
    name: 'CNN News',
    tag: 'cnnnews',
  },
];
