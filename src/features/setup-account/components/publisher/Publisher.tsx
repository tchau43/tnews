import React, { useCallback, useState } from 'react';
import { FlatList, StyleSheet, TouchableOpacity } from 'react-native';
import type { ListRenderItemInfo } from 'react-native';
import UserItem from './UserItem';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import type { User } from '../../types/setup-account';
import { useTheme } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';

const MOCK_USERS: User[] = new Array(20).fill(null).map((_, i) => ({
  id: String(i + 1),
  name: 'Jane Smith',
  handle: 'janesmith',
}));

export default function PublisherScreen({ onNext }: { onNext: () => void }) {
  const { colors } = useTheme();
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

      <Box
        left={0}
        right={0}
        bottom={0}
        paddingY={16}
        position='absolute'
        backgroundColor={colors.surface}
      >
        <TouchableOpacity
          onPress={onNext}
          accessibilityRole='button'
          style={[styles.cta, { backgroundColor: colors.primary }]}
        >
          <Text
            color={colors.onPrimary}
            fontSize={16}
            fontWeight='semibold'
            style={styles.buttonTitle}
          >
            {t('topics.continue')}
          </Text>
        </TouchableOpacity>
      </Box>
    </Box>
  );
}

const styles = StyleSheet.create({
  cta: {
    height: 52,
    borderRadius: 26,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 12,
  },
  container: { paddingBottom: 15 },
  buttonTitle: {
    width: 100,
    textAlign: 'center'
  }
});
