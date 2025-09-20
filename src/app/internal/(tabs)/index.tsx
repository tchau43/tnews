import React from 'react';
import { Box } from '@/components/common/Layout/Box';
import { useRouter } from 'expo-router';
import { Text } from '@/components/common/Text/Text';
import Button from '@/components/common/Button/Button';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const IndexScreen = () => {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  return (
    <Box top={Math.max(insets.top, 16)}>
      <Text>Internal</Text>
      <Button
        text='Move to notifications screen'
        onPress={() => router.push('/internal/notifications')}
      />
      <Button
        text='Move to history screen'
        onPress={() => router.push('./history')}
      />
    </Box>
  );
};

export default IndexScreen;
