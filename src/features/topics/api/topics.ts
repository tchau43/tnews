import { MOCK_TOPICS } from '../constants';

export const getTopics = async () => {
  await new Promise(resolve => setTimeout(resolve, 600));
  return MOCK_TOPICS;
};
