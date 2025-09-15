import IconBookMark from '@/assets/icons/svg/IconBookmark';
import IconHome from '@/assets/icons/svg/IconHome';
import IconUser from '@/assets/icons/svg/IconUser';
import SearchIcon from '@/assets/icons/svg/SearchIcon';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@react-navigation/native';
import { Tabs } from 'expo-router';
import React from 'react';
import { useTranslation } from 'react-i18next';

export default function TabLayout() {
  const { colors } = useTheme();
  const { t } = useTranslation('screens');

  return (
    <Tabs
      initialRouteName='request'
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarHideOnKeyboard: true,
        tabBarStyle: {
          backgroundColor: colors.background,
          borderTopWidth: 0,
          elevation: 0,
        },
      }}
    >
      <Tabs.Screen
        name='index'
        options={{
          title: 'Home',
          tabBarIcon: ({ color }) => <IconHome size={24} color={color} />,
        }}
      />

      <Tabs.Screen
        name='request'
        options={{
          title: t('request'),
          tabBarIcon: ({ color }) => <IconHome size={24} color={color} />,
        }}
      />
    </Tabs>
  );
}
