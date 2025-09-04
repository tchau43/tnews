import type { TopicItemProps } from '@/types/topic';
import { MOCK_TOPICS } from '../constants';

export const getTopics = async (): Promise<TopicItemProps[]> => {
  await new Promise(resolve => setTimeout(resolve, 600));
  return MOCK_TOPICS;
};
