import React from 'react';
import type { Control } from 'react-hook-form';
import { Box } from '@/components/common/Layout/Box';
import Input from '@/components/common/TextField/Input';
import TextField from '@/components/common/TextField/TextField';
import type { EmploymentStatus } from '@/features/account/personal-data/types';
import { EmploymentStatusField } from './EmploymentStatusField';
import { useTranslation } from 'react-i18next';

interface EmployeeInfoProps {
  control: Control<any>;
  employmentStatuses: EmploymentStatus[];
}

export const EmployeeInfo: React.FC<EmployeeInfoProps> = ({
  control,
  employmentStatuses,
}) => {
  const { t } = useTranslation('personalData');
  return (
    <>
      <Input
        as={TextField}
        control={control}
        name='fullName'
        label={t('labels.fullName')}
        editable={false}
      />

      <Box flexDirection='row' gap={12}>
        <Box flex={1}>
          <Input
            as={TextField}
            control={control}
            name='dateOfBirth'
            label={t('labels.dateOfBirth')}
            editable={false}
          />
        </Box>
        <Box flex={1}>
          <Input
            as={TextField}
            control={control}
            name='gender'
            label={t('labels.gender')}
            editable={false}
          />
        </Box>
      </Box>

      <Input
        as={TextField}
        control={control}
        name='hometown'
        label={t('labels.hometown')}
        editable={false}
      />

      <Input
        as={TextField}
        control={control}
        name='nationalIdNumber'
        label={t('labels.nationalIDNumber')}
        editable={false}
      />

      <Input
        as={TextField}
        control={control}
        name='phoneNumber'
        label={t('labels.phoneNumber')}
        editable={false}
      />

      <Input
        as={TextField}
        control={control}
        name='jobTitle'
        label={t('labels.jobTitle')}
        editable={false}
      />

      <Input
        as={TextField}
        control={control}
        name='dateOfJoining'
        label={t('labels.dateOfJoining')}
        editable={false}
      />

      <EmploymentStatusField statuses={employmentStatuses} />
    </>
  );
};
