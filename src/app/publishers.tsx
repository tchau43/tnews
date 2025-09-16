import React, { useCallback, useEffect, useState } from 'react';
import { Header } from '@/components/common/Header/Header';
import { Box } from '@/components/common/Layout/Box';
import { useTranslation } from 'react-i18next';
import { ActivityIndicator, FlatList, RefreshControl } from 'react-native';
import type { Publisher } from '@/features/publishers/types/publishers';
import { useTheme } from '@react-navigation/native';
import { useGetPublishers } from '@/features/publishers/hooks/useGetPublishers';
import PublisherItem from '@/features/publishers/components/PublisherItem';
import { Text } from '@/components/common/Text/Text';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function Publishers() {
  const { t } = useTranslation('publishers');
  const { colors } = useTheme();
  const { top } = useSafeAreaInsets();
  const [following, setFollowing] = useState<string[]>([]);

  const {
    data: publishersData,
    isLoading,
    isError,
    refetch,
    isRefetching,
  } = useGetPublishers();

  useEffect(() => {
    if (publishersData && following.length === 0) {
      setFollowing(publishersData.filter(p => p.isFollowing).map(p => p.id));
    }
  }, [publishersData, following]);

  const handleToggleFollow = useCallback((id: string) => {
    setFollowing(prev =>
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id],
    );
  }, []);

  return (
    <Box flex={1} bgColor={colors.surface} paddingTop={top}>
      <Header title={t('publishersTitle')} />
      <Box px={16}>
        <FlatList<Publisher>
          data={publishersData ?? []}
          keyExtractor={item => item.id}
          extraData={following}
          renderItem={({ item }) => (
            <PublisherItem
              {...item}
              clickable
              isFollowing={following.includes(item.id)}
              onToggleFollow={() => handleToggleFollow(item.id)}
            />
          )}
          contentContainerStyle={
            (publishersData?.length ?? 0) === 0
              ? { flexGrow: 1, justifyContent: 'center', alignItems: 'center' }
              : undefined
          }
          ListEmptyComponent={
            isLoading ? (
              <ActivityIndicator color={colors.primary} />
            ) : isError ? (
              <Text style={{ textAlign: 'center', color: colors.notification }}>
                {t('failed_to_load')}
              </Text>
            ) : null
          }
          refreshControl={
            <RefreshControl refreshing={isRefetching} onRefresh={refetch} />
          }
        />
      </Box>
    </Box>
  );
}
