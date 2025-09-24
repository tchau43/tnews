import React from 'react';
import { FlatList, RefreshControl } from 'react-native';
import { useTheme } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import OTRequestItem from '@/features/overtime/components/OTRequestItem';
import TopTabBar, { type TabItem } from '@/components/tab/TopTabBar';
import LoadingPlaceholder from '@/features/overtime/components/LoadingPlaceholder';
import { useGetOvertimeRequests } from '@/features/overtime/hooks/useGetOvertimeRequests';
import type { OTRequest, OTStatus } from '@/features/overtime/types';
import { Header } from '@/components/common/Header/Header';
import TimeFilter, { type TimePeriodKey } from '@/features/overtime/components/TimeFilter';

export default function OTRequestHistoryScreen() {
  const { colors } = useTheme();
  const { t } = useTranslation('overtime');
  const [selectedPeriod, setSelectedPeriod] = React.useState<TimePeriodKey>('thisYear');

  const [selectedStatus, setSelectedStatus] = React.useState<OTStatus>('pending');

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
  // console.log('>>>>>>>>>>>>data', data);

  const requests: OTRequest[] = React.useMemo(() => {
    if (!data) return [];
    if (Array.isArray(data)) return data as OTRequest[];
    return [];
  }, [data]);

  const statusTabs: TabItem[] = React.useMemo(() => [
    { key: 'pending', label: t('pending') },
    { key: 'approved', label: t('approved') },
    { key: 'rejected', label: t('rejected') },
  ], [t]);

  const handleTabChange = (key: string) => {
    setSelectedStatus(key as OTStatus);
  };
  
  const handleEditRequest = (_item: OTRequest) => {};
  const handleDeleteRequest = (_item: OTRequest) => {};

  const renderOTRequestItem = ({ item }: { item: OTRequest }) => {
    return (
      <OTRequestItem
        item={item}
        onEdit={handleEditRequest}
        onDelete={handleDeleteRequest}
      />
    );
  };

  const isInSelectedPeriod = React.useCallback((isoDate: string): boolean => {
    const toDate = new Date();
    const fromDate = new Date();
    toDate.setHours(23, 59, 59, 999);
    fromDate.setHours(0, 0, 0, 0);

    switch (selectedPeriod) {
      case 'thisMonth': {
        fromDate.setDate(1);
        break;
      }
      case 'lastMonth': {
        fromDate.setDate(1);
        fromDate.setMonth(fromDate.getMonth() - 1);
        toDate.setDate(0); 
        break;
      }
      case 'lastThreeMonths': {
        fromDate.setDate(1);
        fromDate.setMonth(fromDate.getMonth() - 2);
        break;
      }
      case 'thisYear': {
        fromDate.setMonth(0, 1);
        break;
      }
      default:
        break;
    }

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
    const filtered = requests.filter(r => {
      const iso = r.createdAt;
      if (!iso) return true;
      return isInSelectedPeriod(iso);
    });
    return filtered;
  }, [requests, isInSelectedPeriod]);

  return (
    <Box
      style={[{ flex: 1, backgroundColor: colors.background }]}
    >
      <Header title={t('title.otRequestHistory')} backgroundColor={colors.background} iconSize={28}/>

      <Box flex={1}>
        <Box px={16} pb={16}>
          <TopTabBar
            tabs={statusTabs}
            selectedKey={selectedStatus}
            onChange={handleTabChange}
            height={40}
            radius={20}
            padding={4}
            animationDuration={300}
            inactiveTextColor={colors.textSecondary}
            activeTextColor={colors.palette.greyscale[0]}
          />
        </Box>

        {/* Time Filter */}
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
                  {t('emptyTitle', { status: t(selectedStatus) })}
                </Text>
                <Text
                  fontSize={14}
                  color={colors.textSecondary}
                  align='center'
                  style={{ lineHeight: 20 }}
                >
                  {selectedStatus === 'pending'
                    ? t('emptyPendingSubtitle')
                    : t('emptyGenericSubtitle', { status: t(selectedStatus) })}
                </Text>
              </Box>
            }
          />
        )}
      </Box>
    </Box>
  );
}
