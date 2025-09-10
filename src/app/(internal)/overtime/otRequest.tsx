import React, { useState } from 'react';
import { StyleSheet, ScrollView, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useTheme } from '@react-navigation/native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { Platform } from 'react-native';
import { Text } from '@/components/common/Text/Text';
import { Box } from '@/components/common/Layout/Box';
import Button from '@/components/common/Button/Button';
import { GoBackButton } from '@/components/common/Header/HeaderGoBack';
import ChevronDown from '@/assets/icons/svg/ChevronDown';
import { TextAreaWithCounter } from '@/components/common/TextField';
import { useTranslation } from 'react-i18next';

export default function OTRequestScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const { t } = useTranslation('overtime');

  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);
  const [startTime, setStartTime] = useState<Date | undefined>(undefined);
  const [endTime, setEndTime] = useState<Date | undefined>(undefined);
  const [reason, setReason] = useState('');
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

  const validateForm = () => {
    // if (!selectedDate) {
    //   Alert.alert('Lỗi', 'Vui lòng chọn ngày');
    //   return false;
    // }
    // if (!startTime) {
    //   Alert.alert('Lỗi', 'Vui lòng chọn giờ bắt đầu');
    //   return false;
    // }
    // if (!endTime) {
    //   Alert.alert('Lỗi', 'Vui lòng chọn giờ kết thúc');
    //   return false;
    // }
    // if (startTime >= endTime) {
    //   Alert.alert('Lỗi', 'Giờ kết thúc phải sau giờ bắt đầu');
    //   return false;
    // }
    // if (!reason.trim()) {
    //   Alert.alert('Lỗi', 'Vui lòng nhập lý do làm thêm giờ');
    //   return false;
    // }
    return true;
  };

  const handleSubmit = async () => {
    if (!validateForm()) return;

    setIsSubmitting(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));

      Alert.alert(
        'Thành công',
        'Yêu cầu làm thêm giờ đã được gửi thành công!',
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
      <Box flexDirection='row' alignItems='center' paddingX={16} paddingY={12}>
        <GoBackButton onBack={() => router.back()} />
        <Box flex={1} alignItems='center' mr={40}>
          <Text fontSize={18} fontWeight='semibold' color={colors.text}>
            {t('title.createOTRequest')}
          </Text>
        </Box>
      </Box>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <Box paddingX={16} paddingY={20} margin={16}>
          <Box
            style={[styles.warningBox, { backgroundColor: '#FFF6E0' }]}
            mb={24}
          >
            <Box flexDirection='row' alignItems='flex-start'>
              <Box
                style={[styles.warningIcon, { backgroundColor: '#FFBE4C' }]}
                mr={12}
              >
                <Text fontSize={12} fontWeight='bold' color='#FFFFFF'>
                  !
                </Text>
              </Box>
              <Box flex={1}>
                <Text fontSize={14} color='#966422' style={{ lineHeight: 20 }}>
                  {t('warning')}
                </Text>
              </Box>
            </Box>
          </Box>

          <Box bgColor={colors.card} gap={16} paddingTop={16} paddingX={16}>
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
                style={[styles.inputContainer, { borderColor: colors.border }]}
                onPress={() => setShowDatePicker(true)}
              >
                <Text
                  fontSize={16}
                  color={selectedDate ? colors.text : colors.placeholder}
                  style={styles.inputText}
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
                style={[styles.inputContainer, { borderColor: colors.border }]}
                onPress={() => setShowStartTimePicker(true)}
              >
                <Text
                  fontSize={16}
                  color={startTime ? colors.text : colors.placeholder}
                  style={styles.inputText}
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
                style={[styles.inputContainer, { borderColor: colors.border }]}
                onPress={() => setShowEndTimePicker(true)}
              >
                <Text
                  fontSize={16}
                  color={endTime ? colors.text : colors.placeholder}
                  style={styles.inputText}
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
            />
          </Box>

          <Button
            text={t('submit')}
            variant='primary'
            onPress={handleSubmit}
            loading={isSubmitting}
            disabled={isSubmitting}
            style={[styles.submitButton, { backgroundColor: '#D2691E' }]}
          />
        </Box>
      </ScrollView>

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

const styles = StyleSheet.create({
  header: {
    borderBottomWidth: 1,
    borderBottomColor: '#ECEFF3',
  },
  content: {
    flex: 1,
  },
  warningBox: {
    borderRadius: 8,
    padding: 16,
    borderWidth: 1,
    borderColor: '#FAEDCC',
  },
  warningIcon: {
    width: 20,
    height: 20,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
  },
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
  inputText: {
    flex: 1,
  },
  textAreaContainer: {
    borderWidth: 1,
    borderRadius: 6,
    minHeight: 120,
    position: 'relative',
  },
  textAreaFieldContainer: {
    marginBottom: 0,
  },
  textArea: {
    paddingBottom: 30,
  },
  textAreaInput: {
    textAlignVertical: 'top',
    paddingTop: 12,
    minHeight: 80,
  },
  submitButton: {
    marginTop: 20,
    borderRadius: 8,
  },
});
