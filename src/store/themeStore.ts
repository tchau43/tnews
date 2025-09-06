import { create } from 'zustand';
interface ThemeStore {
  colorScheme: 'light' | 'dark';
  setColorScheme: (colorScheme: 'light' | 'dark') => void;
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
