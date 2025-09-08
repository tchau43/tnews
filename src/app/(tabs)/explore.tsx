import SearchIcon from '@/assets/icons/svg/SearchIcon';
import Button from '@/components/common/Button';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import SuggestedCreatorItem from '@/features/explore/components/SuggestedCreatorItem';
import TrendingTopicItem from '@/features/explore/components/TrendingTopicItem';
import { useSuggestedCreators } from '@/features/explore/hooks/useSuggestedCreators';
import { useTrendingTopics } from '@/features/explore/hooks/useTrendingTopics';
import { BorderRadius } from '@/theme/borderRadius';
import { FontSize } from '@/theme/fonts';
import { useTheme } from '@react-navigation/native';
import { useRouter } from 'expo-router';
import React, { useCallback, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { FlatList, Platform, TextInput } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const ExploreScreen = () => {
  const { t } = useTranslation('explore');
  const [searchText, setSearchText] = useState('');
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();

  const inputRef = useRef<TextInput>(null);
  const router = useRouter();

  const { data: suggestedCreators } = useSuggestedCreators();
  const { data: trendingTopics } = useTrendingTopics();

  const handleSearch = useCallback(() => {
    const q = searchText.trim();

    if (!q) return;

    router.push({
      pathname: '/explore/search',
      params: {
        searchText: q,
      },
    });
  }, [searchText, router]);

  return (
    <Box flex={1} bgColor={colors.surface} pt={insets.top} pb={insets.bottom}>
      <Box px={24} paddingTop={25}>
        <Text fontSize={FontSize.EXTRA_LARGE} fontWeight='bold'>
          {t('title')}
        </Text>

        <Box marginTop={20}>
          <Box
            flexDirection='row'
            alignItems='center'
            backgroundColor={colors.card}
            px={15}
            py={8}
            borderRadius={BorderRadius.FULL}
          >
            <SearchIcon />
            <TextInput
              ref={inputRef}
              style={[
                { flex: 1, color: colors.text, paddingHorizontal: 8 },
                Platform.OS === 'ios' && {
                  paddingVertical: 16,
                },
              ]}
              placeholder={t('searchPlaceholder')}
              placeholderTextColor={colors.textSecondary}
              value={searchText}
              onChangeText={setSearchText}
              onSubmitEditing={handleSearch}
            />
          </Box>
        </Box>

        <Box marginTop={28}>
          <Box
            onPress={() => router.push('/explore/topics')}
            accessibilityRole='button'
            accessibilityLabel={t('trendingTopics')}
            hitSlop={8}
          >
            <Text fontWeight='semibold' fontSize={16}>
              {t('trendingTopics')}
            </Text>

            <Button
              variant='text'
              text={t('seeAll')}
              onPress={() => router.push('/topics')}
              textStyle={{
                color: colors.primary,
                fontSize: FontSize.MEDIUM,
              }}
            />
          </Box>

          <Box flexDirection='row' flexWrap='wrap' gap={10} marginTop={16}>
            {trendingTopics?.map(topic => {
              return <TrendingTopicItem key={topic.id} title={topic.title} />;
            })}
          </Box>
        </Box>

        <Box marginTop={28}>
          <Box
            flexDirection='row'
            alignItems='center'
            justifyContent='space-between'
          >
            <Text fontWeight='semibold' fontSize={16}>
              {t('suggestedCreator')}
            </Text>

            <Button
              variant='text'
              text={t('seeAll')}
              onPress={() => router.push('/publishers')}
              textStyle={{
                color: colors.primary,
                fontSize: FontSize.MEDIUM,
              }}
            />
          </Box>

          <FlatList
            data={suggestedCreators ?? []}
            keyExtractor={item => item.id.toString()}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ marginTop: 16 }}
            ItemSeparatorComponent={() => <Box width={24} />}
            renderItem={({ item }) => (
              <SuggestedCreatorItem
                avatar={item.avatar}
                name={item.name}
                username={item.username}
              />
            )}
          />
        </Box>
      </Box>
    </Box>
  );
};

export default ExploreScreen;
