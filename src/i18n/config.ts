import type { ResourceLanguage } from 'i18next';
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import { en } from './en';
import { vi } from './vi';
import { languageStorage } from '@/storage/languageStorage';

const resources = {
  en,
  vi,
} as const;

const newResources = Object.keys(resources).reduce(
  (acc, k) => {
    const key = k as keyof typeof resources;
    acc[key] = { ...resources[key] };
    return acc;
  },
  {} as Record<keyof typeof resources, ResourceLanguage>,
);

export const initI18n = (preferred?: string) => {
  const savedLanguage = preferred ?? languageStorage.getLanguage();
  const supported = Object.keys(resources);
  const initialLanguage =
    savedLanguage && supported.includes(savedLanguage as string)
      ? (savedLanguage as string)
      : 'en';

  i18n.use(initReactI18next).init({
    lng: initialLanguage,
    fallbackLng: 'en',
    debug: process.env.NODE_ENV !== 'production',
    resources: newResources,
    defaultNS: 'common',
    ns: [
      'common',
      'onboarding',
      'getStarted',
      'screens',
      'account',
      'personalData',
      'explore',
      'topic',
      'termAndConditions',
      'supportCenter',
      'privacyPolicy',
      'language',
      'setupAccount',
      'newsdetails',
      'saved',
      'home',
      'auth',
      'publishers',
      'attendance',
      'publisherDetail',
      'post',
      'leaveRequest',
      'homeinternal',
    ],
  });
};

export type LanguagesKeys = keyof typeof resources;

export default i18n;
