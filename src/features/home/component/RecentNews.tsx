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
  virtualized?: boolean;
};

export const RecentNewsSection: React.FC<SectionProps> = ({
  data,
  onPressSeeAll,
  title,
  onPressItem,
  virtualized = true,
}) => {
  const { colors } = useTheme();
  const { t } = useTranslation('home');

  return (
    <Box paddingX={24} flex={1}>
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
      {virtualized ? (
        <FlatList
          data={data}
          keyExtractor={(it) => it.id}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            <RecentNewsCard item={item} onPress={onPressItem} />
          )}
        />
      ) : (
        <>
          {data.map((item) => (
            <RecentNewsCard key={item.id} item={item} onPress={onPressItem} />
          ))}
        </>
      )}
    </Box>
  );
};
