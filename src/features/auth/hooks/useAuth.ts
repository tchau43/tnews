import { useCallback, useEffect, useState } from 'react';
import { useRouter } from 'expo-router';
import { storage } from '@/lib/storage';
import { signIn, signOut } from '../api/authApi';
import type { LoginRequest, User, AuthResponse } from '../api/authApi';

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
}

export const useAuth = () => {
  const [authState, setAuthState] = useState<AuthState>({
    user: null,
    isAuthenticated: false,
    isLoading: true,
    error: null,
  });
  
  const router = useRouter();

  useEffect(() => {
    const checkStoredAuth = () => {
      console.log('=== useAuth: Checking stored auth ===');
      
      const accessToken = storage.getString('access_token');
      const userData = storage.getString('user_data');
      
      if (accessToken && userData) {
        try {
          const user = JSON.parse(userData);
          console.log('Found stored auth:', { token: accessToken.substring(0, 30) + '...', user });
          
          setAuthState({
            user,
            isLoading: false,
            error: null,  
            isAuthenticated: true,
          });
        } catch (error) {
          console.error('Error parsing stored user data:', error);
          // Clear invalid data
          storage.delete('access_token');
          storage.delete('refresh_token');
          storage.delete('user_data');

          setAuthState({
            user: null,
            isLoading: false,
            error: null,
            isAuthenticated: false,
          });
        }
      } else {
        console.log('No stored auth found');
        setAuthState(prev => ({
          ...prev,
          isLoading: false,
          isAuthenticated: false,
        }));
      }
    };

    checkStoredAuth();
  }, []);

  const login = async (credentials: LoginRequest) => {
    try {
      setAuthState(prev => ({ ...prev, isLoading: true, error: null }));
      
      const response: AuthResponse = await signIn(credentials);
      
      if (response.statusCode === 200 || response.statusCode === 0) {
        storage.set('access_token', response.data.accessToken);
        storage.set('refresh_token', response.data.refreshToken);
        storage.set('user_data', JSON.stringify(response.data.user));
        storage.set('token_expires', response.data.tokenExpires.toString());
        
        // Cập nhật state
        setAuthState({
          user: response.data.user,
          isAuthenticated: true,
          isLoading: false,
          error: null,
        });
        
        router.replace('/(tabs)');
        
        return { success: true, data: response.data };
      } else {
        throw new Error(response.message || 'Đăng nhập thất bại');
      }
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || error.message || 'Đã có lỗi xảy ra';
      
      setAuthState(prev => ({
        ...prev,
        isLoading: false,
        error: errorMessage,
      }));
      
      return { success: false, error: errorMessage };
    }
  };

  // Hàm đăng ký
  const register = async (data: any) => {
    try {
      setAuthState(prev => ({ ...prev, isLoading: true, error: null }));
            
      setAuthState(prev => ({ ...prev, isLoading: false }));
      
      router.replace('/login');
      
      return { success: true };
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || error.message || 'Đăng ký thất bại';
      
      setAuthState(prev => ({
        ...prev,
        isLoading: false,
        error: errorMessage,
      }));
      
      return { success: false, error: errorMessage };
    }
  };

  const logout = useCallback(async () => {
  console.log('=== useAuth.logout START ===');
  
  // Log tokens trước khi xóa
  const currentToken = storage.getString('access_token');
  const currentRefresh = storage.getString('refresh_token');
  
  console.log('Clearing tokens...');
  console.log('Current access token:', currentToken ? currentToken.substring(0, 30) + '...' : 'null');
  console.log('Current refresh token:', currentRefresh ? currentRefresh.substring(0, 30) + '...' : 'null');
  
  // ← SỬA: XÓA TỪNG KEY MỘT CÁCH RÕ RÀNG
  try {
    storage.delete('access_token');
    console.log('Deleted access_token');
    
    storage.delete('refresh_token');  
    console.log('Deleted refresh_token');
    
    storage.delete('user_data');
    console.log('Deleted user_data');
    
    storage.delete('token_expires');
    console.log('Deleted token_expires');
    
    // ← XÓa THÊM CÁC KEY KHÁC NẾU CÓ
    storage.delete('@access_token'); // Old format nếu có
    storage.delete('@refresh_token');
    storage.delete('@user_data');
    
  } catch (error) {
    console.error('Error deleting storage keys:', error);
  }
  
  // Verify tokens đã được xóa - CHECK NGAY LẬP TỨC
  const tokenAfterDelete = storage.getString('access_token');
  const refreshAfterDelete = storage.getString('refresh_token'); 
  const userAfterDelete = storage.getString('user_data');
  
  console.log('Verification after delete:');
  console.log('Access token after delete:', tokenAfterDelete || 'CLEARED ✅');
  console.log('Refresh token after delete:', refreshAfterDelete || 'CLEARED ✅');
  console.log('User data after delete:', userAfterDelete || 'CLEARED ✅');

  // Update state AFTER clearing storage
  setAuthState({
    isLoading: false,
    error: null,
    user: null,
    isAuthenticated: false,
  });
  
  console.log('=== useAuth.logout COMPLETED ===');
  
  // Navigate to get-started
  router.replace('/get-started');
}, [router]);

  const checkAuthState = () => {
    try {
      setAuthState(prev => ({ ...prev, isLoading: true }));
      
      const token = storage.getString('access_token');
      const userData = storage.getString('user_data');
      
      if (token && userData) {
        const user: User = JSON.parse(userData);
        
        setAuthState({
          user,
          isAuthenticated: true,
          isLoading: false,
          error: null,
        });
      } else {
        setAuthState(prev => ({ 
          ...prev, 
          isLoading: false,
          isAuthenticated: false 
        }));
      }
    } catch (error) {
      setAuthState({
        user: null,
        isAuthenticated: false,
        isLoading: false,
        error: null,
      });
    }
  };

  const clearError = () => {
    setAuthState(prev => ({ ...prev, error: null }));
  };

  const getAccessToken = () => {
    return storage.getString('access_token');
  };

  const getRefreshToken = () => {
    return storage.getString('refresh_token');
  };

  return {
    ...authState,
    login,
    register,
    logout,
    checkAuthState,
    clearError,
    getAccessToken,
    getRefreshToken,
  };
};