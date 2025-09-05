import React, { memo } from 'react';
import { FlatList, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { useTheme } from '@react-navigation/native';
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

export const NotificationSection = ({ title, data }: Props) => {
  return (
    <Box marginBottom={10}>
      <Text fontSize={14} fontWeight={'medium'}>
        {title}
      </Text>
      <FlatList
        data={data}
        keyExtractor={it => it.id}
        renderItem={({ item }) => <NotificationItemCard item={item} />}
        scrollEnabled={false}
      />
    </Box>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    padding: 12,
    borderRadius: 12,
    marginVertical: 5,
    alignItems: 'center',
    height: 105,
    justifyContent: 'center',
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 48,
  },
});
