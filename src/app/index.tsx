import React, { useEffect, useState } from 'react';
import { useRouter } from 'expo-router';
import { useDeviceStore } from '@/store/deviceStore';
import { Box } from '@/components/common/Layout/Box';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { storage } from '@/lib/storage'; 
import { useAuth } from '@/features/auth/hooks/useAuth'; 

export default function Index() {
  const router = useRouter();
  const { hasSeenOnboarding } = useDeviceStore();
  const { bottom } = useSafeAreaInsets();
  const { isAuthenticated, user } = useAuth(); 
  const [isChecking, setIsChecking] = useState(true); 

  useEffect(() => {
    const checkAuthAndNavigate = async () => {
      console.log('=== INDEX SCREEN - CHECKING AUTH ===');
      
      // Kiểm tra token trong storage
      const accessToken = storage.getString('access_token');
      const userData = storage.getString('user_data');
      
      console.log('Access token:', accessToken ? `${accessToken.substring(0, 30)}...` : 'null');
      console.log('User data:', userData ? JSON.parse(userData) : 'null');
      console.log('Auth hook isAuthenticated:', isAuthenticated);
      console.log('Auth hook user:', user);
      console.log('Has seen onboarding:', hasSeenOnboarding);
      
      // Đợi một chút để auth hook có thời gian load
      await new Promise(resolve => setTimeout(resolve, 100));
      
      // Logic navigation
      if (!hasSeenOnboarding) {
        // Chưa xem onboarding -> đi onboarding
        console.log('Navigating to onboarding (first time user)');
        router.replace('/onboarding');
      } else if (accessToken && userData) {
        // Có token và user data -> đã đăng nhập -> vào app
        console.log('User is authenticated, navigating to main app');
        router.replace('/(tabs)');
      } else {
        // Không có token -> chưa đăng nhập -> get-started
        console.log('User not authenticated, navigating to get-started');
        router.replace('/get-started');
      }
      
      console.log('======================================');
      setIsChecking(false);
    };

    checkAuthAndNavigate();
  }, [hasSeenOnboarding, router]);

  // Loading screen
return (
    <Box flex={1} pb={bottom}>
      <Box flex={1} justifyContent="center" alignItems="center">
      </Box>
    </Box>
  );
}