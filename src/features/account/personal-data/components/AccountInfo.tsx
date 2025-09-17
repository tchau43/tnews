import React from 'react';
import type { Control } from 'react-hook-form';
import Input from '@/components/common/TextField/Input';
import TextField from '@/components/common/TextField/TextField';
import { useTranslation } from 'react-i18next';

interface AccountInfoProps {
  control: Control<any>;
}

export const AccountInfo: React.FC<AccountInfoProps> = ({ control }) => {
  const { t } = useTranslation('personalData');
  return (
    <>
      <Input
        as={TextField}
        control={control}
        name='displayName'
        label={t('labels.displayName')}
        editable={false}
      />

      <Input
        as={TextField}
        control={control}
        name='userName'
        label={t('labels.userName')}
        editable={false}
      />

      <Input
        as={TextField}
        control={control}
        name='discordId'
        label={t('labels.discordId')}
        editable={false}
      />
    </>
  );
};
