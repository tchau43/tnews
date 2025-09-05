// import the original type declarations
import 'i18next';
// import all namespaces (for the default language, only)
import type { en as EN } from './en';

declare module 'i18next' {
  export interface CustomTypeOptions {
    defaultNS: 'common';
    resources: {
      common: (typeof EN['common']);
      screens: (typeof EN['screens']);
      profile: (typeof EN['profile']);
      personalData: (typeof EN['personalData']);
      explore: (typeof EN['explore']);
      privacyPolicy: (typeof EN['privacyPolicy']);
      supportCenter: (typeof EN['supportCenter']);
    };
  }
}