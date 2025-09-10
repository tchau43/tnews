import { Publisher } from '../types/publishers';

export const MOCK_PUBLISHERS = [
  {
    id: 'p1',
    avatarUrl: 'https://i.im.ge/2025/09/10/naWHrF.pu1.jpeg',
    name: 'bbc news',
    postNum: 47300000,
  },
  {
    id: 'p2',
    avatarUrl: 'https://i.im.ge/2025/09/10/naWp0K.pu2.jpeg',
    name: 'fox news',
    postNum: 32000000,
    isFollowing: true,
  },
  {
    id: 'p3',
    avatarUrl: 'https://i.im.ge/2025/09/10/naWvg9.pu3.jpeg',
    name: 'cnn news',
    postNum: 18000000,
  },
  {
    id: 'p4',
    avatarUrl: 'https://i.im.ge/2025/09/10/naWp0K.pu2.jpeg',
    name: 'ai jazeera',
    postNum: 32000000,
    isFollowing: true,
  },
  {
    id: 'p5',
    avatarUrl: 'https://i.im.ge/2025/09/10/naWHrF.pu1.jpeg',
    name: 'reuters',
    postNum: 32000000,
  },
  {
    id: 'p6',
    avatarUrl: 'https://i.im.ge/2025/09/10/naWvg9.pu3.jpeg',
    name: 'bloomberge',
    postNum: 20000,
  },
  {
    id: 'p7',
    avatarUrl: 'https://i.im.ge/2025/09/10/naWp0K.pu2.jpeg',
    name: 'usa today',
    postNum: 42000,
  },
] as const satisfies readonly Publisher[];
