import React from 'react';
import { Tabs } from 'expo-router';
import { Platform } from 'react-native';
import { useTheme } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';

export default function TabLayout() {
  const { colors } = useTheme();
  const { t } = useTranslation('screens');

  return (
    <Tabs
      initialRouteName='index'
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarStyle: Platform.select({
          ios: {
            position: 'absolute',
          },
          default: {},
        }),
      }}
    >
      <Tabs.Screen
        name='index'
        options={{
          title: t('home'),
          tabBarIcon: ({ color, focused }) => (
            <Ionicons
              size={28}
              name={focused ? 'home' : 'home-outline'}
              color={color}
            />
          ),
        }}
      />
      
      <Tabs.Screen
        name='explore'
        options={{
          title: t('explore'),
          tabBarIcon: ({ color }) => (
            <Ionicons size={28} name="code" color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name='accountSetting'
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
