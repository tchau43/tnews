import React from 'react';
import dayjs from '@/lib/dayjs';
import { Text } from '@/components/common/Text/Text';
import { colors } from '@/theme/colors';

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
