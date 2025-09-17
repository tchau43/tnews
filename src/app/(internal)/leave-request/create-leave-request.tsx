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
import KeyboardView from '@/components/common/KeyboardView/KeyboardView';
import z from 'zod';
import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import LeaveTypeSelector from '@/features/leave-request/components/LeaveTypeSelector';
import { DatePicker } from '@/features/leave-request/components/DatePicker';
import { FontSize } from '@/theme/fonts';

const createLeaveRequestSchema = z
  .object({
    fromDate: z.coerce.date({
      error: () => ({ message: 'Vui lòng chọn ngày bắt đầu' }),
    }),
    toDate: z.coerce.date({
      error: () => ({ message: 'Vui lòng chọn ngày kết thúc' }),
    }),
    leaveType: z.string().min(1, 'Vui lòng chọn loại nghỉ phép'),
    reason: z.string().min(1, 'Vui lòng nhập lý do'),
  })
  .refine(data => data.fromDate <= data.toDate, {
    message: 'Ngày bắt đầu phải nhỏ hơn hoặc bằng ngày kết thúc',
    path: ['toDate'],
  });

type CreateLeaveRequestForm = z.infer<typeof createLeaveRequestSchema>;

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
      fromDate: undefined,
      toDate: undefined,
      leaveType: '',
      reason: '',
    },
    mode: 'onChange',
  });

  const onSubmit = (data: CreateLeaveRequestForm) => {
    console.log('Submit:', data);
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
                label={t('createScreen.fromDate')}
                name='fromDate'
              />

              <DatePicker
                control={control}
                label={t('createScreen.toDate')}
                name='toDate'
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
            text={t('createScreen.submit')}
            variant='primary'
            rounded
            disabled={!isValid}
            contentStyle={{
              backgroundColor: !isValid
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
    </KeyboardView>
  );
};

export default CreateLeaveRequestScreen;
