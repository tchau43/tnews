import { storage } from '@/lib/storage';

const LANGUAGE_STORAGE_KEY = 'selected_language';

export type Language = 'en' | 'vi';

export const languageStorage = {
  setLanguage: (language: Language): void => {
    storage.set(LANGUAGE_STORAGE_KEY, language);
  },

  getLanguage: (): Language | null => {
    const raw = storage.getString(LANGUAGE_STORAGE_KEY);
    return raw === 'en' || raw === 'vi' ? (raw as Language) : null;
  },

  removeLanguage: (): void => {
    storage.delete(LANGUAGE_STORAGE_KEY);
  },

  hasLanguage: (): boolean => {
    return storage.contains(LANGUAGE_STORAGE_KEY);
  },
};
