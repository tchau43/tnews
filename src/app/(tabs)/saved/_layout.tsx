import { defaultStackScreenOptions } from '@/navigation/defaultStackOptions';
import { Stack } from 'expo-router';
import React from 'react';
export default function SavedLayout() {
  return (
    <Stack
      screenOptions={{
        ...defaultStackScreenOptions,
<<<<<<< HEAD
        headerShown: false,
        headerTitleAlign: 'center',
        headerTitle: 'Save',
        headerStyle: {
          backgroundColor: '#F6F8FA', // đổi màu nền header
        },
        headerTitleStyle: {
          fontWeight: 'bold',
          fontSize: 20,
          color: 'black', // màu chữ title
        },
=======
>>>>>>> main
      }}
    >
      <Stack.Screen name='saved' />
    </Stack>
  );
}
