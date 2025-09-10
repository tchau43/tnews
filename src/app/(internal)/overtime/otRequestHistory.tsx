import React from 'react';
import { FlatList, StyleSheet, RefreshControl } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useTheme } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';

// Components
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import OTRequestItem from '@/features/overtime/components/OTRequestItem';
import StatusTabBar from '@/features/overtime/components/StatusTabBar';
import TimeFilter from '@/features/overtime/components/TimeFilter';
import LoadingPlaceholder from '@/features/overtime/components/LoadingPlaceholder';

// Hooks
import { useOTRequests } from '@/features/overtime/hooks/useOTRequests';

// Types
import type { OTRequest } from '@/features/overtime/types';
import { Header } from '@/components/common/Header/HeaderBar';

export default function OTRequestHistoryScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const { t } = useTranslation('overtime');

  const {
    requests,
    selectedStatus,
    loading,
    handleStatusChange,
    handleEditRequest,
    handleDeleteRequest,
    refreshRequests,
    getStatusStats,
    isEmpty,
    isInitialLoading,
    isRefreshing,
  } = useOTRequests();

  const statusStats = getStatusStats();

  const renderOTRequestItem = ({ item }: { item: OTRequest }) => (
    <OTRequestItem
      item={item}
      onEdit={handleEditRequest}
      onDelete={handleDeleteRequest}
    />
  );

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: colors.background }]}
    >
      {/* Header */}
      {/* <OTHeader onBack={() => router.back()} /> */}
      <Header title={t('title.otRequestHistory')} />

      <Box style={styles.content}>
        {/* Status Filter Tabs */}
        <StatusTabBar
          selectedStatus={selectedStatus}
          onStatusChange={handleStatusChange}
          statusCounts={statusStats}
        />

        {/* Time Period Filter */}
        <TimeFilter />

        {/* Request List */}
        {isInitialLoading ? (
          <LoadingPlaceholder count={3} />
        ) : (
          <FlatList
            data={requests}
            renderItem={renderOTRequestItem}
            keyExtractor={item => item.id}
            contentContainerStyle={styles.listContainer}
            showsVerticalScrollIndicator={false}
            refreshControl={
              <RefreshControl
                refreshing={isRefreshing}
                onRefresh={refreshRequests}
                tintColor={colors.primary}
              />
            }
            ListEmptyComponent={
              <Box style={styles.emptyContainer}>
                <Box style={styles.emptyIconContainer}>
                  <Text fontSize={48} color={colors.textSecondary}>
                    📋
                  </Text>
                </Box>
                <Text
                  fontSize={16}
                  fontWeight='medium'
                  color={colors.text}
                  align='center'
                  style={{ marginBottom: 8 }}
                >
                  No {selectedStatus} requests
                </Text>
                <Text
                  fontSize={14}
                  color={colors.textSecondary}
                  align='center'
                  style={{ lineHeight: 20 }}
                >
                  {selectedStatus === 'pending'
                    ? 'You have no pending overtime requests at the moment.'
                    : `No ${selectedStatus} overtime requests found for this period.`}
                </Text>
              </Box>
            }
          />
        )}
      </Box>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
  },
  listContainer: {
    paddingHorizontal: 16,
    paddingBottom: 20,
    flexGrow: 1,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 60,
    paddingHorizontal: 32,
  },
  emptyIconContainer: {
    marginBottom: 16,
  },
});
