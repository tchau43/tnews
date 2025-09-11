import type { PublisherItemProps } from '../components/PublisherItem';
import { MOCK_PUBLISHERS } from '../constants/publisher';

export const getPublishers = async (): Promise<
  readonly PublisherItemProps[]
> => {
  await new Promise(resolve => setTimeout(resolve, 600));
  return MOCK_PUBLISHERS;
};
