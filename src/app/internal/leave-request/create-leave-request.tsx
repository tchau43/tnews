import React from 'react';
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
import { ActivityIndicator, Modal, Pressable, StyleSheet } from 'react-native';
import WarningIcon from '@/assets/icons/svg/WarningIcon';
import CheckCircle from '@/assets/icons/svg/CheckCircle';
import { BorderRadius } from '@/theme/borderRadius';
import { BlurView } from 'expo-blur';

const CreateLeaveRequestScreen = () => {
  const router = useRouter();
  const { colors } = useTheme();
  const { t } = useTranslation('leaveRequest');
  const insets = useSafeAreaInsets();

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
    console.log('data: ', data);
    mutate(data, {
      onSuccess: result => {
        console.log('Request created:', result);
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

        <Modal transparent visible={true} animationType='fade'>
          <Pressable style={StyleSheet.absoluteFill}>
            <BlurView
              intensity={100}
              tint='dark'
              style={StyleSheet.absoluteFill}
            />
          </Pressable>

          <Box flex={1} alignItems='center' justifyContent='center'>
            <Box
              width={'84%'}
              alignItems='center'
              justifyContent='center'
              backgroundColor={colors.background}
              borderRadius={BorderRadius.LARGE}
              px={20}
              py={32}
            >
              <CheckCircle />

              <Text
                fontWeight='bold'
                fontSize={FontSize.EXTRA_LARGE}
                align='center'
                style={{ marginTop: 24, lineHeight: 24 }}
              >
                {t('createScreen.successSubmit')}
              </Text>

              <Text
                fontSize={FontSize.MEDIUM}
                style={{ marginTop: 12 }}
                color={colors.textSecondary}
                align='center'
              >
                {t('createScreen.successSubmitSubtitle')}
              </Text>

              <Box width={'100%'} mt={24}>
                <Button
                  text={t('createScreen.viewSubmissionHistory')}
                  variant={'primary'}
                  textStyle={{
                    fontWeight: 'semibold',
                    fontSize: FontSize.MEDIUM,
                    lineHeight: 22,
                  }}
                  // onPress={onCancel}
                />
              </Box>

              <Box width={'100%'} mt={8}>
                <Button
                  variant={'tertiary'}
                  contentStyle={{
                    paddingHorizontal: 11.5,
                    backgroundColor: colors.background,
                    // borderWidth: 1,
                    // borderColor: colors.error,
                  }}
                  textStyle={{
                    color: colors.textSecondary,
                    fontWeight: 'semibold',
                    fontSize: FontSize.MEDIUM,
                  }}
                  text={t('createScreen.cancelRequest')}
                  // onPress={onDelete}
                />
              </Box>
            </Box>
          </Box>
        </Modal>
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
