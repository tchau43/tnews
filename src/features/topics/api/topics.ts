import type { TopicItemProps } from '../components/TopicItem';
import { MOCK_TOPICS } from '../constants';

export const getTopics = async (): Promise<readonly TopicItemProps[]> => {
  await new Promise(resolve => setTimeout(resolve, 600));
  return MOCK_TOPICS;
};
