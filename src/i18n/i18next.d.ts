// import the original type declarations
import 'i18next';
// import all namespaces (for the default language, only)
import type en from './en';

declare module 'i18next' {
  export interface CustomTypeOptions {
    defaultNS: 'common';
    // custom resources type
    resources: typeof en;
  }
}
