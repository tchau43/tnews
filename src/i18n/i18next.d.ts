// import the original type declarations
import 'i18next';
// import all namespaces (for the default language, only)
import type en from './en';
import type topic from '@/./features/topics/translation/topic.en';

type TopicKey = keyof typeof topic;
type Translation<Key> = Record<Key, string>;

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
