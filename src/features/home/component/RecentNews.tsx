import React from 'react';
import { FlatList } from 'react-native';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import { useTheme } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';
import { RecentNewsCard } from './RecentNewsCard';
import type { INews } from '@/features/news/types/type';

type SectionProps = {
  data: INews[] | undefined;
  onPressItem?: (item: INews) => void;
  onPressSeeAll?: () => void;
  title?: string;
  scrollEnable?: boolean;
};

export const RecentNewsSection: React.FC<SectionProps> = ({
  data,
  onPressSeeAll,
  title,
  onPressItem,
  scrollEnable = true,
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

      {data === undefined ? (
        <Box alignItems='center' justifyContent='center' paddingY={20}>
          <Text fontSize={14} color={colors.textSecondary}>
            {t('noData')}
          </Text>
        </Box>
      ) : (
        <FlatList
          data={data}
          scrollEnabled={scrollEnable}
          keyExtractor={it => it.id}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            <RecentNewsCard item={item} onPress={onPressItem} />
          )}
        />
      )}
    </Box>
  );
};
