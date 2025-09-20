import React from 'react';
import { FlatList } from 'react-native';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import { useTheme } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';
import { RecentNewsCard } from './RecentNewsCard';
import type { INews } from '@/features/news/types/type';
import { FontSize } from '@/theme/fonts';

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
    <Box flex={1}>
      {title && (
        <Box
          flexDirection='row'
          alignItems='center'
          justifyContent='space-between'
          marginY={15}
        >
          <Text fontSize={FontSize.LARGE} fontWeight='semibold'>
            {title}
          </Text>
          <Box onPress={onPressSeeAll} accessibilityRole='button'>
            <Text fontSize={FontSize.MEDIUM} fontWeight='semibold' color={colors.primary}>
              {t('seeAll')}
            </Text>
          </Box>
        </Box>
      )}

      <FlatList
        data={data ?? []}
        scrollEnabled={scrollEnable}
        keyExtractor={it => it.id}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <Box alignItems='center' justifyContent='center' paddingY={20}>
            <Text fontSize={FontSize.MEDIUM} color={colors.textSecondary}>
              {t('noData')}
            </Text>
          </Box>
        }
        renderItem={({ item }) => (
          <RecentNewsCard item={item} onPress={onPressItem} />
        )}
      />
    </Box>
  );
};
