import React, { useCallback, useRef } from 'react';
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
import { TIME_FILTERS } from '@/features/leave-request/types/types';
import type { Status, TimeFilter } from '@/features/leave-request/types/types';
import { useLeaveRequestsQuery } from '@/features/leave-request/hooks/useLeaveRequests';
import StatusTabBar from '@/features/leave-request/components/StatusTabBar';
import TimeFilterButton from '@/features/leave-request/components/TimeFilterButton';
import LeaveRequestItem from '@/features/leave-request/components/LeaveRequestItem';

const LeaveRequestHistory = () => {
  const { width } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();
  const { t } = useTranslation('leaveRequest');

  const [selectedTimeFilter, setSelectedTimeFilter] =
    React.useState<TimeFilter>(TIME_FILTERS['thisMonth']);

  const flatListRef = useRef<FlatList>(null);

  const scrollX = useSharedValue(0);

  const { data = [] } = useLeaveRequestsQuery({ time: selectedTimeFilter });

  const groupedData: Record<Status, typeof data> = {
    approved: data.filter(item => item.status === 'approved'),
    pending: data.filter(item => item.status === 'pending'),
    rejected: data.filter(item => item.status === 'rejected'),
  };

  const pages = (['pending', 'approved', 'rejected'] as Status[]).map(key => ({
    key,
    title: t(`historyScreen.${key}`),
    data: groupedData[key],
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
              <Text
                fontWeight='semibold'
                fontSize={FontSize.LARGE}
                style={{ marginBottom: 12 }}
              >
                {item.title}
              </Text>

              <FlatList
                data={item.data}
                keyExtractor={row => row.id.toString()}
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
