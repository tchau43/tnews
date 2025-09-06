import React from 'react';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import { colors } from '@/theme/colors';
import type { Post } from '@/types/post';
import { Image } from 'react-native';
import PostMeta from './PostMeta';

export default function PostItem(props: Post) {
  return (
    <Box backgroundColor={colors.greyscale[0]} m={8} borderRadius={12} p={12}>
      <Box alignItems='center' flexDirection='row'>
        <Image
          style={{ width: 80, height: 80 }}
          source={{ uri: props.postImageUrl }}
          borderRadius={8}
        />
        <Box flex={1} ml={8}>
          <Text style={{ flexShrink: 1 }}>{props.title}</Text>
          <Box flexDirection={'row'} mt={8}>
            <PostMeta createdAt={props.createdAt} />
            <Text
              color={colors.greyscale[400]}
              style={{ textTransform: 'capitalize' }}
            >
              {props.topic ? `• ${props.topic}` : ''}
            </Text>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
