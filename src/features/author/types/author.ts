export type AuthorDetail = {
  id: string;
  avatarUrl?: string;
  displayName: string;
  username: string;
  description?: string;
  isFollowed?: boolean;
  storiesCount: number;
  followersCount: number;
  followingCount: number;
};
