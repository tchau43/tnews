// import { create } from 'zustand';

// export type FontKey = 'Inter' | 'Roboto' | 'Poppins' | 'Lato' | 'Montserrat';
import type { FontKey } from '@/types/fonts';
import { create } from 'zustand';
interface FontStore {
  fontFamily: FontKey;
  setFontFamily: (fontFamily: FontKey) => void;
  fontScale: number;
  setFontScale: (fontScale: number) => void; // khai báo rõ kiểu
}

export const useFontStore = create<FontStore>(set => ({
  fontFamily: 'Inter',
  setFontFamily: (fontFamily: FontKey) => set({ fontFamily }),
  fontScale: 1,
  setFontScale: (fontScale: number) =>
    set({
      fontScale: Math.min(
        1.6,
        Math.max(0.8, Number.isFinite(fontScale) ? fontScale : 1),
      ),
    }),
}));
