import React from 'react';
import { AccountScreen } from '@/features/account/account/components/AccountScreen';

export default function InternalProfileScreen() {
  return <AccountScreen isInternal={true} />;
}
