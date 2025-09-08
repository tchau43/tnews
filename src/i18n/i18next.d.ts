// import the original type declarations
import 'i18next';
// import all namespaces (for the default language, only)
import type { en as EN } from './en';
type Translation<Key> = Record<Key, string>;
declare module 'i18next' {
  export interface CustomTypeOptions {
    defaultNS: 'common';
    resources: {
      common: Translation<CommonKey>;
      screens: (typeof EN)['screens'];
      profile: (typeof EN)['profile'];
      personalData: (typeof EN)['personalData'];
      explore: (typeof EN)['explore'];
      home: Translation<HomeKey>;
    };
  }
}

type CommonKey = keyof typeof EN.common;
type HomeKey = keyof typeof EN.home;
