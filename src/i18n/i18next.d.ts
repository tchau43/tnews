// import the original type declarations
import 'i18next';
// import all namespaces (for the default language, only)
import type en from './en';

type Translation<Key> = Record<Key, string>;
type TopicKey =
  keyof typeof import('@/features/topics/translation/topic.en').topic;

declare module 'i18next' {
  export interface CustomTypeOptions {
    defaultNS: 'common';
    // custom resources type
    resources: {
      common: Translation<CommonKey>;
      topic: Translation<TopicKey>;
    };
  }
}
