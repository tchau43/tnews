export type TopicItemProps = {
  id: number;
  name: string;
  postNum: string;
  isFollowed?: boolean;
  onFollow?: () => void;
};
