import React from 'react';
import { useTheme } from '@react-navigation/native';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import { EmploymentStatus } from '@/features/account/personal-data/types';
import { useTranslation } from 'react-i18next';

interface EmploymentStatusFieldProps {
  statuses: EmploymentStatus[];
}

export const EmploymentStatusField: React.FC<EmploymentStatusFieldProps> = ({
  statuses,
}) => {
  const { colors } = useTheme();
  const { t } = useTranslation('personalData');
  return (
    <Box mb={16}>
      <Text fontSize={14} fontWeight='medium' color={colors.text}>
        {t('labels.employmentStatus')}
      </Text>
      <Box flexDirection='row' gap={8} pt={12}>
        {statuses.map((status, index) => (
          <Box
            key={index}
            paddingX={12}
            paddingY={6}
            borderRadius={16}
            backgroundColor={
              status === EmploymentStatus.FULL_TIME
                ? colors.primaryVariant2
                : colors.employStatusBg
            }
          >
            <Text
              fontSize={12}
              fontWeight='medium'
              color={
                status === EmploymentStatus.FULL_TIME
                  ? colors.primary
                  : colors.employStatusText
              }
            >
              {status}
            </Text>
          </Box>
        ))}
      </Box>
    </Box>
  );
};
