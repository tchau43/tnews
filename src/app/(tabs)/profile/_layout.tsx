import React from 'react';
import { Stack } from 'expo-router';

export default function ProfileStackLayout() {
  return (
    <Stack>
      <Stack.Screen
        name="index"
        options={{
          headerTitle: 'Account',
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="personal-data"
        options={{
          headerTitle: 'Personal Data',
        }}
      />
      <Stack.Screen
        name="account-security"
        options={{
          headerTitle: 'Account Security',
        }}
      />
      <Stack.Screen
        name="delete-account"
        options={{
          headerTitle: 'Delete Account',
          presentation: 'modal',
        }}
      />
    </Stack>
  );
}
