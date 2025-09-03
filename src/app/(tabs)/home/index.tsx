import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import {router } from 'expo-router';
import  Button  from '@/components/common/Button';
import { defaultTo } from 'lodash';
const  HomeScreen = () => {


  const NavigateToNewsDetails = (id:string) => {
    router.push(`/home/news/${id}`);
  }

  return (
    <Box flex={1} alignItems="center" justifyContent="center">
      <Text fontSize={30} fontWeight='bold'>Danh sách bài viết</Text>

      <Button text = "Xem chi tiết bài viết"
      onPress = {()=> NavigateToNewsDetails('123')}/>
      
    </Box>
  );
}

export default HomeScreen;