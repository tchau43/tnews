import React, { useCallback, useState } from 'react';
import { FlatList, StyleSheet } from 'react-native';
import type { ListRenderItemInfo } from 'react-native';
import UserItem from './UserItem';
import { Box } from '@/components/common/Layout/Box';
import type { User } from '../../types/setup-account';
import { useTranslation } from 'react-i18next';
import Button from '@/components/common/Button';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const MOCK_USERS: User[] = new Array(20).fill(null).map((_, i) => ({
  id: String(i + 1),
  name: 'Jane Smith',
  handle: 'janesmith',
}));

export default function PublisherScreen({ onNext }: { onNext: () => void }) {
  const insets = useSafeAreaInsets();
  const { t } = useTranslation('setupAccount');
  const [people, setPeople] = useState<User[]>(() =>
    MOCK_USERS.map(u => ({ ...u, isFollowed: false })),
  );

  const toggleFollow = useCallback((id: string) => {
    setPeople(prev =>
      prev.map(p => (p.id === id ? { ...p, isFollowed: !p.isFollowed } : p)),
    );
  }, []);

  const renderItem = useCallback(
    ({ item }: ListRenderItemInfo<User>) => (
      <UserItem user={item} onToggleFollow={toggleFollow} />
    ),
    [toggleFollow],
  );

  return (
    <Box flex={1} mt={28}>
      <FlatList
        data={people}
        keyExtractor={item => item.id}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.container}
      />

      <Box paddingBottom={insets.bottom + 6} paddingTop={12}>
        <Button
          text={t('topics.continue')}
          contentStyle={{ paddingHorizontal: 13.5 }}
          textStyle={styles.buttonTitle}
          onPress={onNext}
        />
      </Box>
    </Box>
  );
}

const styles = StyleSheet.create({
  container: { paddingBottom: 15 },
  buttonTitle: {
    fontWeight: 'semibold',
    fontSize: 16,
    width: 100,
  },
});
