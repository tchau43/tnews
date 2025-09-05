import React from 'react';
import { useTheme } from '@react-navigation/native';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import { NotificationCard } from '@/features/home/component/NotificationCard';
import { useQuery } from '@tanstack/react-query';
import { listNotificationSections } from '@/features/home/api/notification.api';

export default function NotificationScreen() {
  const { colors } = useTheme();

  const {
    data: sections,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ['notifications', { page: 1, pageSize: 50 }],
    queryFn: () => listNotificationSections({ page: 1, pageSize: 50 }),
  });

  if (isLoading) {
    return (
      <Box flex={1} padding={16} backgroundColor={colors.background}>
        <Text>Loading</Text>
      </Box>
    );
  }

  if (isError || !sections) {
    return (
      <Box flex={1} padding={16} backgroundColor={colors.background}>
        <Text>Error</Text>
      </Box>
    );
  }

  return (
    <Box flex={1} padding={16} backgroundColor={colors.background}>
      {sections.map(section => (
        <NotificationCard
          key={section.title}
          title={section.title}
          data={section.data}
        />
      ))}
    </Box>
  );
}
