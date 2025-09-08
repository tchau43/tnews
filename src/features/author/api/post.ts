import type { Post } from '@/features/author/types/post';
import { MOCK_POSTS } from '../constants';

export const getPosts = async (): Promise<readonly Post[]> => {
  await new Promise(resolve => setTimeout(resolve, 600));
  return MOCK_POSTS;
};
