import React from 'react';
import { Box } from '@/components/common/Layout/Box';
import { useRouter } from 'expo-router';
import { Text } from '@/components/common/Text/Text';
import Button from '@/components/common/Button/Button';

const IndexScreen = () => {
  const router = useRouter();

  return (
    <Box>
      <Text>Internal</Text>
      <Button
        text='Move to notifications screen'
        onPress={() => router.push('/internal/notifications')}
      />
    </Box>
  );
};

export default IndexScreen;
