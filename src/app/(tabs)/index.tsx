import Button from '@/components/common/Button';
import Spinner from '@/components/common/Button/Spinner';
import { Box } from '@/components/common/Layout/Box';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { HeaderHome } from '@/features/home/component/HeaderHome';
import { HomeTopic } from '@/features/home/component/HomeTopic';
import { EventCard } from '@/features/home/component/EventCard';
import { RecentNewsSection } from '@/features/home/component/RecentNews';
import { TrendingNewsSection } from '@/features/home/component/TrendingNewsSection';
import { useTheme } from '@react-navigation/native';
import {
  categories,
  featuredEvent,
  recentNews,
  trendingNews,
} from '@/features/home/api';
import IconSearch from '@/assets/icons/IconSearch';
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';

const HomeScreen = () => {
  const router = useRouter();
  const { top } = useSafeAreaInsets();
  const [selected, setSelected] = useState('all');
  const { colors } = useTheme();
  const { t } = useTranslation('home');
  const { t } = useTranslation();

  const [value, setValue] = useState('Value');

  return (
    <Box paddingTop={top} backgroundColor={colors.background} flex={1}>
      <HeaderHome
        name='Polina Shemanova'
        greeting={t('greetings')}
        hasNotification
        onPressNotification={() => router.push('/notification')}
    <Box flex={1} gap={8} padding={8}>
      <Button
        text='text-inline'
        variant='text-inline'
        onPress={() => {
          console.log('Press Text Inline Button');
        }}
      />
      <Box paddingX={24}>
        <Box
          flexDirection='row'
          alignItems='center'
          backgroundColor={colors.card}
          borderRadius={24}
          paddingX={16}
          height={52}
          marginY={10}
        >
          <IconSearch color={colors.textSecondary} size={18} />
          <TextInput
            placeholder={t('search')}
            placeholderTextColor={colors.textSecondary}
            style={[styles.searchInput, { color: colors.text }]}
          />
        </Box>
        <HomeTopic
          data={categories}
          selectedId={selected}
          onChange={setSelected}
        />
      </Box>

      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <EventCard
          imageUrl={featuredEvent.imageUrl}
          category={featuredEvent.category}
          title={featuredEvent.title}
          timeText={featuredEvent.timeText}
          readTimeText={featuredEvent.readTimeText}
        />
        <RecentNewsSection
          data={recentNews.slice(0, 3)}
          title={t('recentNews')}
          onPressSeeAll={() => router.push('/recent_news')}
          scrollEnable={false}
        />
        <TrendingNewsSection
          data={trendingNews.slice(0, 3)}
          title={t('trendingNews')}
          onPressSeeAll={() => router.push('/trending')}
        />
      </ScrollView>
      <TextField
        label='Email'
        placeholder='Your email'
        left={<Ionicons size={20} name='home' color={colors.text} />}
        value={value}
        onChangeText={setValue}
      />
      <Spinner color={colors.text} />
      <Button
        text={'Custom'}
        variant='custom'
        onPress={() => {
          console.log('Press Custom Button');
        }}
      >
        <Text color={colors.primary}>Custom Text</Text>
      </Button>
      <Button
        text='Icon'
        icon={<Ionicons size={20} name='home' color={colors.text} />}
        onPress={() => {
          console.log('Press Icon Button');
        }}
        size='medium'
      />
      <Button
        text='Primary Default'
        subtext='Primary Default Subtext'
        onPress={() => {
          console.log('Press Primary Default Button');
        }}
        size='default'
        rounded
      />
      <Button
        text='Primary Medium'
        subtext='Primary Medium Subtext'
        onPress={() => {
          console.log('Press Primary Medium Button');
        }}
        size='medium'
      />
      <Button
        text='Primary'
        onPress={() => {
          console.log('Press Primary Button');
        }}
        variant='primary'
      />
      <Button
        text='Secondary'
        onPress={() => {
          console.log('Press Secondary Button');
        }}
        variant='secondary'
      />
      <Button
        text='Tertiary'
        onPress={() => {
          console.log('Press Tertiary Button');
        }}
        variant='tertiary'
      />
      <Button
        text='Text'
        onPress={() => {
          console.log('Press Text Button');
        }}
        variant='text'
      />
    </Box>
  );
};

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
});

export default HomeScreen;
