import 'i18next';
import type en from './en';

type RecursiveKeyOf<T> = T extends object
  ? {
      [K in keyof T]: `${Exclude<K, symbol>}${'' | `.${RecursiveKeyOf<T[K]>}`}`;
    }[keyof T]
  : never;

type Translation<Key> = Record<RecursiveKeyOf<Key>, string>;

declare module 'i18next' {
  export interface CustomTypeOptions {
    defaultNS: 'common';
    // custom resources type
    resources: {
      common: Translation<typeof en.common>;
      onboarding: Translation<typeof en.onboarding>;
      getStarted: Translation<typeof en.getStarted>;
      screens: Translation<typeof en.screens>;
      profile: Translation<typeof en.profile>;
      personalData: Translation<typeof en.personalData>;
      explore: Translation<typeof en.explore>;
      topic: Translation<typeof en.topic>;
      setupAccount: Translation<typeof en.setupAccount>;
      newsdetails: Translation<typeof en.newsdetails>;
      saved: Translation<typeof en.saved>;
      home: Translation<typeof en.home>;
      auth: Translation<typeof en.auth>;
    };
  }
}
