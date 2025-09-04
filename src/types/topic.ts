export type Topic = {
  id: number;
  name: string;
  postNum: string; // human-formatted count like "32M"/"20K"
  isFollowed?: boolean;
};

export type TopicItemProps = Topic & {
  onFollow?: (id: number) => void;
};
