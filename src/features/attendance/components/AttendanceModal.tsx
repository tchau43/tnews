import React from 'react';
import { useTheme } from '@react-navigation/native';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import { Alert } from '@/assets/svg/attendance/Alert';
import CustomModal from '@/components/modal/CustomModal';

interface AttendanceModalProps {
  visible: boolean;
  onClose: () => void;
  onContinue: () => void;
  onForceCheckout: () => void;
  workedTime: string;
  title: string;
  continueText: string;
  checkoutText: string;
  subTitle1: string;
  subTitle2: string;
}

const AttendanceModal: React.FC<AttendanceModalProps> = ({
  visible,
  onClose,
  onContinue,
  onForceCheckout,
  workedTime,
  title,
  continueText,
  checkoutText,
  subTitle1,
  subTitle2,
}) => {
  const { colors } = useTheme();

  return (
    <CustomModal
      visible={visible}
      showCloseButton={false}
      handleClose={onClose}
      buttonText={continueText}
      buttonVariant='primary'
      handlePressButton={onContinue}
      secondaryButtonText={checkoutText}
      onPressSecondaryButton={onForceCheckout}
      bodyStyle={{ alignItems: 'center' }}
      footerStyle={{ gap: 12 }}
      secondaryButtonProps={{ textStyle: { color: colors.text } }}
      contentComponent={
        <Box alignItems='center'>
          <Box
            width={80}
            height={80}
            alignItems='center'
            justifyContent='center'
            marginBottom={16}
          >
            <Alert />
          </Box>
          <Box mt={15} mb={10} justifyContent='center'>
            <Text fontSize={16} fontWeight='bold' color={colors.text}>
              {title}
              <Text fontSize={17} fontWeight='bold' color={colors.primary}>
                {workedTime}
              </Text>
            </Text>
          </Box>
          <Box mb={20}>
            <Text fontSize={12} align='center' color={colors.textSecondary}>
              {subTitle1}
              {'\n'}
              {subTitle2}
            </Text>
          </Box>
        </Box>
      }
    />
  );
};

export default AttendanceModal;