export type Topic = {
  id: number;
  name: string;
  postNum: number;
  isFollowed?: boolean;
};

export type TopicItemProps = Topic & {
  onFollow?: (id: number) => void;
};
