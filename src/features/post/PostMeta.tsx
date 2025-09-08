import React from 'react';
import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';
import { Text } from '@/components/common/Text/Text';
import { colors } from '@/theme/colors';

dayjs.extend(relativeTime);

interface PostMetaProps {
  createdAt: string;
}

const PostMeta: React.FC<PostMetaProps> = ({ createdAt }) => {
  const d = dayjs(createdAt);
  const timeAgo = d.isValid() ? d.fromNow() : '';

  return (
    <Text color={colors.greyscale[400]} style={{ marginRight: 2 }}>
      {timeAgo}
    </Text>
  );
};

export default PostMeta;
