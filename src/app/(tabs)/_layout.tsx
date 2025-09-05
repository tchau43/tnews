<<<<<<< HEAD
=======
import { Tabs, usePathname } from 'expo-router';
>>>>>>> 30b93cb (feat: TNEWS-25 create Support Center Screen)
import React from 'react';
import { Tabs } from 'expo-router';
import { Platform } from 'react-native';

import { useTheme } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';

export default function TabLayout() {
  const { colors } = useTheme();
<<<<<<< HEAD
  const { t } = useTranslation('screens');
=======
  const pathname = usePathname();

  // Hide tab bar when in profile stack (except profile index)
  const shouldHideTabBar = pathname.startsWith('/profile/') && pathname !== '/profile';
>>>>>>> 30b93cb (feat: TNEWS-25 create Support Center Screen)

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarStyle: shouldHideTabBar 
          ? { display: 'none' }
          : Platform.select({
              ios: {
                // Use a transparent background on iOS to show the blur effect
                position: 'absolute',
              },
              default: {},
            }),
      }}
    >
      <Tabs.Screen
        name='index'
        options={{
          title: 'Home',
          tabBarIcon: ({ color }) => (
            <Ionicons size={28} name='home' color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name='explore'
        options={{
          title: 'Explore',
          tabBarIcon: ({ color }) => (
            <Ionicons size={28} name="code" color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name='profile'
        options={{
          title: t('profile'),
          tabBarIcon: ({ color }) => (
            <Ionicons size={28} name='person' color={color} />
          ),
        }}
      />
    </Tabs>
  );
}
