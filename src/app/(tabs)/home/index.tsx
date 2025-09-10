import Button from '@/components/common/Button';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import { router } from 'expo-router';
import React from 'react';
const HomeScreen = () => {
  const navigateToNewsDetails = (id: string) => {
    router.push(`/home/news/${id}`);
  };

  // hỏi lại cái này

  return (
    <Box flex={1} alignItems='center' justifyContent='center'>
      <Text fontSize={30} fontWeight='bold'>
        Danh sách bài viết
      </Text>

      <Button
        text='Xem chi tiết bài viết'
        onPress={() => navigateToNewsDetails('123')}
      />
    </Box>
  );
};

export default HomeScreen;
