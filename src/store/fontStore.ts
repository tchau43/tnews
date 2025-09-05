import { create } from 'zustand';

export type FontKey = 'Inter' | 'Roboto' | 'Poppins' | 'Lato' | 'Montse';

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
  setFontScale: (fontScale: number) => set({ fontScale }), // khai báo rõ kiểu
}));
