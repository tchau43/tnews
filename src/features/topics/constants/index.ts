import type { Topic } from '@/types/topic';

export const MOCK_TOPICS = [
  {
    id: 1,
    name: 'politics',
    postNum: 47300000,
  },
  {
    id: 2,
    name: 'world news',
    postNum: 32000000,
  },
  {
    id: 3,
    name: 'sports',
    postNum: 18000000,
  },
  {
    id: 4,
    name: 'entertainment',
    postNum: 32000000,
  },
  {
    id: 5,
    name: 'science',
    postNum: 32000000,
  },
  {
    id: 6,
    name: 'health',
    postNum: 20000,
  },
  {
    id: 7,
    name: 'technology',
    postNum: 42000,
  },
  {
    id: 8,
    name: 'business',
    postNum: 20000000,
  },
  {
    id: 9,
    name: 'economy',
    postNum: 26000,
  },
] as const satisfies readonly Topic[];
