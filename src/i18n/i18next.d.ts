import { attendance } from './../features/attendance/translation/attendance.en';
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
      account: Translation<typeof en.account>;
      personalData: Translation<typeof en.personalData>;
      topic: Translation<typeof en.topic>;
      termAndConditions: Translation<typeof en.termAndConditions>;
      supportCenter: Translation<typeof en.supportCenter>;
      privacyPolicy: Translation<typeof en.privacyPolicy>;
      language: Translation<typeof en.language>;
      explore: Translation<typeof en.explore>;
      setupAccount: Translation<typeof en.setupAccount>;
      newsdetails: Translation<typeof en.newsdetails>;
      saved: Translation<typeof en.saved>;
      home: Translation<typeof en.home>;
      auth: Translation<typeof en.auth>;
      publishers: Translation<typeof en.publishers>;
      attendance: Translation<typeof en.attendance>;
      timeSince: Translation<typeof en.timeSince>;
      publisherDetail: Translation<typeof en.publisherDetail>;
      post: Translation<typeof en.post>;
      leaveRequest: Translation<typeof en.leaveRequest>;
      homeinternal: Translation<typeof en.homeinternal>;
    };
  }
}
