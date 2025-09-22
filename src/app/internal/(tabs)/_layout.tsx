import React from 'react';
import CustomTabBar from '@/components/tab/CustomTabBar';
import { Tabs } from 'expo-router';

export default function Layout() {
  return (
    <Tabs
      tabBar={props => <CustomTabBar {...props} />}
      screenOptions={{
        headerShown: false,
      }}
    >
      <Tabs.Screen name='home' />
      <Tabs.Screen name='requests' />
      <Tabs.Screen name='index' />
      <Tabs.Screen name='history' />
      <Tabs.Screen name='profile' />
    </Tabs>
  );
}
