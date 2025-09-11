import { MOCK_PUBLISHER_DETAIL } from '../constants';
import type { PublisherDetail } from '../types/publisher';

export const getPublisherDetail = async (
  _id: string,
): Promise<PublisherDetail> => {
  await new Promise(resolve => setTimeout(resolve, 600));
  return MOCK_PUBLISHER_DETAIL;
};
