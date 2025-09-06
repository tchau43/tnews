import React from 'react';
import { FlatList } from 'react-native';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import { useTheme } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';
import type { RecentNewsItem } from '../api/getRecentNews';
import { RecentNewsCard } from './RecentNewsCard';

type SectionProps = {
  data: RecentNewsItem[];
  onPressItem?: (item: RecentNewsItem) => void;
  onPressSeeAll?: () => void;
  title?: string;
};

export const RecentNewsSection: React.FC<SectionProps> = ({
  data,
  onPressSeeAll,
  title,
  onPressItem,
}) => {
  const { colors } = useTheme();
  const { t } = useTranslation('home');

  return (
    <Box>
      {title && (
        <Box
          flexDirection='row'
          alignItems='center'
          justifyContent='space-between'
          marginY={15}
        >
          <Text fontSize={18} fontWeight='semibold'>
            {title}
          </Text>
          <Box onPress={onPressSeeAll} accessibilityRole='button'>
            <Text fontSize={16} fontWeight='semibold' color={colors.primary}>
              {t('seeAll')}
            </Text>
          </Box>
        </Box>
      )}
      <FlatList
        data={data}
        keyExtractor={it => it.id}
        scrollEnabled={false}
        ItemSeparatorComponent={() => <Box height={10} />}
        renderItem={({ item }) => (
          <RecentNewsCard item={item} onPress={onPressItem} />
        )}
      />
    </Box>
  );
};
