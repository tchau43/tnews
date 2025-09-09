import React from 'react';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import { colors } from '@/theme/colors';
import type { Post } from '@/features/author/types/post';
import { Image } from 'react-native';
import PostMeta from './PostMeta';
import { useTranslation } from 'react-i18next';

export default function PostItem(props: Post) {
  const { t } = useTranslation('post');
  return (
    <Box
      backgroundColor={colors.greyscale[0]}
      m={8}
      mt={4}
      borderRadius={12}
      p={12}
    >
      <Box alignItems='center' flexDirection='row'>
        <Image
          style={{ width: 80, height: 80, borderRadius: 8 }}
          source={{ uri: props.postImageUrl }}
          accessibilityLabel='Post image'
        />
        <Box flex={1} ml={12}>
          <Text
            numberOfLines={2}
            ellipsizeMode='tail'
            style={{ flexShrink: 1 }}
            color={colors.greyscale[900]}
          >
            {props.title}
          </Text>
          <Box flexDirection={'row'} mt={8} gap={6}>
            <PostMeta createdAt={props.createdAt} />
            <Text color={colors.greyscale[400]}>•</Text>
            <Text color={colors.greyscale[400]}>
              {props.readMins} {t('readMins')}
            </Text>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
