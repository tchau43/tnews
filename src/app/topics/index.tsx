import { FlatList } from 'react-native';
import { Box } from '@/components/common/Layout/Box';
import { colors } from '@/theme/colors';
import TopicItem from '@/features/topics/components/TopicItem';
import { useGetTopics } from '@/features/topics/hooks/useGetTopics';

export default function Topics() {
  const { data: topicsData } = useGetTopics();

  return (
    <Box flex={1} bgColor={colors.greyscale[25]}>
      <FlatList
        data={topicsData}
        keyExtractor={item => item.id.toString()}
        renderItem={({ item }) => <TopicItem {...item} />}
      />
    </Box>
  );
}
