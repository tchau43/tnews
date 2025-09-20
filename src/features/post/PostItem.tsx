import React from 'react';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import type { Post } from '@/features/author/types/post';
import { Image } from 'react-native';
import PostMeta from './PostMeta';
import { useTranslation } from 'react-i18next';
import { useTheme } from '@react-navigation/native';
import { FontSize } from '@/theme/fonts';

export default function PostItem(props: Post) {
  const { t } = useTranslation('post');

  const { colors } = useTheme();
  return (
    <Box backgroundColor={colors.card} mb={16} borderRadius={12} p={12}>
      <Box alignItems='center' flexDirection='row'>
        <Image
          source={props.postImage}
          style={{ width: 80, height: 80, borderRadius: 8 }}
          accessibilityLabel={`${props.title} post`}
        />
        <Box flex={1} ml={14}>
          <Text
            numberOfLines={2}
            ellipsizeMode='tail'
            style={{ flexShrink: 1 }}
            color={colors.text}
            fontSize={FontSize.MEDIUM}
            fontWeight='medium'
          >
            {props.title}
          </Text>
          <Box flexDirection={'row'} mt={8} gap={6}>
            <PostMeta createdAt={props.createdAt} />
            <Text color={colors.timeText} fontSize={FontSize.SMALL}>
              •
            </Text>
            <Text color={colors.timeText} fontSize={FontSize.SMALL}>
              {t('readMins', { count: props.readMins })}
            </Text>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
