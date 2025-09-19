import type { Post } from '@/features/author/types/post';
import type { PublisherDetail } from '../types/publisher';

export const MOCK_PUBLISHER_DETAIL: PublisherDetail = {
  id: 'pu1',
  avatar: require('@/assets/images/bbc-news.png'),
  name: 'BBC News',
  storiesCount: 3,
  isFollowed: false,
  followersCount: 342,
};

export const MOCK_POSTS = [
  {
    id: 'p1',
    publisherId: MOCK_PUBLISHER_DETAIL.id,
    postImage: require('@/assets/images/post1.jpg'),
    title:
      'Sport and Society: How Major Events Impact Global Culture and Shape Identities, Economies, and International Relations Across Diverse Communities',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
    readMins: 1,
  },
  {
    id: 'p2',
    publisherId: MOCK_PUBLISHER_DETAIL.id,
    postImage: require('@/assets/images/post2.jpg'),
    title: "Why Sport Psychology is Crucial for Elite Athletes ' Success",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 7 * 3).toISOString(),
    readMins: 3,
  },
  {
    id: 'p3',
    publisherId: MOCK_PUBLISHER_DETAIL.id,
    postImage: require('@/assets/images/post3.jpg'),
    title:
      'The Evolution of Sport: How Technology is Shaping the Future of Performance, Fan Engagement, and the Global Sporting Experience',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 7 * 30).toISOString(),
    readMins: 10,
  },
  {
    id: 'p4',
    publisherId: MOCK_PUBLISHER_DETAIL.id,
    postImage: require('@/assets/images/post3.jpg'),
    title:
      'Sport and Society: How Major Events Impact Global Culture and Shape Identities, Economies, and International Relations Across Diverse Communities',
    createdAt: new Date(Date.now() - 1000 * 60 * 60).toISOString(),
    readMins: 15,
  },
  {
    id: 'p5',
    publisherId: MOCK_PUBLISHER_DETAIL.id,
    postImage: require('@/assets/images/post2.jpg'),
    title: 'The Evolution of Sport: How Technology is Shaping the Future',
    createdAt: new Date(Date.now() - 1000 * 60 * 60).toISOString(),
    readMins: 2,
  },
  {
    id: 'p6',
    publisherId: MOCK_PUBLISHER_DETAIL.id,
    postImage: require('@/assets/images/post1.jpg'),
    title: 'The Evolution of Sport: How Technology is Shaping the Future',
    createdAt: new Date(Date.now() - 1000 * 60 * 60).toISOString(),
    readMins: 8,
  },
  {
    id: 'p7',
    publisherId: MOCK_PUBLISHER_DETAIL.id,
    postImage: require('@/assets/images/post3.jpg'),
    title: 'The Evolution of Sport: How Technology is Shaping the Future',
    createdAt: new Date(Date.now() - 1000 * 60 * 60).toISOString(),
    readMins: 20,
  },
  {
    id: 'p8',
    publisherId: MOCK_PUBLISHER_DETAIL.id,
    postImage: require('@/assets/images/post2.jpg'),
    title: 'The Evolution of Sport: How Technology is Shaping the Future',
    createdAt: new Date(Date.now() - 1000 * 60 * 60).toISOString(),
    readMins: 5,
  },
] as const satisfies readonly Post[];
