// import the original type declarations
import 'i18next';
// import all namespaces (for the default language, only)
import type en from './en';

type Translation<Key> = Record<Key, string>;
type CommonKey = keyof typeof en.common;
type TopicKey = keyof typeof en.topic;
type SetupTranslation = keyof typeof en.setupAccount;

declare module 'i18next' {
  export interface CustomTypeOptions {
    defaultNS: 'common';
    // custom resources type
    resources: {
      common: Translation<CommonKey>;
      topic: Translation<TopicKey>;
      setupAccount: Translation<>;
    };
  }
}
