import { ReactNode } from 'react';
import type { setupAccount } from '../translations/setup-account.en';

export type Step = {
  key: string;
  title: string;
  subTitle: string;
  render: () => ReactNode;
  canContinue?: () => boolean;
};

export type TopicKey = keyof typeof setupAccount.topics.topicList;
