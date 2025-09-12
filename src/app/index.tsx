import React, { useEffect } from 'react';
import { useRouter } from 'expo-router';
import { useDeviceStore } from '@/store/deviceStore';
import { Box } from '@/components/common/Layout/Box';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function Index() {
  const router = useRouter();
  const { hasSeenOnboarding } = useDeviceStore();
  const { bottom } = useSafeAreaInsets();
  useEffect(() => {
    const timer = setTimeout(() => {
      if (hasSeenOnboarding) {
        // router.replace('/get-started');
        router.replace('/setup_account');
      } else {
        router.replace('/onboarding');
      }
    }, 100);

    return () => clearTimeout(timer);
  }, [hasSeenOnboarding, router]);

  // Loading screen
return (
    <Box flex={1} pb={bottom}>
      <Box flex={1} justifyContent="center" alignItems="center">
      </Box>
    </Box>
  );
}
