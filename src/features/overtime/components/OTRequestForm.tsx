import React, { useState } from 'react';
import { TouchableOpacity } from 'react-native';
import { useTheme } from '@react-navigation/native';
import { Text } from '@/components/common/Text/Text';
import { Box } from '@/components/common/Layout/Box';
import Button from '@/components/common/Button/Button';
import ChevronDown from '@/assets/icons/svg/ChevronDown';
import InformationCircle from '@/assets/icons/svg/InformationCircle';
import TextAreaWithCounter from '@/components/common/TextField/TextAreaWithCounter';
import { useTranslation } from 'react-i18next';
import { FontSize } from '@/theme/fonts';
import { DateTimePickerModal } from '@/components/common/DateTimePickerModal/DateTimePickerModal';
import dayjs from '@/lib/dayjs';
import BlockSquare from '@/assets/icons/svg/BlockSquare';
import { Controller, useForm } from 'react-hook-form';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';
import { useKeyboardAwareScroll } from '@/hooks/useKeyboardAwareScroll';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export type OTFormValues = {
  fromDateTime?: Date;
  toDateTime?: Date;
  reason: string;
};

interface OTRequestFormProps {
  isEditMode?: boolean;
  initialValues?: Partial<OTFormValues>;
  onSubmit: (values: OTFormValues) => Promise<void>;
  isLoading?: boolean;
  backendError?: string | null;
  onErrorChange?: (error: string | null) => void;
}

export default function OTRequestForm({
  isEditMode = false,
  initialValues,
  onSubmit,
  isLoading = false,
  backendError,
  onErrorChange,
}: OTRequestFormProps) {
  const { colors } = useTheme();
  const { t } = useTranslation('overtime');
  const { bottom } = useSafeAreaInsets();

  const { scrollProps } = useKeyboardAwareScroll({
    bottomOffset: 120,
  });

  const {
    control,
    handleSubmit,
    setValue,
    watch,
    formState: { isValid, isSubmitting },
  } = useForm<OTFormValues>({
    mode: 'onChange',
    defaultValues: {
      fromDateTime: initialValues?.fromDateTime,
      toDateTime: initialValues?.toDateTime,
      reason: initialValues?.reason || '',
    },
  });

  const fromDateTime = watch('fromDateTime');
  const toDateTime = watch('toDateTime');

  const [showFromPicker, setShowFromPicker] = useState(false);
  const [showToPicker, setShowToPicker] = useState(false);

  const formatDateTime = (dt?: Date) =>
    dt ? dayjs(dt).format('DD/MM/YYYY hh:mm A') : '';

  const handleFromDateTimeConfirm = (date: Date) => {
    setValue('fromDateTime', date, { shouldValidate: true });
    setShowFromPicker(false);
    onErrorChange?.(null);
  };

  const handleToDateTimeConfirm = (date: Date) => {
    setValue('toDateTime', date, { shouldValidate: true });
    setShowToPicker(false);
    onErrorChange?.(null);
  };

  const openFromPicker = () => {
    setShowFromPicker(true);
  };

  const openToPicker = () => {
    setShowToPicker(true);
  };

  const isFormValid =
    !!fromDateTime &&
    !!toDateTime &&
    fromDateTime < toDateTime &&
    !!(watch('reason') || '').trim() &&
    isValid;

  const handleFormSubmit = async (values: OTFormValues) => {
    if (!values.fromDateTime || !values.toDateTime) return;
    onErrorChange?.(null);
    await onSubmit(values);
  };

  return (
    <KeyboardAwareScrollView
      {...scrollProps}
      contentContainerStyle={{ flexGrow: 1 }}
    >
      <Box style={[{ flex: 1 }, { backgroundColor: colors.background }]}>
        {/* content */}
        <Box flex={1} justifyContent='space-between'>
          <Box marginX={24}>
            {/* warning */}
            <Box
              bgColor={colors.warningBg}
              padding={16}
              borderRadius={12}
              mb={12}
            >
              <Box flexDirection='row' alignItems='center'>
                <Box mr={8}>
                  <InformationCircle size={24} color={colors.warningText} />
                </Box>
                <Box flex={1}>
                  <Text
                    fontSize={FontSize.SMALL}
                    color={colors.warningText}
                    fontWeight='light'
                  >
                    {t('warning')}
                  </Text>
                </Box>
              </Box>
            </Box>

            {/* form */}
            <Box
              bgColor={colors.surface}
              gap={16}
              paddingTop={16}
              paddingX={16}
              borderRadius={12}
              pb={4}
            >
              <Box>
                <Text
                  fontSize={14}
                  fontWeight='medium'
                  color={colors.text}
                  style={{ marginBottom: 6 }}
                >
                  {t('from', { defaultValue: 'From' })}{' '}
                  <Text color={colors.error}>*</Text>
                </Text>
                <TouchableOpacity onPress={openFromPicker} activeOpacity={0.7}>
                  <Box
                    flexDirection='row'
                    alignItems='center'
                    justifyContent='space-between'
                    height={48}
                    paddingX={12}
                    borderRadius={6}
                    bgColor={colors.card}
                    borderColor={colors.border}
                  >
                    <Text
                      fontSize={16}
                      color={fromDateTime ? colors.text : colors.placeholder}
                    >
                      {fromDateTime
                        ? formatDateTime(fromDateTime)
                        : `${t('datePlaceholder')}  ${t('timePlaceholder')}`}
                    </Text>
                    <ChevronDown size={20} color={colors.text} />
                  </Box>
                </TouchableOpacity>
              </Box>

              <Box>
                <Text
                  fontSize={14}
                  fontWeight='medium'
                  color={colors.text}
                  style={{ marginBottom: 6 }}
                >
                  {t('to', { defaultValue: 'To' })}{' '}
                  <Text color={colors.error}>*</Text>
                </Text>
                <TouchableOpacity onPress={openToPicker} activeOpacity={0.7}>
                  <Box
                    flexDirection='row'
                    alignItems='center'
                    justifyContent='space-between'
                    height={48}
                    paddingX={12}
                    borderRadius={6}
                    bgColor={colors.card}
                    borderColor={colors.border}
                  >
                    <Text
                      fontSize={16}
                      color={toDateTime ? colors.text : colors.placeholder}
                    >
                      {toDateTime
                        ? formatDateTime(toDateTime)
                        : `${t('datePlaceholder')}  ${t('timePlaceholder')}`}
                    </Text>
                    <ChevronDown size={20} color={colors.text} />
                  </Box>
                </TouchableOpacity>
              </Box>

              <Controller
                control={control}
                name='reason'
                rules={{
                  required: true,
                  validate: v => !!v?.trim() || t('submitError'),
                }}
                render={({ field: { value, onChange } }) => (
                  <TextAreaWithCounter
                    backgroundColor={colors.card}
                    label={t('reasonForOT', { defaultValue: 'Reason for OT' })}
                    placeholder={t('reasonPlaceholder')}
                    value={value}
                    onChangeText={(text: string) => {
                      onChange(text);
                      onErrorChange?.(null);
                    }}
                    isRequired={true}
                    textAreaStyle={{
                      borderWidth: 0,
                      borderColor: 'transparent',
                    }}
                  />
                )}
              />
            </Box>
            {backendError && (
              <Box
                bgColor={colors.palette.error[0]}
                padding={12}
                borderRadius={12}
                mt={8}
              >
                <Box flexDirection='row' alignItems='center'>
                  <Box mr={8}>
                    <BlockSquare size={24} color={colors.palette.error[100]} />
                  </Box>
                  <Text
                    fontSize={FontSize.SMALL}
                    color={colors.palette.error[100]}
                    fontWeight='light'
                  >
                    {backendError}
                  </Text>
                </Box>
              </Box>
            )}
          </Box>

          {/* button */}
          <Button
            style={{ marginHorizontal: 24, marginBottom: Math.max(bottom, 16) }}
            text={t('submit', { defaultValue: 'Submit' })}
            variant='primary'
            onPress={handleSubmit(handleFormSubmit)}
            loading={isSubmitting || isLoading}
            disabled={isSubmitting || isLoading || !isFormValid}
            contentStyle={{
              height: 52,
              backgroundColor: isFormValid
                ? colors.primary
                : colors.primaryVariant2,
            }}
            textStyle={{ fontSize: FontSize.LARGE, fontWeight: 'semibold' }}
          />
        </Box>

        <DateTimePickerModal
          visible={showFromPicker}
          onClose={() => setShowFromPicker(false)}
          onConfirm={handleFromDateTimeConfirm}
          initialDateTime={fromDateTime}
          mode='datetime'
          // minDate={isEditMode ? undefined : new Date()}
        />

        <DateTimePickerModal
          visible={showToPicker}
          onClose={() => setShowToPicker(false)}
          onConfirm={handleToDateTimeConfirm}
          initialDateTime={toDateTime}
          mode='datetime'
          minDate={fromDateTime || (isEditMode ? undefined : new Date())}
        />
      </Box>
    </KeyboardAwareScrollView>
  );
}
