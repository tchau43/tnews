import { FlatList } from 'react-native';
import { Box } from '@/components/common/Layout/Box';
import { colors } from '@/theme/colors';
import { topicsData } from '@/features/topics/constants';
import TopicItem from '@/features/topics/components/TopicItem';

export default function Topics() {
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
