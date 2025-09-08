import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface DeviceStore {
  hasSeenOnboarding: boolean;
  setHasSeenOnboarding: (hasSeenOnboarding: boolean) => void;
}

export const useDeviceStore = create<DeviceStore>()(
  persist(
    (set) => ({
      hasSeenOnboarding: false,
      setHasSeenOnboarding: (hasSeenOnboarding) => set({ hasSeenOnboarding }),
    }),
    {
      name: 'device',
      storage: createJSONStorage(() => AsyncStorage),
      version: 1,
    }
  )
);