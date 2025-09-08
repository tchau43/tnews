import { create } from 'zustand';

interface NewsDetailsThemeStore {
  backgroundColor: string;
  setBackgroundColor: (color: string) => void;
  colorScheme: 'light' | 'dark';
  setColorScheme: (colorScheme: 'light' | 'dark') => void;
  toggleTheme: () => void;
}

export const useNewsDetailsThemeStore = create<NewsDetailsThemeStore>(set => ({
  backgroundColor: '#FFFFFF', // Default background
  setBackgroundColor: (backgroundColor: string) => set({ backgroundColor }),
  colorScheme: 'light',
  setColorScheme: (colorScheme: 'light' | 'dark') => set({ colorScheme }),
  toggleTheme: () =>
    set(state => ({
      colorScheme: state.colorScheme === 'light' ? 'dark' : 'light',
    })),
}));
