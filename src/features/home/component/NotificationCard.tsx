import React, { memo } from 'react';
import { FlatList, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { useTheme } from '@react-navigation/native';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import type { NotificationItem as ApiNotificationItem } from '@/features/home/api/notification.api';

type NotificationItem = ApiNotificationItem & { iconUri?: string };

type Props = {
  title: string;
  data: NotificationItem[];
  onPressItem?: (item: NotificationItem) => void;
};

export const NotificationCard = memo(function NotificationCard({
  title,
  data,
  onPressItem,
}: Props) {
  const { colors } = useTheme();
  const Card = ({ item }: { item: NotificationItem }) => (
    <TouchableOpacity
      onPress={() => onPressItem?.(item)}
      style={[
        styles.card,
        {
          backgroundColor: colors.card,
        },
      ]}
    >
      <Box
        marginRight={15}
        borderRadius={50}
        backgroundColor={colors.primary}
        width={48}
        height={48}
      >
        <Image
          source={
            item.iconUri
              ? { uri: item.iconUri }
              : require('@/assets/images/icon.png')
          }
          style={styles.avatar}
        />
      </Box>
      <Box flex={1}>
        <Box
          flexDirection={'row'}
          justifyContent={'space-between'}
          marginBottom={6}
        >
          <Text fontSize={16} fontWeight={'bold'} style={{ fontWeight: 700 }}>
            {item.title}
          </Text>
          <Text color={colors.palette.greyscale[400]}>{item.time}</Text>
        </Box>
        <Text fontSize={15} numberOfLines={2}>
          {item.description}
        </Text>
      </Box>
    </TouchableOpacity>
  );

  return (
    <Box marginBottom={10}>
      <Text fontSize={14} fontWeight={'medium'}>
        {title}
      </Text>
      <FlatList
        data={data}
        keyExtractor={it => it.id}
        renderItem={({ item }) => <Card item={item} />}
        scrollEnabled={false}
      />
    </Box>
  );
});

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
