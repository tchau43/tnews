import React, { useCallback, useRef, useState } from 'react';
import { StyleSheet, Modal, TouchableOpacity } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useTheme } from '@react-navigation/native';
import { Text } from '@/components/common/Text/Text';
import { Box } from '@/components/common/Layout/Box';
import Button from '@/components/common/Button/Button';
import { GoBackButton } from '@/components/common/Header/HeaderGoBack';
import { useTranslation } from 'react-i18next';
import ChevronDown from '@/components/common/Icons/ChevronDown';
import TextAreaWithCounter from '@/components/common/TextField/TextAreaWithCounter';
import { Ionicons } from '@expo/vector-icons';
import ChevronDown from '@/assets/icons/svg/ChevronDown';
import KeyboardView from '@/components/common/KeyboardView/KeyboardView';
import z from 'zod';
import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import BottomSheet, { BottomSheetModal } from '@gorhom/bottom-sheet';
import LeaveRequestLayout from './_layout';
import LeaveTypeSelector from '@/features/leave-request/components/LeaveTypeSelector';

const createLeaveRequestSchema = z.object({
  fromDate: z.date({ error: 'Vui lòng chọn ngày bắt đầu' }),
  toDate: z.date({ error: 'Vui lòng chọn ngày kết thúc' }),
  leaveType: z.string().min(1, 'Vui lòng chọn loại nghỉ phép'),
  reason: z.string().min(1, 'Vui lòng nhập lý do'),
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
    formState: { isValid },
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

  const [showFromDatePicker, setShowFromDatePicker] = useState(false);
  const [showToDatePicker, setShowToDatePicker] = useState(false);
  const [showLeaveTypeDropdown, setShowLeaveTypeDropdown] = useState(false);

  const formatDate = (date?: Date) => {
    if (!date) return '';
    const day = date.getDate().toString().padStart(2, '0');
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const year = date.getFullYear();
    return `${day}/${month}/${year}`;
  };

  const renderInputDate = (
    label: string,
    name: 'fromDate' | 'toDate',
    onPress: () => void,
  ) => (
    <Box>
      <Text
        fontSize={14}
        fontWeight='medium'
        color={colors.text}
        style={{ marginBottom: 6 }}
      >
        {label} <Text color='#DF1C41'>*</Text>
      </Text>

      <Controller
        control={control}
        name={name}
        render={({ field: { value } }) => (
          <TouchableOpacity
            style={[styles.inputContainer, { borderColor: colors.border }]}
            onPress={onPress}
            activeOpacity={0.7}
          >
            <Text
              fontSize={16}
              color={value ? colors.text : colors.placeholder}
              style={styles.inputText}
            >
              {value ? formatDate(value) : 'DD/MM/YYYY'}
            </Text>
            <ChevronDown size={20} color={colors.text} />
          </TouchableOpacity>
        )}
      />
    </Box>
  );

  const onSubmit = (data: CreateLeaveRequestForm) => {
    console.log('Submit:', data);
  };

  return (
    <KeyboardView style={{ flex: 1 }} contentContainerStyle={{ flexGrow: 1 }}>
      <Box flex={1} px={24} pt={insets.top} pb={insets.bottom + 6}>
        {/* Header */}
        <Box flexDirection='row' alignItems='center' mt={8}>
          <GoBackButton onBack={() => router.back()} />
          <Box flex={1} alignItems='center' mr={40}>
            <Text fontSize={18} fontWeight='semibold' color={colors.text}>
              {t('createLeaveRequestScreen.title')}
            </Text>
          </Box>
        </Box>

        {/* Body */}
        <Box flex={1}>
          <Box flex={1}>
            {/* Warning Box */}
            <Box bgColor='#FFF6E0' mt={24} mb={12} p={12} borderRadius={12}>
              <Box flexDirection='row' alignItems='center' gap={8}>
                <Ionicons name='alert-circle-outline' size={20} color='#966422' />
                <Box flex={1}>
                  <Text fontSize={12} color='#966422' fontWeight='light'>
                    {t('createLeaveRequestScreen.warning')}
                  </Text>
                </Box>
              </Box>
            </Box>

            {/* Form */}
            <Box
              bgColor={colors.surface}
              gap={16}
              pt={12}
              px={16}
              borderRadius={12}
            >
              {renderInputDate(
                t('createLeaveRequestScreen.fromDate'),
                'fromDate',
                () => setShowFromDatePicker(true),
              )}
              {renderInputDate(
                t('createLeaveRequestScreen.toDate'),
                'toDate',
                () => setShowToDatePicker(true),
              )}

              <LeaveTypeSelector control={control} />

              <Controller
                control={control}
                name='reason'
                render={({ field: { value, onChange } }) => (
                  <TextAreaWithCounter
                    backgroundColor={colors.card}
                    label={t('createLeaveRequestScreen.reason')}
                    placeholder={t(
                      'createLeaveRequestScreen.placeholderReason',
                    )}
                    value={value}
                    onChangeText={onChange}
                  />
                )}
              />
            </Box>
          </Box>

          {/* Submit */}
          <Button
            text={t('createLeaveRequestScreen.submit')}
            variant='primary'
            rounded
            disabled={!isValid}
            contentStyle={{
              backgroundColor: !isValid ? '#FBD9C2' : colors.primary,
            }}
            textStyle={{ fontSize: 16, fontWeight: '600', paddingVertical: 4 }}
            onPress={handleSubmit(onSubmit)}
          />
        </Box>
      </Box>
    </KeyboardView>
  );
};

const styles = StyleSheet.create({
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: 48,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderRadius: 6,
    backgroundColor: '#FFFFFF',
  },
  inputText: { flex: 1 },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.18)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  dropdownBox: {
    backgroundColor: '#fff',
    borderRadius: 16,
    paddingVertical: 12,
    paddingHorizontal: 18,
    minWidth: 220,
    elevation: 8,
    shadowColor: '#000',
    shadowOpacity: 0.18,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 4 },
  },
  dropdownItem: {
    paddingVertical: 14,
    paddingHorizontal: 8,
    borderRadius: 8,
    marginBottom: 4,
    backgroundColor: '#F7F7F7',
  },
  dropdownItemText: { fontWeight: '500', color: '#333' },
});

export default CreateLeaveRequestScreen;
