import React, { memo } from 'react';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import type { NotificationItem as ApiNotificationItem } from '@/features/home/api/notification.api';
import { NotificationItemCard } from './NotificationCard';

type NotificationItem = ApiNotificationItem & { iconUri?: string };

type Props = {
  title: string;
  data: NotificationItem[];
  onPressItem?: (item: NotificationItem) => void;
};

export const NotificationSection = memo(function NotificationSection({
  title,
  data,
  onPressItem,
}: Props) {
  return (
    <Box marginBottom={10}>
      <Text fontSize={14} fontWeight="medium">
        {title}
      </Text>
      <Box>
        {data.map((item, i) => (
          <Box key={item.id}>
            <NotificationItemCard item={item} onPress={onPressItem} />
            {i < data.length - 1 && <Box height={10} />} 
          </Box>
        ))}
      </Box>
    </Box>
  );
});
