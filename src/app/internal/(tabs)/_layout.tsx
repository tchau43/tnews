import React from 'react';
import { Tabs } from 'expo-router';

export default function Layout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
      }}
    >
      <Tabs.Screen name='home' />
      <Tabs.Screen name='requests' />
      <Tabs.Screen name='index' />
      <Tabs.Screen name='history' />
      <Tabs.Screen name='account' />
    </Tabs>
  );
}