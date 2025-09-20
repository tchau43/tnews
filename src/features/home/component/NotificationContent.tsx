import React from 'react';
import { Box } from '@/components/common/Layout/Box';
import { NotificationSection } from './NotificationSection';
import { useTheme } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';
import { FlatList, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Text } from '@/components/common/Text/Text';
import { useNotificationSections } from '../hooks/useNotificationSections';
import { Header } from '@/components/common/Header/Header';

type NotificationContentProps = {
  mode: 'internal' | 'external';
};

export default function NotificationContent({
  mode,
}: NotificationContentProps) {
  const { colors } = useTheme();
  const { top, bottom } = useSafeAreaInsets();
  const { data: sections, isLoading, isError } = useNotificationSections();
  const { t } = useTranslation('home');

  if (isLoading) {
    return (
      <Box padding={top}>
        <Text>{t('loading')}</Text>
      </Box>
    );
  }

  if (isError || !sections) {
    return (
      <Box padding={top}>
        <Text>{t('error')}</Text>
      </Box>
    );
  }

  return (
    <Box backgroundColor={colors.surface} flex={1} paddingBottom={bottom}>
      <Header title={t('notification')} />
      <FlatList
        contentContainerStyle={styles.content}
        data={sections}
        keyExtractor={(item, index) => `${item.title}-${index}`}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <NotificationSection
            title={item.title}
            data={item.data}
            mode={mode}
          />
        )}
      />
    </Box>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: 24,
  },
});
