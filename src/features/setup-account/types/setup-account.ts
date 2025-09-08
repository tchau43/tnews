import type { setupAccount } from '../translations/setup-account.en';

export type Step = {
  key: string;
  title: string;
  subTitle: string;
  render: () => React.ReactNode;
  canContinue?: () => boolean;
};

export type TopicKey = keyof typeof setupAccount.topics.topicList;
