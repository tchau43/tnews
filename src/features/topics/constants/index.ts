import type { TopicItemProps } from '@/types/topic';

export const MOCK_TOPICS = [
  {
    id: 1,
    name: 'politics',
    postNum: '47.3M',
  },
  {
    id: 2,
    name: 'world news',
    postNum: '32M',
  },
  {
    id: 3,
    name: 'sports',
    postNum: '18M',
  },
  {
    id: 4,
    name: 'entertainment',
    postNum: '32M',
  },
  {
    id: 5,
    name: 'science',
    postNum: '32M',
  },
  {
    id: 6,
    name: 'health',
    postNum: '20K',
  },
  {
    id: 7,
    name: 'technology',
    postNum: '42K',
  },
  {
    id: 8,
    name: 'business',
    postNum: '20M',
  },
  {
    id: 9,
    name: 'economy',
    postNum: '26K',
  },
] as const satisfies readonly TopicItemProps[];
