import type { AuthorDetail } from '@/types/author';
import { MOCK_AUTHOR_DETAIL } from '../constants';

export const getAuthorDetail = async (): Promise<AuthorDetail> => {
  await new Promise(resolve => setTimeout(resolve, 600));
  return MOCK_AUTHOR_DETAIL;
};
