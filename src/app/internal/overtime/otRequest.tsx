import React, { useEffect, useRef, useState } from 'react';
import { TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useTheme } from '@react-navigation/native';
import { Text } from '@/components/common/Text/Text';
import { Box } from '@/components/common/Layout/Box';
import Button from '@/components/common/Button/Button';
import { Header } from '@/components/common/Header/HeaderBar';
import ChevronDown from '@/assets/icons/svg/ChevronDown';
import InformationCircle from '@/assets/icons/svg/InformationCircle';
import { TextAreaWithCounter } from '@/components/common/TextField';
import { useTranslation } from 'react-i18next';
import { FontSize } from '@/theme/fonts';
import { DateTimePickerModal } from '@/components/common/DateTimePickerModal';
import { useCreateOvertimeRequest } from '@/features/overtime/hooks/useCreateOvertimeRequest';
import useUpdateOvertimeRequest from '@/features/overtime/hooks/useUpdateOvertimeRequest';
import dayjs from '@/lib/dayjs';
import BlockSquare from '@/assets/icons/svg/BlockSquare';
import { useOvertimeEditStore } from '@/store/otEditStore';

export default function OTRequestScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const { t } = useTranslation('overtime');
  const params = useLocalSearchParams<{ id?: string }>();
  const { prefill, clearPrefill } = useOvertimeEditStore();

  const [fromDateTime, setFromDateTime] = useState<Date | undefined>(undefined);
  const [toDateTime, setToDateTime] = useState<Date | undefined>(undefined);
  const [reason, setReason] = useState('');
  const [editingId, setEditingId] = useState<string | undefined>(undefined);
  const [backendError, setBackendError] = useState<string | null>(null);

  const { mutateAsync: createOvertimeRequest, isPending: isCreatingOvertimeRequest } = useCreateOvertimeRequest();
  const { mutateAsync: updateOvertimeRequest, isPending: isUpdatingOvertimeRequest } = useUpdateOvertimeRequest();

  // Prefill from store (and id from param) once
  const prefilledRef = useRef(false);
  useEffect(() => {
    if (prefilledRef.current) return;
    prefilledRef.current = true;
    if (params?.id) setEditingId(String(params.id));
    if (prefill?.startTime) {
      const st = new Date(prefill.startTime);
      if (!isNaN(st.getTime())) setFromDateTime(st);
    }
    if (prefill?.endTime) {
      const et = new Date(prefill.endTime);
      if (!isNaN(et.getTime())) setToDateTime(et);
    }
    if (typeof prefill?.reason === 'string') setReason(prefill.reason as string);
    clearPrefill();
  }, []);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [showFromPicker, setShowFromPicker] = useState(false);
  const [showToPicker, setShowToPicker] = useState(false);

  const formatDateTime = (dateTime: Date | undefined) => {
    if (!dateTime) return '';
    const day = dateTime.getDate().toString().padStart(2, '0');
    const month = (dateTime.getMonth() + 1).toString().padStart(2, '0');
    const year = dateTime.getFullYear();
        let hours = dateTime.getHours();
    const minutes = dateTime.getMinutes().toString().padStart(2, '0');
    const ampm = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12;
    hours = hours ? hours : 12; // 0 should be 12
    const hoursStr = hours.toString().padStart(2, '0');
    
    return `${day}/${month}/${year}  ${hoursStr}:${minutes} ${ampm}`;
  };

  const handleFromDateTimeConfirm = (date: Date) => {
    setFromDateTime(date);
    setShowFromPicker(false);
  };

  const handleToDateTimeConfirm = (date: Date) => {
    setToDateTime(date);
    setShowToPicker(false);
  };

  const openFromPicker = () => {
    setShowFromPicker(true);
  };

  const openToPicker = () => {
    setShowToPicker(true);
  };

  const getDurationInHours = () => {
    if (!fromDateTime || !toDateTime) return 0;
    const diffInMs = toDateTime.getTime() - fromDateTime.getTime();
    return diffInMs / (1000 * 60 * 60); // Convert to hours
  };

  const durationInHours = getDurationInHours();
  const isDurationValid = durationInHours >= 0.5;

  const isFormValid =
    fromDateTime &&
    toDateTime &&
    reason.trim() &&
    (fromDateTime && toDateTime ? fromDateTime < toDateTime : false) &&
    isDurationValid;

  // Check if we're in edit mode
  const isEditMode = !!editingId;

  const handleSubmit = async () => {
    if (!isFormValid) return;
    setIsSubmitting(true);
    setBackendError(null); // Clear previous errors
    
    try {
      const formattedStart = dayjs(fromDateTime as Date).format('YYYY-MM-DD HH:mm');
      const formattedEnd = dayjs(toDateTime as Date).format('YYYY-MM-DD HH:mm');
      
      const payload = {
        startDateTime: formattedStart,
        endDateTime: formattedEnd,
        reason,
      };

      let response;
      if (isEditMode && editingId) {
        response = await updateOvertimeRequest({ id: editingId, data: payload });
        router.replace('/internal/overtime/otRequestHistory');
      } else {
        response = await createOvertimeRequest(payload);
        router.replace('/internal/overtime/otRequestHistory');
      }
    } catch (error: any) {
      const errorMessage = error?.message || t('submitError');
      setBackendError(errorMessage);
    } finally {
      setIsSubmitting(false);
    }
    // router.replace('/overtime/otRequestHistory');
  };

  return (
    <SafeAreaView style={[{ flex: 1 }, { backgroundColor: colors.background }]}>
      <Header title={editingId ? t('title.editOTRequest', { defaultValue: 'Edit OT Request' }) : t('title.createOTRequest')} />

      <Box flex={1} justifyContent='space-between'>
        <Box paddingY={20} margin={24}>
          <Box bgColor={colors.warning} padding={16} borderRadius={12} mb={24}>
            <Box flexDirection='row' alignItems='center'>
              <Box mr={12}>
                <InformationCircle size={24} color={colors.warning[100]} />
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

          <Box
            bgColor={colors.surface}
            gap={16}
            paddingTop={16}
            paddingX={16}
            borderRadius={12}
          >
            <Box>
              <Text
                fontSize={14}
                fontWeight='medium'
                color={colors.text}
                style={{ marginBottom: 6 }}
              >
                {t('from', { defaultValue: 'From' })} <Text color={colors.error}>*</Text>
              </Text>
              <TouchableOpacity
                onPress={openFromPicker}
                activeOpacity={0.7}
              >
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
                    {fromDateTime ? formatDateTime(fromDateTime) : 'DD/MM/YYYY  --:--'}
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
                {t('to', { defaultValue: 'To' })} <Text color={colors.error}>*</Text>
              </Text>
              <TouchableOpacity
                onPress={openToPicker}
                activeOpacity={0.7}
              >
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
                    {toDateTime ? formatDateTime(toDateTime) : 'DD/MM/YYYY  --:--'}
                  </Text>
                  <ChevronDown size={20} color={colors.text} />
                </Box>
              </TouchableOpacity>
            </Box>

            <TextAreaWithCounter
              backgroundColor={colors.card}
              label={t('reasonForOT', { defaultValue: 'Reason for OT' })}
              placeholder={t('reasonPlaceholder')}
              isRequired
              value={reason}
              onChangeText={(text) => {
                setReason(text);
                setBackendError(null); // Clear backend error when user changes input
              }}
              textAreaStyle={{ borderWidth: 0, borderColor: 'transparent' }}
            />

            
          </Box>
          {backendError && (
              <Box bgColor={colors.palette.error[0]} padding={12} borderRadius={12} mt={8}>
                <Box flexDirection='row' alignItems='center'>
                  <Box mr={8}>
                    <BlockSquare size={24} color={colors.palette.error[100]}/>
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
        <Button
          style={{ marginHorizontal: 24, marginBottom: 24 }}
          text={t('submit', { defaultValue: 'Submit' })}
          variant='primary'
          onPress={handleSubmit}
          loading={isSubmitting || isCreatingOvertimeRequest || isUpdatingOvertimeRequest}
          disabled={isSubmitting || isCreatingOvertimeRequest || isUpdatingOvertimeRequest || !isFormValid}
          contentStyle={{
            paddingVertical: 16,
            backgroundColor: !isFormValid
              ? colors.primaryVariant
              : colors.primary,
          }}
        />
      </Box>

      <DateTimePickerModal
        visible={showFromPicker}
        onClose={() => setShowFromPicker(false)}
        onConfirm={handleFromDateTimeConfirm}
        initialDateTime={fromDateTime}
        mode="datetime"
        minDate={new Date()}
      />

      <DateTimePickerModal
        visible={showToPicker}
        onClose={() => setShowToPicker(false)}
        onConfirm={handleToDateTimeConfirm}
        initialDateTime={toDateTime}
        mode="datetime"
        minDate={fromDateTime || new Date()}
      />
    </SafeAreaView>
  );
}
