import { Header } from '@/components/common/Header/HeaderBar';
import { Box } from '@/components/common/Layout/Box';
import { recentNews } from '@/features/home/api';
import { RecentNewsSection } from '@/features/home/component/RecentNews';
import { useRecentNews } from '@/features/home/hooks/useRecentNews';
import { useTheme } from '@react-navigation/native';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { ActivityIndicator } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const RecentNewsScreen = () => {
  const { t } = useTranslation('home');
  const { top } = useSafeAreaInsets();
  const { colors } = useTheme();

  const { data: recentNews, isPending } = useRecentNews();

  return (
    <Box paddingTop={top} flex={1} backgroundColor={colors.surface}>
      <Header title={t('recentNews')} />
      <Box marginTop={28} flex={1}>
        {isPending ? (
          <Box flex={1} alignItems='center' justifyContent='center'>
            <ActivityIndicator color={colors.primary} />
          </Box>
        ) : (
          <RecentNewsSection data={recentNews} />
        )}
      </Box>
    </Box>
  );
};

export default RecentNewsScreen;
