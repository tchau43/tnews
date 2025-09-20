import { useEffect, useState, useRef } from 'react';
import { useRouter } from 'expo-router';
import { useDeviceStore } from '@/store/deviceStore';
import { getAccessToken } from '@/storage/authStorage';
import { useAuth } from '@/features/auth/hooks/useAuth';

export default function Index() {
  const router = useRouter();
  const { hasSeenOnboarding } = useDeviceStore();
  const [isChecking, setIsChecking] = useState(true);
  const { user, isLoading: userLoading } = useAuth();
  const hasNavigated = useRef(false);

  useEffect(() => {
    const checkAuthAndNavigate = async () => {
      try {
        if (userLoading) {
          return;
        }

        if (hasNavigated.current) {
          return;
        }

        await new Promise(resolve => setTimeout(resolve, 2000));

        if (hasNavigated.current) {
          return;
        }

        const accessToken = await getAccessToken();
        hasNavigated.current = true;

        if (!hasSeenOnboarding) {
          router.replace('/onboarding');
        } else if (accessToken && user) {
          router.replace('/(tabs)');
        } else if (accessToken && !user) {
          router.replace('/(tabs)');
        } else {
          router.replace('/get-started');
        }
      } catch (error) {
        console.error('Navigation error:', error);
        hasNavigated.current = true;
        router.replace(hasSeenOnboarding ? '/get-started' : '/onboarding');
      } finally {
        setIsChecking(false);
      }
    };

    checkAuthAndNavigate();
  }, [hasSeenOnboarding, router, user, userLoading]);

  useEffect(() => {
    hasNavigated.current = false;
  }, [user]);

  if (isChecking || userLoading) {
    return null;
  }

  return null;
}
