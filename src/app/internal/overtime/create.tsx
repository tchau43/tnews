import React, { useState } from 'react';
import { useRouter } from 'expo-router';
import { useTheme } from '@react-navigation/native';
import { Box } from '@/components/common/Layout/Box';
import { Header } from '@/components/common/Header/Header';
import { useTranslation } from 'react-i18next';
import { useCreateOvertimeRequest } from '@/features/overtime/hooks/useCreateOvertimeRequest';
import dayjs from '@/lib/dayjs';
import GreenSuccess from '@/assets/icons/svg/GreenSuccess';
import SimpleModal from '@/components/modal/SimpleModal';
import OTRequestForm, { type OTFormValues } from '@/features/overtime/components/OTRequestForm';

export default function CreateOTRequestScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const { t } = useTranslation('overtime');

  const [backendError, setBackendError] = useState<string | null>(null);
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const {
    mutateAsync: createOvertimeRequest,
    isPending: isCreatingOvertimeRequest,
  } = useCreateOvertimeRequest();

  const handleSubmit = async (values: OTFormValues) => {
    if (!values.fromDateTime || !values.toDateTime) return;
    setBackendError(null);

    try {
      const formattedStart = dayjs(values.fromDateTime).format(
        'YYYY-MM-DD HH:mm',
      );
      const formattedEnd = dayjs(values.toDateTime).format('YYYY-MM-DD HH:mm');

      const payload = {
        startDateTime: formattedStart,
        endDateTime: formattedEnd,
        reason: values.reason,
      };

      await createOvertimeRequest(payload);
      setShowSuccessModal(true);
    } catch (error: any) {
      const errorMessage = error?.message || t('submitError');
      setBackendError(errorMessage);
    }
  };

  return (
    <Box style={[{ flex: 1 }, { backgroundColor: colors.background }]}>
      {/* header */}
      <Header
        title={t('title.createOTRequest', {
          defaultValue: 'Create OT Request',
        })}
        backgroundColor={colors.background}
      />

      {/* form */}
      <OTRequestForm
        isEditMode={false}
        onSubmit={handleSubmit}
        isLoading={isCreatingOvertimeRequest}
        backendError={backendError}
        onErrorChange={setBackendError}
      />

      {/* success modal */}
      <SimpleModal
        header={t('submitSuccessHeader', {
          defaultValue: 'Form Submitted Successfully',
        })}
        visible={showSuccessModal}
        handleClose={() => setShowSuccessModal(false)}
        handlePressButton={() => {
          setShowSuccessModal(false);
          // router.replace('/internal/overtime/otRequestHistory');
        }}
        buttonText={t('viewSubmissionHistory', {
          defaultValue: 'View Submission History',
        })}
        secondaryButtonText={t('backToHome', {
          defaultValue: 'Back to Home',
        })}
        onPressSecondaryButton={() => {
          setShowSuccessModal(false);
          router.replace('/internal/(tabs)/home');
        }}
        contentText={t('submitSuccessContent', {
          defaultValue: 'Your information has been received.',
        })}
        primaryButtonProps={{}}
        headerIcon={
          <Box
            width={80}
            height={80}
            borderRadius={80}
            alignItems='center'
            justifyContent='center'
            borderColor={colors.palette.success[100]}
            bgColor={colors.palette.success[0]}
            borderWidth={2}
          >
            <GreenSuccess size={33.33} color={colors.palette.success[100]} />
          </Box>
        }
      />
    </Box>
  );
}
