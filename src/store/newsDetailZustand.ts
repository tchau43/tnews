// src/store/newsDetailZustand.ts
import type { FontKey } from '@/types/fonts';
import { create } from 'zustand';
import { ExploreThemeBg, ExploreThemeColor } from '../features/news/types/type';

interface NewsDetailState {
  fontScale: number;
  setFontScale: (scale: number) => void;
  fontFamily: FontKey;
  setFontFamily: (family: FontKey) => void;
  backgroundColor: ExploreThemeBg;
  setBackgroundColor: (color: ExploreThemeBg) => void;
  colorScheme: ExploreThemeColor;
  setColorScheme: (scheme: ExploreThemeColor) => void;
  overide: boolean;
  setOveride: (overide: boolean) => void;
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
  overide: false,
  setOveride: (overide: boolean) => set({ overide }),
  reset: () =>
    set({
      fontScale: 1,
      fontFamily: 'Inter',
      backgroundColor: '#FFFFFF',
      colorScheme: 'light',
    }),
}));
