import SearchIcon from '@/assets/icons/svg/SearchIcon';
import AlertNoAuth from '@/assets/svg/AlertNoAuth';
import { Header } from '@/components/common/Header/Header';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import UnlockFeaturesModal from '@/components/modal/UnlockFeaturesModal';
import { useAuth } from '@/features/auth/hooks/useAuth';
import NewsCard from '@/features/saved/components/NewsCard';
import { useBookmarks } from '@/features/saved/hooks/useBookmarks';
import { BookmarkCardItem, toBookmarkCardItem } from '@/features/saved/types';
import { FontSize } from '@/theme/fonts';
import { useTheme } from '@react-navigation/native';
import { useRouter } from 'expo-router';
import React, { useEffect, useState, useMemo, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import {
  ActivityIndicator,
  FlatList,
  RefreshControl,
  StyleSheet,
  TextInput,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useDebounce } from '@/hooks/useDebounce';
import { BorderRadius } from '@/theme/borderRadius';

const SavedScreen = () => {
  const { t } = useTranslation('saved');
  const router = useRouter();
  const [showUnlockModal, setShowUnlockModal] = useState(false);
  const { user } = useAuth();
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const [inputSearchText, setInputSearchText] = useState('');
  const inputRef = useRef<TextInput>(null);

  useEffect(() => {
    if (!user) {
      setShowUnlockModal(true);
    }
  }, [user]);

  const {
    data: bookmarkData,
    isLoading,
    error,
    isError,
    refetch,
    isRefetching,
  } = useBookmarks({
    limit: 10,
  });

  const handleCloseModal = () => {
    setShowUnlockModal(false);
  };

  const itemNewsCard: BookmarkCardItem[] =
    bookmarkData?.data.map(item => toBookmarkCardItem(item)) || [];

  const debouncedSearch = useDebounce(inputSearchText, 500);

  const filteredItems = useMemo(() => {
    if (!debouncedSearch) return itemNewsCard;
    const q = debouncedSearch.toLowerCase().trim();
    return itemNewsCard.filter(
      item =>
        item.title.toLowerCase().includes(q) ||
        item.authorName?.toLowerCase().includes(q),
    );
  }, [debouncedSearch, itemNewsCard]);

  if (!user) {
    return (
      <Box flex={1} paddingTop={insets.top}>
        <Header showBackButton={false} title={t('saved')} showMore={false} />
        <Box alignItems='center'>
          <AlertNoAuth />
        </Box>
        <UnlockFeaturesModal
          visible={showUnlockModal}
          onClose={handleCloseModal}
          onSignIn={() => router.push('/(auth)/login')}
          onMaybeLater={() => router.push('/')}
        />
      </Box>
    );
  }

  if (isLoading) {
    return (
      <Box style={{ flex: 1, backgroundColor: colors.surface }}>
        <Header showBackButton={false} title={t('saved')} showMore={false} />
        <Box flex={1} justifyContent='center' alignItems='center'>
          <ActivityIndicator size='large' color={colors.primary} />
          <Text style={{ marginTop: 16 }}>Loading bookmarks...</Text>
        </Box>
      </Box>
    );
  }

  if (error || isError) {
    return (
      <Box style={{ flex: 1, backgroundColor: colors.surface }}>
        <Header showBackButton={false} title={t('saved')} showMore={false} />
        <Box flex={1} justifyContent='center' alignItems='center' px={40}>
          <Text>Error loading bookmarks: {error.message}</Text>
        </Box>
      </Box>
    );
  }

  return (
    <Box flex={1} bgColor={colors.surface}>
      <Box style={{ backgroundColor: colors.surface }}>
        <Header showBackButton={false} title={t('saved')} showMore={false} />
      </Box>
      <Box px={24} paddingTop={10} flex={1}>
        <Box
          flexDirection='row'
          alignItems='center'
          backgroundColor={colors.card}
          px={16}
          h={52}
          marginTop={20}
          marginBottom={24}
          borderRadius={BorderRadius.FULL}
          onPress={() => inputRef.current?.focus()}
        >
          <Box marginRight={12} marginLeft={4}>
            <SearchIcon />
          </Box>
          <TextInput
            ref={inputRef}
            value={inputSearchText}
            onChangeText={setInputSearchText}
            placeholder={t('search')}
            placeholderTextColor={colors.textSecondary}
            style={[styles.searchInput, { color: colors.text }]}
            selectionColor={colors.text}
          />
        </Box>

        <FlatList
          contentContainerStyle={{ paddingBottom: 60 }}
          data={filteredItems ?? []}
          keyExtractor={item => item.id.toString()}
          showsVerticalScrollIndicator={false}
          showsHorizontalScrollIndicator={false}
          renderItem={({ item }) => (
            <NewsCard data={item} searchText={debouncedSearch} />
          )}
          ItemSeparatorComponent={() => <Box h={16} />}
          refreshControl={
            <RefreshControl refreshing={isRefetching} onRefresh={refetch} />
          }
        />
      </Box>
    </Box>
  );
};

export default SavedScreen;

const styles = StyleSheet.create({
  searchInput: {
    flex: 1,
    fontSize: 16,
    paddingVertical: 0,
    marginLeft: 8,
  },
  scrollContainer: {
    gap: 12,
  },
  input: {
    fontSize: FontSize.MEDIUM,
  },
});
