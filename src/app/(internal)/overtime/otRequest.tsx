import React, { useEffect, useRef, useState } from 'react';
import { Alert, TouchableOpacity } from 'react-native';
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
import toast from '@/utils/toast';
import dayjs from '@/lib/dayjs';

export default function OTRequestScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const { t } = useTranslation('overtime');
  const params = useLocalSearchParams<{
    id?: string;
    date?: string;
    startTime?: string;
    endTime?: string;
    reason?: string;
  }>();

  const [fromDateTime, setFromDateTime] = useState<Date | undefined>(undefined);
  const [toDateTime, setToDateTime] = useState<Date | undefined>(undefined);
  const [reason, setReason] = useState('');
  const [editingId, setEditingId] = useState<string | undefined>(undefined);

  const { mutateAsync: createOvertimeRequest, isPending: isCreatingOvertimeRequest } = useCreateOvertimeRequest();

  // Prefill from navigation params once (avoid infinite loops when params object identity changes)
  const prefilledRef = useRef(false);
  useEffect(() => {
    if (prefilledRef.current) return;
    prefilledRef.current = true;
    if (!params) return;
    if (params.id) setEditingId(String(params.id));
    if (params.startTime) {
      const st = new Date(params.startTime);
      if (!isNaN(st.getTime())) setFromDateTime(st);
    }
    if (params.endTime) {
      const et = new Date(params.endTime);
      if (!isNaN(et.getTime())) setToDateTime(et);
    }
    if (typeof params.reason === 'string') setReason(params.reason);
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

  const isFormValid =
    fromDateTime &&
    toDateTime &&
    reason.trim() &&
    (fromDateTime && toDateTime ? fromDateTime < toDateTime : false);

  const handleSubmit = async () => {
    if (!isFormValid) return;
    setIsSubmitting(true);
    try {
      const formattedStart = dayjs(fromDateTime as Date).format('YYYY-MM-DD HH:mm');
      const formattedEnd = dayjs(toDateTime as Date).format('YYYY-MM-DD HH:mm');
      const response = await createOvertimeRequest({
        startDateTime: formattedStart,
        endDateTime: formattedEnd,
        reason,
      });
      console.log('>>>>response', response)
    } catch (error) {
      console.log('>>>>error1', error)
      // toast.error(t('submitError'));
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
          <Box bgColor={colors.warning} padding={16} borderRadius={16} mb={24}>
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
              onChangeText={setReason}
              textAreaStyle={{ borderWidth: 0, borderColor: 'transparent' }}
            />
          </Box>
        </Box>
        <Button
          style={{ marginHorizontal: 24, marginBottom: 24 }}
          text={t('submit', { defaultValue: 'Submit' })}
          variant='primary'
          onPress={handleSubmit}
          loading={isSubmitting}
          disabled={isSubmitting || !isFormValid}
          contentStyle={{
            paddingVertical: 20,
            backgroundColor: !isFormValid
              ? colors.primaryVariant2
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
