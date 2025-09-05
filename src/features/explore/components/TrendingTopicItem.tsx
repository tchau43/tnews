import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import { BorderRadius } from '@/theme/borderRadius';
import { colors } from '@/theme/colors';
import { FontSize } from '@/theme/fonts';
import React, { type FC } from 'react';

type TrendingTopicItemProps = {
  title: string;
};

const TrendingTopicItem: FC<TrendingTopicItemProps> = ({ title }) => {
  const normalizedTitle = title.replace(/^#\s*/, '').trim();

  return (
    <Box
      bgColor={colors.greyscale[50]}
      px={12}
      py={4}
      borderRadius={BorderRadius.LARGE}
    >
      <Text
        fontSize={FontSize.MEDIUM}
        fontWeight='medium'
        numberOfLines={1}
        ellipsizeMode='tail'
        color={colors.greyscale[700]}
      >
        #{normalizedTitle}
      </Text>
    </Box>
  );
};

export default React.memo(TrendingTopicItem);
