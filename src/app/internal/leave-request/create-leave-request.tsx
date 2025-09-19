import React, { useState } from 'react';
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
import KeyboardView from '@/components/common/KeyboardView';
import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import LeaveTypeSelector from '@/features/leave-request/components/LeaveTypeSelector';
import { DatePicker } from '@/features/leave-request/components/DatePicker';
import { FontSize } from '@/theme/fonts';
import { useCreateLeaveRequestMutation } from '@/features/leave-request/hooks/useCreateLeaveRequest';
import {
  CreateLeaveRequestForm,
  createLeaveRequestSchema,
} from '@/features/leave-request/types/schema';
import { ActivityIndicator, StyleSheet } from 'react-native';
import SimpleModal from '@/components/modal/SimpleModal';
import CheckCircle from '@/assets/icons/svg/CheckCircle';

const CreateLeaveRequestScreen = () => {
  const router = useRouter();
  const { colors } = useTheme();
  const { t } = useTranslation('leaveRequest');
  const insets = useSafeAreaInsets();
  const [showSuccessModal, setShowSuccessModal] = useState<boolean>(false);

  const {
    control,
    handleSubmit,
    formState: { isValid, errors },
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

  const { mutate, isPending, isError, error, isSuccess } =
    useCreateLeaveRequestMutation();

  const onSubmit = (data: CreateLeaveRequestForm) => {
    mutate(data, {
      onSuccess: result => {
        console.log('Request created:', result);
        setShowSuccessModal(true);
      },
      onError: err => {
        console.error('Error creating leave request:', err.message);
      },
    });
  };

  return (
    <KeyboardView style={{ flex: 1 }} contentContainerStyle={{ flexGrow: 1 }}>
      <Box flex={1} px={24} pt={insets.top} pb={insets.bottom + 6}>
        <Box flexDirection='row' alignItems='center' mt={8}>
          <GoBackButton onBack={() => router.back()} />
          <Box flex={1} alignItems='center' mr={40}>
            <Text fontSize={18} fontWeight='semibold' color={colors.text}>
              {t('createScreen.title')}
            </Text>
          </Box>
        </Box>

        <Box flex={1}>
          <Box flex={1}>
            <Box bgColor='#FFF6E0' mt={24} mb={12} p={12} borderRadius={12}>
              <Box flexDirection='row' alignItems='center' gap={8}>
                <Ionicons
                  name='alert-circle-outline'
                  size={20}
                  color='#966422'
                />
                <Box flex={1}>
                  <Text fontSize={12} color='#966422' fontWeight='light'>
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
              borderRadius={12}
            >
              <DatePicker
                control={control}
                label={t('fromDate')}
                name='validFrom'
              />

              <DatePicker
                control={control}
                label={t('toDate')}
                name='validTo'
              />

              <LeaveTypeSelector control={control} />

              <Box>
                <Text
                  fontSize={FontSize.MEDIUM}
                  fontWeight='medium'
                  color={colors.text}
                  style={{ marginBottom: 6 }}
                >
                  {t('createScreen.placeholderReason')}
                  <Text color='#DF1C41'> *</Text>
                </Text>

                <Box mt={-16}>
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
            </Box>
          </Box>

          <Button
            text={isPending ? t('loading') : t('submit')}
            icon={
              isPending ? (
                <ActivityIndicator
                  size='small'
                  color={colors.palette.white}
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
                !isValid || isPending ? colors.primaryVariant : colors.primary,
            }}
            textStyle={{
              fontSize: FontSize.LARGE,
              fontWeight: 'semibold',
              paddingVertical: 4,
            }}
            onPress={handleSubmit(onSubmit)}
          />
        </Box>

        <SimpleModal
          header={t('submitSuccessHeader', {
            defaultValue: 'Form Submitted Successfully',
          })}
          visible={showSuccessModal}
          handleClose={() => setShowSuccessModal(false)}
          handlePressButton={() => {
            setShowSuccessModal(false);
            router.replace('/internal/(tabs)/requests');
          }}
          buttonText={t('createScreen.viewSubmissionHistory')}
          secondaryButtonText={t('createScreen.backtoHome')}
          onPressSecondaryButton={() => setShowSuccessModal(false)}
          contentText={t('createScreen.successSubmitSubtitle')}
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
              {/* <GreenSuccess size={33.33} color={colors.palette.success[100]} /> */}
              <CheckCircle />
            </Box>
          }
        />
      </Box>
    </KeyboardView>
  );
};

const styles = StyleSheet.create({
  overlay: {
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
});

export default CreateLeaveRequestScreen;
