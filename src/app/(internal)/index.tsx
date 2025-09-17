import Button from '@/components/common/Button/Button';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import { useRouter } from 'expo-router';

const InternalScreen = () => {
  const router = useRouter();
  return (
    <Box>
      <Text>Internal</Text>
      <Button
        text='Move to notifications screen'
        onPress={() => router.push('/(internal)/notifications')}
      />
    </Box>
  );
};

export default InternalScreen;
