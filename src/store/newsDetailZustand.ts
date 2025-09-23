// src/store/newsDetailZustand.ts
import type { FontKey } from '@/types/fonts';
import { create } from 'zustand';
import { ExploreThemeBg, ExploreThemeColor } from '../features/news/types/type';
export type OverviewKey = 'thismonth' | 'lastmonth';
export type WorkhourKey = 'last7days' | 'thismonth' | 'lastmonth';
export type NewsDetailState = {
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
};

export type HomeInternalState = {
  overViewState: OverviewKey;
  setOverviewState: (state: OverviewKey) => void;
  workHourState: WorkhourKey;
  setWorkHourState: (state: WorkhourKey) => void;
  reset: () => void;
};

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

export const useZustandHomeInternal = create<HomeInternalState>(set => ({
  overViewState: 'thismonth',
  setOverviewState: overViewState => set({ overViewState }),
  workHourState: 'last7days',
  setWorkHourState: workHourState => set({ workHourState }),
  reset: () =>
    set({
      workHourState: 'last7days',
      overViewState: 'thismonth',
    }),
}));
