import React from 'react';
import { Stack } from 'expo-router';

export default function ProfileStackLayout() {
  return (
    <Stack
      screenOptions={{
        // headerShown: false,
        headerTitleAlign: 'center',
      }}
    >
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
      {/* <Stack.Screen
        name="account-security"
        options={{
          headerTitle: 'Account Security',
        }}
      /> */}
      <Stack.Screen
        name="privacy-policy"
        options={{
          headerTitle: 'Privacy Policy',
        }}
      />
      <Stack.Screen
        name="support-center"
        options={{
          headerTitle: 'Support Center',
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
