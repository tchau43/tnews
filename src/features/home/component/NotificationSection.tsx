import React, { memo } from 'react';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import type { NotificationItem as ApiNotificationItem } from '@/features/home/types';
import { NotificationItemCard } from './NotificationCard';
import { useTheme } from '@react-navigation/native';

type Props = {
  title: string;
  data: ReadonlyArray<ApiNotificationItem>;
  mode: 'internal' | 'external';
  onPressItem?: (item: ApiNotificationItem) => void;
};

export const NotificationSection = memo(function NotificationSection({
  title,
  data,
  mode,
  onPressItem,
}: Props) {
  const { colors } = useTheme();
  return (
    <Box marginBottom={28}>
      <Box marginBottom={16}>
        <Text fontSize={14} fontWeight='medium' color={colors.timeText}>
          {title}
        </Text>
      </Box>
      <Box>
        {data.map(item => (
          <Box key={item.id}>
            <NotificationItemCard
              key={item.id}
              mode={mode}
              item={item}
              onPress={onPressItem}
            />
          </Box>
        ))}
      </Box>
    </Box>
  );
});
