import { Tabs } from 'expo-router';
import React from 'react';
import { useTheme } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';

export default function TabLayout() {
  const { colors } = useTheme();

  return (
    <Tabs screenOptions={{ headerShown: false, tabBarActiveTintColor: colors.primary }}>
      <Tabs.Screen
        name="home"                    // Chỉ "home", không "home/index"
        options={{
          title: 'Home',
          tabBarLabel: 'Home',
          tabBarIcon: ({ color, size }) => <Ionicons name="home" size={size ?? 24} color={color} />,
        }}
      />
      <Tabs.Screen
        name="explore"                 // Chỉ "explore", không "explore/index"
        options={{
          title: 'Explore',
          tabBarLabel: 'Explore',
          tabBarIcon: ({ color, size }) => <Ionicons name="compass" size={size ?? 24} color={color} />,
        }}
      />
      <Tabs.Screen
        name="saved"                   // Chỉ "saved", không "saved/index"
        options={{
          title: 'Saved',
          tabBarLabel: 'Saved',
          tabBarIcon: ({ color, size }) => <Ionicons name="bookmark" size={size ?? 24} color={color} />,
        }}
      />
      <Tabs.Screen
        name="profile"                 // Chỉ "profile", không "profile/index"
        options={{
          title: 'Profile',
          tabBarLabel: 'Profile',
          tabBarIcon: ({ color, size }) => <Ionicons name="person" size={size ?? 24} color={color} />,
        }}
      />
    </Tabs>
  );
}