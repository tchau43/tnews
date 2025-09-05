import { create } from 'zustand';

interface ThemeStore {
  colorScheme: 'light' | 'dark' | 'blue';
  setColorScheme: (colorScheme: 'light' | 'dark' | 'blue') => void;
  toggleTheme: () => void;
}

export const useThemeStore = create<ThemeStore>(set => ({
  colorScheme: 'light', // Default theme
  setColorScheme: colorScheme => set({ colorScheme }),
  toggleTheme: () =>
    set(state => ({
      colorScheme: state.colorScheme === 'light' ? 'dark' : 'light',
    })),
}));
