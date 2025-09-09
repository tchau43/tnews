import type { ReactNode } from 'react';
type SetupAccount =
  typeof import('../translations/setup-account.en').setupAccount;

export type Step = {
  key: string;
  title?: string;
  subTitle?: string;
  render: () => ReactNode;
  canContinue?: () => boolean;
};

export type TopicKey = keyof SetupAccount['topics']['topicList'];
