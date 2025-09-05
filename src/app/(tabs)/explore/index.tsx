import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import SuggestedCreatorItem from '@/features/explore/components/SuggestedCreatorItem';
import { useSuggestedCreators } from '@/features/explore/hooks/useSuggestedCreators';
import { BorderRadius } from '@/theme/borderRadius';
import { colors } from '@/theme/colors';
import { FontSize } from '@/theme/fonts';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@react-navigation/native';
import { useRouter } from 'expo-router';
import { useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Platform, ScrollView, TextInput } from 'react-native';
import {
  SafeAreaView,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';

const ExploreScreen = () => {
  const { t } = useTranslation('explore');
  const { top } = useSafeAreaInsets();
  const [searchText, setSearchText] = useState('');
  const { colors: themeColors } = useTheme();

  const inputRef = useRef<TextInput>(null);
  const router = useRouter();

  const { data: suggestedCreators } = useSuggestedCreators();

  const handleSearch = () => {
    if (!searchText) return;

    router.push({
      pathname: '/explore/search',
      params: { searchText: searchText },
    });
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: themeColors.surface }}>
      <Box px={24} marginTop={top} paddingTop={25}>
        <Text fontSize={FontSize.EXTRA_LARGE} fontWeight='bold'>
          {t('title')}
        </Text>

        <Box
          flexDirection='row'
          alignItems='center'
          borderRadius={BorderRadius.FULL}
          px={16}
          py={14}
          marginTop={20}
        >
          <Ionicons name='search' size={24} />
          <TextInput
            ref={inputRef}
            style={[
              Platform.OS === 'ios' && {
                paddingVertical: 16,
              },
            ]}
            placeholder={t('searchPlaceholder')}
            value={searchText}
            onChangeText={setSearchText}
            onSubmitEditing={handleSearch}
          />
        </Box>

        <Box>
          <Text fontWeight='semibold'>{t('trendingTopics')}</Text>

          <Box flexDirection='row' flexWrap='wrap' gap={10} marginTop={16}>
            <Box
              bgColor={colors.greyscale[50]}
              px={12}
              py={4}
              borderRadius={BorderRadius.LARGE}
            >
              <Text fontSize={FontSize.MEDIUM}>#ScienceBreakthroughs</Text>
            </Box>

            <Box
              bgColor={colors.greyscale[50]}
              px={12}
              py={4}
              borderRadius={BorderRadius.LARGE}
            >
              <Text fontSize={FontSize.MEDIUM}>#SportsDigest</Text>
            </Box>

            <Box
              bgColor={colors.greyscale[50]}
              px={12}
              py={4}
              borderRadius={BorderRadius.LARGE}
            >
              <Text fontSize={FontSize.MEDIUM}>#TechUpdates</Text>
            </Box>

            <Box
              bgColor={colors.greyscale[50]}
              px={12}
              py={4}
              borderRadius={BorderRadius.LARGE}
            >
              <Text fontSize={FontSize.MEDIUM}>#HealthInsights</Text>
            </Box>
          </Box>
        </Box>

        <Box marginTop={28}>
          <Box
            flexDirection='row'
            alignItems='center'
            justifyContent='space-between'
          >
            <Text>{t('suggestedCreator')}</Text>

            <Text fontWeight='semibold' color={themeColors.primary}>
              {t('seeAll')}
            </Text>
          </Box>

          <ScrollView horizontal>
            <Box flexDirection='row' marginTop={16} gap={24}>
              {suggestedCreators?.map(creator => {
                return (
                  <SuggestedCreatorItem
                    key={creator.id}
                    avatar={creator.avatar}
                    name={creator.name}
                    username={creator.username}
                  />
                );
              })}
            </Box>
          </ScrollView>
        </Box>
      </Box>
    </SafeAreaView>
  );
};

export default ExploreScreen;
