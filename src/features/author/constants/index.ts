import type { AuthorDetail } from '@/features/author/types/author';
import type { Post } from '@/features/author/types/post';

export const MOCK_AUTHOR_DETAIL: AuthorDetail = {
  id: 'au1',
  avatarUrl: 'https://i.im.ge/2025/09/08/ns6wAf.author.png',
  displayName: 'Jane Smith',
  username: '@janesmith',
  description:
    'Passionate advocate for youth sports programs and fitness, inspiring the next generation of athletes.',
  storiesCount: 43,
  followersCount: 342,
  followingCount: 34,
};

export const MOCK_POSTS = [
  {
    id: 'p1',
    postImageUrl: 'https://i.im.ge/2025/09/06/nqMSG0.post1.jpeg',
    title: 'Sport and Society: How Major Events Impact Global Culture',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
    topic: 'world',
  },
  {
    id: 'p2',
    postImageUrl: 'https://i.im.ge/2025/09/06/nqM0cS.post2.jpeg',
    title: "Why Sport Psychology is Crucial for Elite Athletes ' Success",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 7 * 3).toISOString(),
    topic: 'sport',
  },
  {
    id: 'p3',
    postImageUrl: 'https://i.im.ge/2025/09/06/nqMtK8.post3.jpeg',
    title: 'The Evolution of Sport: How Technology is Shaping the Future',
    createdAt: new Date(Date.now() - 1000 * 60 * 60).toISOString(),
    topic: 'tech',
  },
] as const satisfies readonly Post[];
