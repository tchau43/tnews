import React from 'react';
import { FlatList, StyleSheet } from 'react-native';
import { useTheme } from '@react-navigation/native';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import { NotificationSection } from '@/features/home/component/NotificationSection';
import { useNotificationSections } from '@/features/home/hooks/useNotificationSections';
import { Header } from '@/components/common/Header/HeaderBar';
import { useTranslation } from 'react-i18next';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function NotificationScreen() {
  const { colors } = useTheme();
  const { top } = useSafeAreaInsets();
  const { data: sections, isLoading, isError } = useNotificationSections();
  const { t } = useTranslation('home');

  if (isLoading) {
    return (
      <Box padding={top} backgroundColor={colors.background}>
        <Text>Loading</Text>
      </Box>
    );
  }

  if (isError || !sections) {
    return (
      <Box padding={top} backgroundColor={colors.background}>
        <Text>Error</Text>
      </Box>
    );
  }

  return (
    <Box backgroundColor={colors.background} paddingTop={top} flex={1}>
      <Header title={t('notification')} showMore={false} />
      <FlatList
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        data={sections}
         keyExtractor={(item, index) => `${item.title}-${index}`}
        renderItem={({ item }) => (
          <NotificationSection title={item.title} data={item.data} />
        )}
      />
    </Box>
  );
}

const styles = StyleSheet.create({
  content: {
    padding: 24,
  },
});
