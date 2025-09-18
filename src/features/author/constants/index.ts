import type { Post } from '@/features/author/types/post';
import type { PublisherDetail } from '../types/publisher';

export const MOCK_PUBLISHER_DETAIL: PublisherDetail = {
  id: 'pu1',
  avatarUrl: 'https://i.im.ge/2025/09/10/naWHrF.pu1.jpeg',
  name: 'BBC News',
  storiesCount: 3,
  isFollowed: false,
  followersCount: 342,
};

export const MOCK_POSTS = [
  {
    id: 'p1',
    publisherId: MOCK_PUBLISHER_DETAIL.id,
    postImageUrl: 'https://i.im.ge/2025/09/06/nqMSG0.post1.jpeg',
    title: 'Sport and Society: How Major Events Impact Global Culture',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
    readMins: 1,
  },
  {
    id: 'p2',
    publisherId: MOCK_PUBLISHER_DETAIL.id,
    postImageUrl: 'https://i.im.ge/2025/09/06/nqM0cS.post2.jpeg',
    title: "Why Sport Psychology is Crucial for Elite Athletes ' Success",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 7 * 3).toISOString(),
    readMins: 3,
  },
  {
    id: 'p3',
    publisherId: MOCK_PUBLISHER_DETAIL.id,
    postImageUrl: 'https://i.im.ge/2025/09/06/nqMtK8.post3.jpeg',
    title: 'The Evolution of Sport: How Technology is Shaping the Future',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 7 * 30).toISOString(),
    readMins: 10,
  },
  {
    id: 'p4',
    publisherId: MOCK_PUBLISHER_DETAIL.id,
    postImageUrl: 'https://i.im.ge/2025/09/06/nqMtK8.post3.jpeg',
    title: 'The Evolution of Sport: How Technology is Shaping the Future',
    createdAt: new Date(Date.now() - 1000 * 60 * 60).toISOString(),
    readMins: 15,
  },
  {
    id: 'p5',
    publisherId: MOCK_PUBLISHER_DETAIL.id,
    postImageUrl: 'https://i.im.ge/2025/09/06/nqM0cS.post2.jpeg',
    title: 'The Evolution of Sport: How Technology is Shaping the Future',
    createdAt: new Date(Date.now() - 1000 * 60 * 60).toISOString(),
    readMins: 2,
  },
  {
    id: 'p6',
    publisherId: MOCK_PUBLISHER_DETAIL.id,
    postImageUrl: 'https://i.im.ge/2025/09/06/nqM0cS.post2.jpeg',
    title: 'The Evolution of Sport: How Technology is Shaping the Future',
    createdAt: new Date(Date.now() - 1000 * 60 * 60).toISOString(),
    readMins: 8,
  },
  {
    id: 'p7',
    publisherId: MOCK_PUBLISHER_DETAIL.id,
    postImageUrl: 'https://i.im.ge/2025/09/06/nqM0cS.post2.jpeg',
    title: 'The Evolution of Sport: How Technology is Shaping the Future',
    createdAt: new Date(Date.now() - 1000 * 60 * 60).toISOString(),
    readMins: 20,
  },
  {
    id: 'p8',
    publisherId: MOCK_PUBLISHER_DETAIL.id,
    postImageUrl: 'https://i.im.ge/2025/09/06/nqM0cS.post2.jpeg',
    title: 'The Evolution of Sport: How Technology is Shaping the Future',
    createdAt: new Date(Date.now() - 1000 * 60 * 60).toISOString(),
    readMins: 5,
  },
] as const satisfies readonly Post[];
