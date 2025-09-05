import React from 'react';
import { FlatList, StyleSheet } from 'react-native';
import { useTheme } from '@react-navigation/native';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import { NotificationSection } from '@/features/home/component/NotificationSection';
import { useNotificationSections } from '@/features/home/hooks/useNotificationSections';

export default function NotificationScreen() {
  const { colors } = useTheme();

  const { data: sections, isLoading, isError } = useNotificationSections();

  if (isLoading) {
    return (
      <Box padding={16} backgroundColor={colors.background}>
        <Text>Loading</Text>
      </Box>
    );
  }

  if (isError || !sections) {
    return (
      <Box padding={16} backgroundColor={colors.background}>
        <Text>Error</Text>
      </Box>
    );
  }

  return (
    <Box backgroundColor={colors.background}>
      <FlatList
        contentContainerStyle={styles.content}
        data={sections}
        keyExtractor={item => item.title}
        renderItem={({ item }) => (
          <NotificationSection title={item.title} data={item.data} />
        )}
      />
    </Box>
  );
}

const styles = StyleSheet.create({
  content: {
    padding: 16,
  },
});
