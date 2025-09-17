import React from 'react';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import SimpleModal from '@/components/modal/SimpleModal';

const IndexScreen = () => {
  const router = useRouter();
  const { top } = useSafeAreaInsets();
  return <Box style={{ paddingTop: top }}>
    <Text onPress={() => router.push('/internal/overtime/otRequest')}>otRequest</Text>
    <Text onPress={() => router.push('/internal/overtime/otRequestHistory')}>otRequestHistory</Text>
  </Box>;
};

export default IndexScreen;
