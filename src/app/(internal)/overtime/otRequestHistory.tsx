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
import LoadingPlaceholder from '@/features/overtime/components/LoadingPlaceholder';
// BottomSheet provider is already at app root

// Hooks
// import { useOTRequests } from '@/features/overtime/hooks/useOTRequests';
import { useGetOvertimeRequests } from '@/features/overtime/hooks/useGetOvertimeRequests';

// Types
import type { OTRequest, OTStatus } from '@/features/overtime/types';
import { Header } from '@/components/common/Header/Header';
import TimeFilter from '@/features/overtime/components/TimeFilter';

export default function OTRequestHistoryScreen() {
  const { colors } = useTheme();
  const { t } = useTranslation('overtime');
  type TimePeriodKey = 'thisMonth' | 'lastMonth' | 'lastThreeMonths' | 'thisYear';
  const [selectedPeriod, setSelectedPeriod] = React.useState<TimePeriodKey>('thisMonth');

  // Local UI state replacing useOTRequests
  const [selectedStatus, setSelectedStatus] = React.useState<OTStatus>('pending');

  // Map local period key to API filter values
  const apiFilter = React.useMemo(() => {
    switch (selectedPeriod) {
      case 'thisMonth':
        return 'this_month';
      case 'lastMonth':
        return 'last_month';
      case 'lastThreeMonths':
        return 'last_three_months';
      case 'thisYear':
        return 'this_year';
      default:
        return undefined;
    }
  }, [selectedPeriod]);

  // Backend expects lowercase status ('pending' | 'approved' | 'rejected')
  const apiStatus = selectedStatus;

  const {
    data,
    isLoading: isInitialLoading,
    isFetching: isRefreshing,
    refetch: refreshRequests,
  } = useGetOvertimeRequests({
    status: apiStatus,
    filter: apiFilter,
    limit: 10,
    sortBy: 'createdAt',
    order: 'DESC',
  });
  console.log('data', data);

  // Derive list items from API response shape
  const requests: OTRequest[] = React.useMemo(() => {
    const payload = data?.data as any;
    if (!payload) return [];
    if (Array.isArray(payload)) return payload as OTRequest[];
    if (Array.isArray(payload?.items)) return payload.items as OTRequest[];
    return [];
  }, [data]);

  const handleStatusChange = (s: OTStatus) => setSelectedStatus(s);
  const handleEditRequest = (_item: OTRequest) => {};
  const handleDeleteRequest = (_item: OTRequest) => {};

  const renderOTRequestItem = ({ item }: { item: OTRequest }) => (
    <OTRequestItem
      item={item}
      onEdit={handleEditRequest}
      onDelete={handleDeleteRequest}
    />
  );

  // Helpers to filter by period
  const isInSelectedPeriod = React.useCallback((isoDate: string): boolean => {
    const toDate = new Date();
    const fromDate = new Date();
    // normalize to start of day for comparisons
    toDate.setHours(23, 59, 59, 999);
    fromDate.setHours(0, 0, 0, 0);

    switch (selectedPeriod) {
      case 'thisMonth': {
        fromDate.setDate(1);
        break;
      }
      case 'lastMonth': {
        // set to first day of last month
        fromDate.setDate(1);
        fromDate.setMonth(fromDate.getMonth() - 1);
        // end is last day of last month
        toDate.setDate(0); // day 0 of current month = last day of previous month
        break;
      }
      case 'lastThreeMonths': {
        fromDate.setDate(1);
        fromDate.setMonth(fromDate.getMonth() - 2); // include current month and previous 2
        break;
      }
      case 'thisYear': {
        fromDate.setMonth(0, 1);
        break;
      }
      default:
        break;
    }

    // For "thisMonth" and others except lastMonth we want end = end of today/current month
    if (selectedPeriod === 'thisMonth' || selectedPeriod === 'lastThreeMonths' || selectedPeriod === 'thisYear') {
      const end = new Date();
      end.setHours(23, 59, 59, 999);
      toDate.setTime(end.getTime());
    }

    const d = new Date(isoDate);
    return d >= fromDate && d <= toDate;
  }, [selectedPeriod]);

  const filteredRequests = React.useMemo(() => {
    if (!requests) return [] as OTRequest[];
    return requests.filter(r => {
      // Prefer r.date if available; otherwise skip filtering
      const iso = r.date as string | undefined;
      if (!iso) return true;
      return isInSelectedPeriod(iso);
    });
  }, [requests, isInSelectedPeriod]);

  return (
    <Box
      style={[{ flex: 1, backgroundColor: colors.background }]}
    >
      {/* Header */}
      {/* <OTHeader onBack={() => router.back()} /> */}
      <Header title={t('title.otRequestHistory')} chevronStrokeWidth={1.5} backgroundColor={colors.background} />

      <Box flex={1}>
        {/* Status Filter Tabs */}
        <StatusTabBar
          selectedStatus={selectedStatus}
          onStatusChange={handleStatusChange}
        />

        {/* Time Period Filter */}
        <TimeFilter
          selectedPeriod={selectedPeriod}
          onPeriodChange={(p) => setSelectedPeriod(p)}
        />
        {/* Request List */}
        {isInitialLoading ? (
          <LoadingPlaceholder count={3} />
        ) : (
          <FlatList
            data={filteredRequests}
            renderItem={renderOTRequestItem}
            keyExtractor={item => item.id}
            contentContainerStyle={{
              paddingHorizontal: 16,
              paddingBottom: 20,
              flexGrow: 1,
            }}
            showsVerticalScrollIndicator={false}
            refreshControl={
              <RefreshControl
                refreshing={isRefreshing}
                onRefresh={refreshRequests}
                tintColor={colors.primary}
              />
            }
            ListEmptyComponent={
              <Box
                flex={1}
                justifyContent='center'
                alignItems='center'
                style={{
                  paddingVertical: 60,
                  paddingHorizontal: 32,
                }}
              >
                <Box marginBottom={16}>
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
    </Box>
  );
}
