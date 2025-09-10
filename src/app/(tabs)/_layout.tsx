import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@react-navigation/native';
import { Tabs } from 'expo-router';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { Platform } from 'react-native';
export default function TabLayout() {
  const { colors } = useTheme();
  const { t } = useTranslation('screens');

  return (
    <Tabs
      initialRouteName='index'
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarHideOnKeyboard: true,
        tabBarStyle: Platform.select({
          ios: {
            position: 'absolute',
            backgroundColor: colors.card,
            borderTopWidth: 0,
          },
          default: {
            backgroundColor: colors.card,
            borderTopWidth: 0,
            elevation: 0,
          },
        }),
      }}
    >
      <Tabs.Screen
        name='index'
        options={{
          title: t('home'),
          tabBarIcon: ({ color, size, focused }) => (
            <Ionicons
              name={focused ? 'home' : 'home-outline'}
              size={size ?? 24}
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
            <Ionicons size={28} name='code' color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name='account'
        options={{
          title: t('profile'),
          tabBarIcon: ({ color, size }) => (
            <Ionicons size={size ?? 28} name='code' color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name='saved'
        options={{
          title: t('save'),
          tabBarIcon: ({ color, size, focused }) => (
            <Ionicons
              name={focused ? 'bookmark' : 'bookmark-outline'}
              size={size ?? 24}
              color={color}
            />
          ),
        }}
      />
    </Tabs>
  );
}
