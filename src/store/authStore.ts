import { create } from 'zustand';
import { MMKV } from 'react-native-mmkv';
import { getMe } from '@/features/auth/apis/authMe';
import type { User } from '@/types/types';
import { clearAllAuth } from '@/storage/authStorage';

const userStorage = new MMKV({ id: 'auth-user' });
const K_USER = 'user';

function saveUser(user: User) {
  userStorage.set(K_USER, JSON.stringify(user));
}
function loadUser(): User | null {
  const raw = userStorage.getString(K_USER);
  return raw ? (JSON.parse(raw) as User) : null;
}
function clearUser() {
  userStorage.delete(K_USER);
}

interface AuthState {
  user: User | null;
  isLoading: boolean;
  error: string | null;
}

interface AuthActions {
  fetchMe: () => Promise<void>;
  setUser: (user: User) => void;
  clear: () => Promise<void>;
}

export const useAuthStore = create<AuthState & AuthActions>(set => ({
  user: loadUser(),
  isLoading: false,
  error: null,

  fetchMe: async () => {
    set({ isLoading: true, error: null });
    try {
      const user = await getMe();
      saveUser(user);
      set({ user, isLoading: false });
    } catch (e: unknown) {
      const message = e instanceof Error ? e.message : 'Failed to fetch user';
      set(s => ({
        user: s.user, 
        error: message,
        isLoading: false,
      }));
    }
  },

  setUser: (user: User) => {
    saveUser(user);
    set({ user });
  },

  clear: async () => {
    await clearAllAuth();
    clearUser();
    set({ user: null, error: null });
  },
}));
