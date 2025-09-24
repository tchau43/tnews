import React, { useCallback, useRef, useState } from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useTheme } from '@react-navigation/native';
import { Text } from '@/components/common/Text/Text';
import { Box } from '@/components/common/Layout/Box';
import Button from '@/components/common/Button/Button';
import { GoBackButton } from '@/components/common/Header/HeaderGoBack';
import { useTranslation } from 'react-i18next';
import TextAreaWithCounter from '@/components/common/TextField/TextAreaWithCounter';
import { Ionicons } from '@expo/vector-icons';
import { Controller, useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import LeaveTypeSelector from '@/features/leave-request/components/LeaveTypeSelector';
import { DatePicker } from '@/features/leave-request/components/DatePicker';
import { FontSize } from '@/theme/fonts';
import { useCreateLeaveRequestMutation } from '@/features/leave-request/hooks/useCreateLeaveRequest';
import { createLeaveRequestSchema } from '@/features/leave-request/types/schema';
import type { CreateLeaveRequestForm } from '@/features/leave-request/types/schema';
import { ActivityIndicator } from 'react-native';
import type { ScrollView } from 'react-native';
import SimpleModal from '@/components/modal/SimpleModal';
import CheckCircle from '@/assets/icons/svg/CheckCircle';
import dayjs from 'dayjs';
import PaidLeaveToggle from '@/features/leave-request/components/PaidLeaveToggle';
import { BorderRadius } from '@/theme/borderRadius';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';
import { useKeyboardAwareScroll } from '@/hooks/useKeyboardAwareScroll';
import ErrorMessage from '@/features/account/account/components/ErrorMessage';

const CreateLeaveRequestScreen = () => {
  const router = useRouter();
  const { colors } = useTheme();
  const { t } = useTranslation('leaveRequest');
  const insets = useSafeAreaInsets();
  const [showSuccessModal, setShowSuccessModal] = useState<boolean>(false);

  const {
    control,
    handleSubmit,
    formState: { isValid },
  } = useForm<CreateLeaveRequestForm>({
    resolver: zodResolver(createLeaveRequestSchema),
    defaultValues: {
      validFrom: undefined,
      validTo: undefined,
      type: '',
      reason: '',
    },
    mode: 'onChange',
  });

  const validFrom = useWatch({ control, name: 'validFrom' });
  const validTo = useWatch({ control, name: 'validTo' });

  const { mutate, isPending, isError, error } = useCreateLeaveRequestMutation();

  const scrollRef = useRef<ScrollView | null>(null);
  const { scrollProps } = useKeyboardAwareScroll({
    bottomOffset: 100,
  });

  const onSubmit = (data: CreateLeaveRequestForm) => {
    mutate(data, {
      onSuccess: () => {
        setShowSuccessModal(true);
      },
      onError: err => {
        console.error('Error creating leave request:', err.message);
      },
    });
  };

  const handleViewSubmissionHistory = useCallback(() => {
    setShowSuccessModal(false);
    router.replace('/internal/leave-request/leave-request-history');
  }, [router]);

  const handleGoBackHome = useCallback(() => {
    setShowSuccessModal(false);
    router.replace('/internal/(tabs)');
  }, [router]);

  return (
    <>
      <KeyboardAwareScrollView
        ref={scrollRef}
        {...scrollProps}
        keyboardShouldPersistTaps='handled'
        keyboardDismissMode='on-drag'
        style={{ flex: 1, paddingTop: insets.top }}
        contentContainerStyle={{ flexGrow: 1 }}
      >
        <Box flex={1} px={24} pb={insets.bottom + 6}>
          <Box flexDirection='row' alignItems='center' mt={8}>
            <GoBackButton onBack={() => router.back()} />
            <Box flex={1} alignItems='center' mr={40}>
              <Text
                fontSize={FontSize.EXTRA_LARGE}
                fontWeight='semibold'
                color={colors.text}
              >
                {t('createScreen.title')}
              </Text>
            </Box>
          </Box>

          <Box flex={1}>
            <Box flex={1}>
              <Box
                bgColor={colors.bgWarning}
                mt={24}
                mb={12}
                p={12}
                borderRadius={BorderRadius.SEMI_LARGE}
              >
                <Box flexDirection='row' alignItems='center' gap={8}>
                  <Ionicons
                    name='alert-circle-outline'
                    size={FontSize.EXTRA_EXTRA_LARGE}
                    color={colors.iconWarning}
                  />
                  <Box flex={1}>
                    <Text
                      fontSize={FontSize.SMALL}
                      color={colors.iconWarning}
                      fontWeight='light'
                    >
                      {t('createScreen.warning')}
                    </Text>
                  </Box>
                </Box>
              </Box>

              <Box
                bgColor={colors.surface}
                gap={16}
                pt={12}
                px={16}
                borderRadius={BorderRadius.SEMI_LARGE}
              >
                <DatePicker
                  control={control}
                  label={t('createScreen.fromDate')}
                  name='validFrom'
                  minDate={dayjs().format('YYYY-MM-DD')}
                  maxDate={
                    validTo ? dayjs(validTo).format('YYYY-MM-DD') : undefined
                  }
                />

                <DatePicker
                  control={control}
                  label={t('createScreen.toDate')}
                  name='validTo'
                  minDate={dayjs(validFrom).format('YYYY-MM-DD')}
                />

                <LeaveTypeSelector control={control} />

                <Box pb={16}>
                  <Text
                    fontSize={FontSize.MEDIUM}
                    fontWeight='medium'
                    color={colors.text}
                    // style={{ marginBottom: 6 }}
                  >
                    {t('createScreen.reasonLabel')}
                    <Text color={colors.primary}> *</Text>
                  </Text>

                  <Box mt={-14}>
                    <Controller
                      control={control}
                      name='reason'
                      render={({ field: { value, onChange } }) => (
                        <TextAreaWithCounter
                          backgroundColor={colors.card}
                          placeholder={t('createScreen.placeholderReason')}
                          value={value}
                          onChangeText={onChange}
                        />
                      )}
                    />
                  </Box>
                </Box>

                <PaidLeaveToggle />
              </Box>

              <ErrorMessage visible={isError} message={error?.message || ''} />
            </Box>

            <Button
              text={isPending ? t('loading') : t('submit')}
              icon={
                isPending ? (
                  <ActivityIndicator
                    size='small'
                    color={colors.text}
                    style={{ marginRight: 8 }}
                  />
                ) : undefined
              }
              variant='primary'
              loading={isPending}
              rounded
              disabled={!isValid || isPending}
              contentStyle={{
                backgroundColor:
                  !isValid || isPending
                    ? colors.primaryVariant
                    : colors.primary,
              }}
              textStyle={{
                fontSize: FontSize.LARGE,
                fontWeight: 'semibold',
                paddingVertical: 4,
              }}
              onPress={handleSubmit(onSubmit)}
            />
          </Box>
        </Box>
      </KeyboardAwareScrollView>

      <SimpleModal
        header={t('createScreen.title')}
        visible={showSuccessModal}
        handleClose={() => setShowSuccessModal(false)}
        handlePressButton={handleViewSubmissionHistory}
        buttonText={t('createScreen.viewSubmissionHistory')}
        secondaryButtonText={t('createScreen.backtoHome')}
        onPressSecondaryButton={handleGoBackHome}
        contentText={t('createScreen.successSubmitSubtitle')}
        primaryButtonProps={{}}
        headerIcon={<CheckCircle />}
      />
    </>
  );
};

export default CreateLeaveRequestScreen;
