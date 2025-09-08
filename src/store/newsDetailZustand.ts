// src/store/newsDetailZustand.ts
import type { FontKey } from '@/types/fonts';
import { create } from 'zustand';

interface NewsDetailState {
  fontScale: number;
  setFontScale: (scale: number) => void;
  fontFamily: FontKey;
  setFontFamily: (family: FontKey) => void;
  backgroundColor: string;
  setBackgroundColor: (color: string) => void;
  colorScheme: 'light' | 'dark';
  setColorScheme: (scheme: 'light' | 'dark') => void;

  // Reset về mặc định
  reset: () => void;
}

export const useNewsDetailZustand = create<NewsDetailState>(set => ({
  fontScale: 1,
  setFontScale: fontScale => set({ fontScale }),
  fontFamily: 'Inter',
  setFontFamily: fontFamily => set({ fontFamily }),
  backgroundColor: '#FFFFFF',
  setBackgroundColor: backgroundColor => set({ backgroundColor }),
  colorScheme: 'light',
  setColorScheme: colorScheme => set({ colorScheme }),

  reset: () =>
    set({
      fontScale: 1,
      fontFamily: 'Inter',
      backgroundColor: '#FFFFFF',
      colorScheme: 'light',
    }),
}));
