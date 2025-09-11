import type { Publisher } from '../types/publishers';

export const MOCK_PUBLISHERS = [
  {
    id: 'p1',
    avatarUrl: 'https://i.im.ge/2025/09/10/naWHrF.pu1.jpeg',
    name: 'BBC News',
    postNum: 47300000,
  },
  {
    id: 'p2',
    avatarUrl: 'https://i.im.ge/2025/09/10/naWp0K.pu2.jpeg',
    name: 'Fox News',
    postNum: 32000000,
    isFollowing: true,
  },
  {
    id: 'p3',
    avatarUrl: 'https://i.im.ge/2025/09/10/naWvg9.pu3.jpeg',
    name: 'CNN',
    postNum: 18000000,
  },
  {
    id: 'p4',
    avatarUrl: 'https://i.im.ge/2025/09/10/naWp0K.pu2.jpeg',
    name: 'Al Jazeera',
    postNum: 32000000,
    isFollowing: true,
  },
  {
    id: 'p5',
    avatarUrl: 'https://i.im.ge/2025/09/10/naWHrF.pu1.jpeg',
    name: 'Reuters',
    postNum: 32000000,
  },
  {
    id: 'p6',
    avatarUrl: 'https://i.im.ge/2025/09/10/naWvg9.pu3.jpeg',
    name: 'Bloomberg',
    postNum: 20000,
  },
  {
    id: 'p7',
    avatarUrl: 'https://i.im.ge/2025/09/10/naWp0K.pu2.jpeg',
    name: 'USA Today',
    postNum: 42000,
  },
] as const satisfies readonly Publisher[];
