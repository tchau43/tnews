/* eslint-disable react/react-in-jsx-scope */
/* eslint-disable react/jsx-no-comment-textnodes */
import React, { useEffect } from 'react';
import { useRouter } from 'expo-router';
import { useDeviceStore } from '@/store/deviceStore';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Box } from '@/components/common/Layout/Box';

export default function Index() {
  const router = useRouter();
  const { hasSeenOnboarding } = useDeviceStore();

  useEffect(() => {
    const timer = setTimeout(() => {
      router.replace('/(internal)/overtime/otRequestHistory');
      // if (hasSeenOnboarding) {
      //   router.replace('/get-started');
      // } else {
      //   router.replace('/onboarding');
      // }
    }, 100);

    return () => clearTimeout(timer);
  }, [hasSeenOnboarding, router]);

  // Loading screen
  return (
    <SafeAreaView>
      <Box flex={1} justifyContent='center' alignItems='center'></Box>
    </SafeAreaView>
  );
}
