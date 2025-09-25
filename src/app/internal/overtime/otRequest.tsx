import React, { useState } from 'react';
import { TouchableOpacity } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useTheme } from '@react-navigation/native';
import { Text } from '@/components/common/Text/Text';
import { Box } from '@/components/common/Layout/Box';
import Button from '@/components/common/Button/Button';
import { Header } from '@/components/common/Header/Header';
import ChevronDown from '@/assets/icons/svg/ChevronDown';
import InformationCircle from '@/assets/icons/svg/InformationCircle';
import TextAreaWithCounter from '@/components/common/TextField/TextAreaWithCounter';
import { useTranslation } from 'react-i18next';
import { FontSize } from '@/theme/fonts';
import { DateTimePickerModal } from '@/components/common/DateTimePickerModal/DateTimePickerModal';
import { useCreateOvertimeRequest } from '@/features/overtime/hooks/useCreateOvertimeRequest';
// import useUpdateOvertimeRequest from '@/features/overtime/hooks/useUpdateOvertimeRequest';
import dayjs from '@/lib/dayjs';
import BlockSquare from '@/assets/icons/svg/BlockSquare';
import GreenSuccess from '@/assets/icons/svg/GreenSuccess';
// import { useOvertimeEditStore } from '@/store/otEditStore';
import SimpleModal from '@/components/modal/SimpleModal';
import { Controller, useForm } from 'react-hook-form';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';
import { useKeyboardAwareScroll } from '@/hooks/useKeyboardAwareScroll';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

type OTFormValues = {
  fromDateTime?: Date;
  toDateTime?: Date;
  reason: string;
};

export default function OTRequestScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const { t } = useTranslation('overtime');
  const params = useLocalSearchParams<{ id?: string }>();
  // const { prefill, clearPrefill } = useOvertimeEditStore();

  const { scrollProps } = useKeyboardAwareScroll({
    bottomOffset: 120,
  });
  const { bottom } = useSafeAreaInsets();

  const {
    control,
    handleSubmit,
    setValue,
    watch,
    formState: { isValid, isSubmitting },
  } = useForm<OTFormValues>({
    mode: 'onChange',
    defaultValues: {
      fromDateTime: undefined,
      toDateTime: undefined,
      reason: '',
    },
  });

  const fromDateTime = watch('fromDateTime');
  const toDateTime = watch('toDateTime');
  // const [editingId, setEditingId] = useState<string | undefined>(undefined);
  const editingId = params?.id ? String(params.id) : undefined;
  const [backendError, setBackendError] = useState<string | null>(null);
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const {
    mutateAsync: createOvertimeRequest,
    isPending: isCreatingOvertimeRequest,
  } = useCreateOvertimeRequest();
  // const { mutateAsync: updateOvertimeRequest, isPending: isUpdatingOvertimeRequest } = useUpdateOvertimeRequest();

  // const prefilledRef = useRef(false);
  // useEffect(() => {
  //   if (prefilledRef.current) return;
  //   prefilledRef.current = true;
  //   if (params?.id) setEditingId(String(params.id));
  //   if (prefill?.startDateTime) {
  //     const st = new Date(prefill.startDateTime);
  //     if (!isNaN(st.getTime())) setValue('fromDateTime', st, { shouldValidate: true });
  //   }
  //   if (prefill?.endDateTime) {
  //     const et = new Date(prefill.endDateTime);
  //     if (!isNaN(et.getTime())) setValue('toDateTime', et, { shouldValidate: true });
  //   }
  //   if (typeof prefill?.reason === 'string') setValue('reason', prefill.reason, { shouldValidate: true });
  //   clearPrefill();
  // }, []);

  const [showFromPicker, setShowFromPicker] = useState(false);
  const [showToPicker, setShowToPicker] = useState(false);

  const formatDateTime = (dt?: Date) =>
    dt ? dayjs(dt).format('DD/MM/YYYY hh:mm A') : '';

  const handleFromDateTimeConfirm = (date: Date) => {
    setValue('fromDateTime', date, { shouldValidate: true });
    setShowFromPicker(false);
    setBackendError(null);
  };

  const handleToDateTimeConfirm = (date: Date) => {
    setValue('toDateTime', date, { shouldValidate: true });
    setShowToPicker(false);
    setBackendError(null);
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

  const isEditMode = !!editingId;

  const onSubmit = async (values: OTFormValues) => {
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

      if (isEditMode && editingId) {
        // await updateOvertimeRequest({ id: editingId, data: payload });
        setShowSuccessModal(true);
      } else {
        await createOvertimeRequest(payload);
        setShowSuccessModal(true);
      }
    } catch (error: any) {
      const errorMessage = error?.message || t('submitError');
      setBackendError(errorMessage);
    }
    // router.replace('/internal/overtime/otRequestHistory');
  };

  return (
    <KeyboardAwareScrollView
      {...scrollProps}
      // style={{ flex: 1}}
      contentContainerStyle={{ flexGrow: 1 }}
      // keyboardShouldPersistTaps="handled"
      // keyboardDismissMode="on-drag"
    >
      <Box style={[{ flex: 1 }, { backgroundColor: colors.background }]}>
        {/* header */}
        <Header
          title={
            editingId
              ? t('title.editOTRequest', { defaultValue: 'Edit OT Request' })
              : t('title.createOTRequest', {
                  defaultValue: 'Create OT Request',
                })
          }
          backgroundColor={colors.background}
        />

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
                      setBackendError(null);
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
            onPress={handleSubmit(onSubmit)}
            // loading={isSubmitting || isCreatingOvertimeRequest || isUpdatingOvertimeRequest}
            // disabled={isSubmitting || isCreatingOvertimeRequest || isUpdatingOvertimeRequest || !isFormValid}
            loading={isSubmitting}
            disabled={isSubmitting || !isFormValid}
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
    </KeyboardAwareScrollView>
  );
}
