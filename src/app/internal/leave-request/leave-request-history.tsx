import React, { useMemo, useRef } from 'react';
import { FlatList, useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';
import Animated, {
  useAnimatedScrollHandler,
  useSharedValue,
} from 'react-native-reanimated';

import { Box } from '@/components/common/Layout/Box';
import { GoBackButton } from '@/components/common/Header/HeaderGoBack';
import { Text } from '@/components/common/Text/Text';
import { FontSize } from '@/theme/fonts';
import {
  type LeaveRequest,
  Status,
  TimeFilter,
} from '@/features/leave-request/types';
import StatusTabBar from '@/features/leave-request/components/StatusTabBar';
import TimeFilterButton from '@/features/leave-request/components/TimeFilterButton';
import LeaveRequestItem from '@/features/leave-request/components/LeaveRequestItem';
import { useLeaveRequestsQuery } from '@/features/leave-request/hooks/useLeaveRequests';

const LeaveRequestHistory = () => {
  const { width } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();
  const { t } = useTranslation('leaveRequest');

  const [selectedTimeFilter, setSelectedTimeFilter] =
    React.useState<TimeFilter>(TimeFilter.THIS_MONTH);

  const flatListRef = useRef<FlatList>(null);

  const scrollX = useSharedValue(0);

  const { data, isPending } = useLeaveRequestsQuery({
    filter: selectedTimeFilter,
  });

  const groupedData = useMemo(() => {
    const acc: Record<Status, LeaveRequest[]> = {
      [Status.APPROVED]: [],
      [Status.PENDING]: [],
      [Status.REJECTED]: [],
    };

    if (data) {
      for (const item of data) {
        acc[item.status].push(item);
      }

      (Object.keys(acc) as Status[]).forEach(status => {
        acc[status].sort(
          (a, b) =>
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
        );
      });
    }

    return acc;
  }, [data]);

  const pages = Object.values(Status).map(status => ({
    key: status,
    title: t(`historyScreen.${status}`),
    data: groupedData[status],
  }));

  const scrollHandler = useAnimatedScrollHandler({
    onScroll: event => {
      scrollX.value = event.contentOffset.x;
    },
  });

  const handlePressTab = (status: Status) => {
    const index = pages.findIndex(p => p.key === status);
    if (index !== -1 && flatListRef.current) {
      flatListRef.current.scrollToIndex({ index, animated: true });
    }
  };

  return (
    <Box flex={1} paddingTop={insets.top + 8} pb={insets.bottom + 6}>
      <Box flex={1} bgColor={colors.background}>
        <Box px={24} pt={8}>
          <Box position='relative' alignItems='center' justifyContent='center'>
            <Box position='absolute' left={0}>
              <GoBackButton />
            </Box>
            <Text fontWeight='semibold' fontSize={FontSize.EXTRA_LARGE}>
              {t('historyScreen.title')}
            </Text>
          </Box>

          <StatusTabBar scrollX={scrollX} onPressTab={handlePressTab} />

          <Box flexDirection='row' mt={16}>
            <TimeFilterButton
              value={selectedTimeFilter}
              onChange={timeFilter => setSelectedTimeFilter(timeFilter)}
            />
          </Box>
        </Box>

        <Animated.FlatList
          ref={flatListRef}
          data={pages}
          keyExtractor={item => item.key}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          onScroll={scrollHandler}
          scrollEventThrottle={16}
          getItemLayout={(_, index) => ({
            length: width,
            offset: width * index,
            index,
          })}
          renderItem={({ item }) => (
            <Box width={width} px={24} mt={16}>
              <FlatList
                data={item.data}
                keyExtractor={row => row.id}
                renderItem={({ item: row }) => <LeaveRequestItem item={row} />}
                contentContainerStyle={{ marginBottom: 6, gap: 16 }}
                showsVerticalScrollIndicator={false}
              />
            </Box>
          )}
        />
      </Box>
    </Box>
  );
};

export default LeaveRequestHistory;
