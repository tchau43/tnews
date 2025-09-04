import { create } from 'zustand';

interface DeviceStore {
  hasSeenOnboarding: boolean;
  setHasSeenOnboarding: (hasSeenOnboarding: boolean) => void;
}

export const useDeviceStore = create<DeviceStore>(set => ({
  hasSeenOnboarding: false,
  setHasSeenOnboarding: hasSeenOnboarding => set({ hasSeenOnboarding }),
}));