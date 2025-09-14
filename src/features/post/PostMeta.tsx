import React from 'react';
import dayjs from '@/lib/dayjs';
import { Text } from '@/components/common/Text/Text';
import { useTheme } from '@react-navigation/native';

interface PostMetaProps {
  createdAt: string;
}

const PostMeta: React.FC<PostMetaProps> = ({ createdAt }) => {
  const d = dayjs(createdAt);
  const { colors } = useTheme();
  const timeAgo = d.isValid() ? d.fromNow() : '';

  return (
    <Text color={colors.timeText} style={{ marginRight: 2 }}>
      {timeAgo}
    </Text>
  );
};

export default PostMeta;
