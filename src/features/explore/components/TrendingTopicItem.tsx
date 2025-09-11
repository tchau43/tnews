import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import { BorderRadius } from '@/theme/borderRadius';
import { colors } from '@/theme/colors';
import { FontSize } from '@/theme/fonts';
import { useTheme } from '@react-navigation/native';
import React, { type FC } from 'react';
import { useTranslation } from 'react-i18next';

type TrendingTopicItemProps = {
  title: string;
};

const TrendingTopicItem: FC<TrendingTopicItemProps> = ({ title }) => {
  const { colors } = useTheme();

  const normalizedTitle = title.replace(/^#\s*/, '').trim();

  return (
    <Box
      bgColor={colors.topicHashTagBg}
      px={12}
      py={4}
      borderRadius={BorderRadius.LARGE}
    >
      <Text
        fontSize={FontSize.MEDIUM}
        fontWeight='medium'
        numberOfLines={1}
        ellipsizeMode='tail'
        color={colors.text}
      >
        #{normalizedTitle}
      </Text>
    </Box>
  );
};

export default React.memo(TrendingTopicItem);
