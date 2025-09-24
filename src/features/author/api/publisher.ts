import { SuggestedCreators } from '@/features/explore/constants/suggest-publishers';
import { SuggestedPublisher } from '@/features/explore/types';

export const getPublisherDetail = async (
  _id: string,
): Promise<SuggestedPublisher> => {
  await new Promise(resolve => setTimeout(resolve, 600));
  const publisher = SuggestedCreators.find(p => p.id === _id);
  if (!publisher) {
    throw new Error('Publisher not found');
  }

  return publisher;
};
