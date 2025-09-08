import React from 'react';
import { FlatList, StyleSheet } from 'react-native';
import { useTheme } from '@react-navigation/native';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import { NotificationSection } from '@/features/home/component/NotificationSection';
import { useNotificationSections } from '@/features/home/hooks/useNotificationSections';
import { Header } from '@/components/header/Header';
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';

export default function NotificationScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const { data: sections, isLoading, isError } = useNotificationSections();
  const { t } = useTranslation('home');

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
    <Box backgroundColor={colors.background} padding={16}>
      <Header title={t('notification')} onBack={() => router.back()} />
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
