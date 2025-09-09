import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import React, { useEffect, useState } from 'react';
import TextField from '@/components/common/TextField/TextField';
import Button from '@/components/common/Button';
import Spinner from '@/components/common/Button/Spinner';
import { Ionicons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';
import { useTheme } from '@react-navigation/native';
import { useRouter } from 'expo-router';

export default function HomeScreen() {
  const { colors } = useTheme();
  const { t } = useTranslation();
  const router = useRouter();

  const [value, setValue] = useState('Value');

  useEffect(() => {
    router.push('/setup_account');
  }, []);

  return (
    <Box flex={1} gap={8} padding={8}>
      <Button
        text='text-inline'
        variant='text-inline'
        onPress={() => {
          console.log('Press Text Inline Button');
        }}
      />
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
        variant={'primary'}
      />
      <Button
        text='Secondary'
        onPress={() => {
          console.log('Press Secondary Button');
        }}
        variant={'secondary'}
      />
      <Button
        text='Tertiary'
        onPress={() => {
          console.log('Press Tertiary Button');
        }}
        variant={'tertiary'}
      />
      <Button
        text='Text'
        onPress={() => {
          console.log('Press Text Button');
        }}
        variant={'text'}
      />
    </Box>
  );
}
