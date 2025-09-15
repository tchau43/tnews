import type { Topic } from '../types/topic';
import { MOCK_TOPICS } from '../constants';

export const getTopics = async (): Promise<readonly Topic[]> => {
  await new Promise(resolve => setTimeout(resolve, 600));
  return MOCK_TOPICS;
};
