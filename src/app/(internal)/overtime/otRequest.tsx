import React, { useEffect, useRef, useState } from 'react';
import { StyleSheet, ScrollView, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useTheme } from '@react-navigation/native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { Platform } from 'react-native';
import { Text } from '@/components/common/Text/Text';
import { Box } from '@/components/common/Layout/Box';
import Button from '@/components/common/Button/Button';
import { Header } from '@/components/common/Header/HeaderBar';
import ChevronDown from '@/assets/icons/svg/ChevronDown';
import InformationCircle from '@/assets/icons/svg/InformationCircle';
import { TextAreaWithCounter } from '@/components/common/TextField';
import { useTranslation } from 'react-i18next';
import { FontSize } from '@/theme/fonts';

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

  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);
  const [startTime, setStartTime] = useState<Date | undefined>(undefined);
  const [endTime, setEndTime] = useState<Date | undefined>(undefined);
  const [reason, setReason] = useState('');
  const [editingId, setEditingId] = useState<string | undefined>(undefined);

  // Prefill from navigation params once (avoid infinite loops when params object identity changes)
  const prefilledRef = useRef(false);
  useEffect(() => {
    if (prefilledRef.current) return;
    prefilledRef.current = true;
    if (!params) return;
    if (params.id) setEditingId(String(params.id));
    if (params.date) {
      const d = new Date(params.date);
      if (!isNaN(d.getTime())) setSelectedDate(d);
    }
    if (params.startTime) {
      const st = new Date(params.startTime);
      if (!isNaN(st.getTime())) setStartTime(st);
    }
    if (params.endTime) {
      const et = new Date(params.endTime);
      if (!isNaN(et.getTime())) setEndTime(et);
    }
    if (typeof params.reason === 'string') setReason(params.reason);
  }, []);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showStartTimePicker, setShowStartTimePicker] = useState(false);
  const [showEndTimePicker, setShowEndTimePicker] = useState(false);

  const formatDate = (date: Date | undefined) => {
    if (!date) return '';
    const day = date.getDate().toString().padStart(2, '0');
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const year = date.getFullYear();
    return `${day}/${month}/${year}`;
  };

  const formatTime = (time: Date | undefined) => {
    if (!time) return '';
    const hours = time.getHours().toString().padStart(2, '0');
    const minutes = time.getMinutes().toString().padStart(2, '0');
    return `${hours}:${minutes}`;
  };

  const isFormValid =
    selectedDate &&
    startTime &&
    endTime &&
    reason.trim() &&
    (startTime && endTime ? startTime < endTime : false);

  const handleSubmit = async () => {
    if (!isFormValid) return;
    setIsSubmitting(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));

      Alert.alert(
        'Thành công',
        editingId ? 'Đã cập nhật yêu cầu làm thêm giờ!' : 'Yêu cầu làm thêm giờ đã được gửi thành công!',
        [
          {
            text: 'OK',
            onPress: () => router.back(),
          },
        ],
      );
    } catch (error) {
      Alert.alert('Lỗi', 'Có lỗi xảy ra khi gửi yêu cầu. Vui lòng thử lại.');
    } finally {
      setIsSubmitting(false);
    }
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
                {t('date')} <Text color='#DF1C41'>*</Text>
              </Text>
              <Box
                flexDirection='row'
                alignItems='center'
                justifyContent='space-between'
                height={48}
                paddingX={12}
                borderRadius={6}
                bgColor={'#FFFFFF'}
                borderColor={colors.border}
                onPress={() => setShowDatePicker(true)}
              >
                <Text
                  fontSize={16}
                  color={selectedDate ? colors.text : colors.placeholder}
                >
                  {selectedDate
                    ? formatDate(selectedDate)
                    : t('datePlaceholder')}
                </Text>
                <ChevronDown size={20} color={colors.text} />
              </Box>
            </Box>

            <Box>
              <Text
                fontSize={14}
                fontWeight='medium'
                color={colors.text}
                style={{ marginBottom: 6 }}
              >
                {t('startTime')} <Text color='#DF1C41'>*</Text>
              </Text>
              <Box
                flexDirection='row'
                alignItems='center'
                justifyContent='space-between'
                height={48}
                paddingX={12}
                borderRadius={6}
                bgColor={'#FFFFFF'}
                borderColor={colors.border}
                onPress={() => setShowStartTimePicker(true)}
              >
                <Text
                  fontSize={16}
                  color={startTime ? colors.text : colors.placeholder}
                >
                  {startTime ? formatTime(startTime) : t('timePlaceholder')}
                </Text>
                <ChevronDown size={20} color={colors.text} />
              </Box>
            </Box>

            <Box>
              <Text
                fontSize={14}
                fontWeight='medium'
                color={colors.text}
                style={{ marginBottom: 6 }}
              >
                {t('endTime')} <Text color='#DF1C41'>*</Text>
              </Text>
              <Box
                flexDirection='row'
                alignItems='center'
                justifyContent='space-between'
                height={48}
                paddingX={12}
                borderRadius={6}
                bgColor={'#FFFFFF'}
                borderColor={colors.border}
                onPress={() => setShowEndTimePicker(true)}
              >
                <Text
                  fontSize={16}
                  color={endTime ? colors.text : colors.placeholder}
                >
                  {endTime ? formatTime(endTime) : t('timePlaceholder')}
                </Text>
                <ChevronDown size={20} color={colors.text} />
              </Box>
            </Box>

            <TextAreaWithCounter
              backgroundColor={colors.card}
              label={t('reasonForOT')}
              placeholder={t('reasonPlaceholder')}
              value={reason}
              onChangeText={setReason}
              textAreaStyle={{ borderWidth: 0, borderColor: 'transparent' }}
            />
          </Box>
        </Box>
        <Button
          style={{ marginHorizontal: 24, marginBottom: 24 }}
          text={t('submit')}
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

      {showDatePicker && (
        <DateTimePicker
          value={selectedDate || new Date()}
          mode='date'
          display={Platform.OS === 'ios' ? 'spinner' : 'default'}
          onChange={(event, date) => {
            setShowDatePicker(Platform.OS === 'ios');
            if (date) {
              setSelectedDate(date);
            }
          }}
        />
      )}

      {showStartTimePicker && (
        <DateTimePicker
          value={startTime || new Date()}
          mode='time'
          display={Platform.OS === 'ios' ? 'spinner' : 'default'}
          onChange={(event, time) => {
            setShowStartTimePicker(Platform.OS === 'ios');
            if (time) {
              setStartTime(time);
            }
          }}
        />
      )}

      {showEndTimePicker && (
        <DateTimePicker
          value={endTime || new Date()}
          mode='time'
          display={Platform.OS === 'ios' ? 'spinner' : 'default'}
          onChange={(event, time) => {
            setShowEndTimePicker(Platform.OS === 'ios');
            if (time) {
              setEndTime(time);
            }
          }}
        />
      )}
    </SafeAreaView>
  );
}
