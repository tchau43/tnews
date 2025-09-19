import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import { BorderRadius } from '@/theme/borderRadius';
import { FontSize } from '@/theme/fonts';
import { useTheme } from '@react-navigation/native';
import { useRouter } from 'expo-router';
import React, { useCallback, type FC } from 'react';
import { TouchableOpacity } from 'react-native';

type TrendingTopicItemProps = {
  title: string;
};

const TrendingTopicItem: FC<TrendingTopicItemProps> = ({ title }) => {
  const { colors } = useTheme();
  const router = useRouter();

  const normalizedTitle = title.replace(/^#\s*/, '').trim();

  const handleSearch = useCallback(() => {
    const q = title.trim();

    if (!q) return;

    router.push({
      pathname: '/explore/search',
      params: {
        searchText: q,
      },
    });
  }, [title, router]);

  return (
    <TouchableOpacity onPress={handleSearch}>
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
    </TouchableOpacity>
  );
};

export default React.memo(TrendingTopicItem);
