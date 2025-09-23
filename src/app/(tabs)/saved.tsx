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
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  ActivityIndicator,
  RefreshControl,
  StyleSheet,
  TextInput,
} from 'react-native';
import { FlatList } from 'react-native-gesture-handler';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const SavedScreen = () => {
  const { t } = useTranslation('saved');
  const router = useRouter();
  const [showUnlockModal, setShowUnlockModal] = useState(false);
  const { user } = useAuth();
  const { colors } = useTheme();
  const { top } = useSafeAreaInsets();
  const [searchText, setSearchText] = useState('');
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

  if (!user) {
    return (
      <Box flex={1} paddingTop={top}>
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

  const handleSearch = useCallback(() => {
    const q = searchText.trim();

    if (!q) return;

    router.push({
      pathname: '/saved/search',
      params: {
        searchText: q,
      },
    });
  }, [searchText, router]);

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
    <Box style={{ flex: 1, backgroundColor: colors.surface }}>
      <Box style={{ backgroundColor: colors.surface }}>
        <Header showBackButton={false} title={t('saved')} showMore={false} />
      </Box>
      <Box px={24} paddingTop={10}>
        <Box
          flexDirection='row'
          alignItems='center'
          backgroundColor={colors.card}
          borderRadius={40}
          px={16}
          h={52}
        >
          <Box marginRight={12} marginLeft={4}>
            <SearchIcon color={colors.textSecondary} size={18} />
          </Box>
          <TextInput
            ref={inputRef}
            onChangeText={setSearchText}
            placeholder={t('search')}
            placeholderTextColor={colors.textSecondary}
            style={[styles.searchInput]}
            selectionColor={colors.text}
            onSubmitEditing={handleSearch}
          />
        </Box>

        <FlatList
          contentContainerStyle={{ marginTop: 24, paddingBottom: 60 }}
          data={itemNewsCard ?? []}
          keyExtractor={item => item.id.toString()}
          showsVerticalScrollIndicator={false}
          showsHorizontalScrollIndicator={false}
          renderItem={({ item }) => (
            <NewsCard data={item} searchText={searchText} />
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
