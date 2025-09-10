import React, { useState } from 'react';
import { StyleSheet, Modal, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useTheme } from '@react-navigation/native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { Platform } from 'react-native';
import { Text } from '@/components/common/Text/Text';
import { Box } from '@/components/common/Layout/Box';
import Button from '@/components/common/Button/Button';
import { GoBackButton } from '@/components/common/Header/HeaderGoBack';
import { useTranslation } from 'react-i18next';
import ChevronDown from '@/components/common/Icons/ChevronDown';
import TextAreaWithCounter from '@/components/common/TextField/TextAreaWithCounter';
import { Ionicons } from '@expo/vector-icons';

export default function OTRequestScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const { t } = useTranslation('request');

  const [fromDate, setFromDate] = useState<Date | undefined>(undefined);
  const [toDate, setToDate] = useState<Date | undefined>(undefined);
  const [reason, setReason] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Tách riêng state cho từng DatePicker
  const [showFromDatePicker, setShowFromDatePicker] = useState(false);
  const [showToDatePicker, setShowToDatePicker] = useState(false);

  // Leave type dropdown
  const [leaveType, setLeaveType] = useState('');
  const [showLeaveTypeDropdown, setShowLeaveTypeDropdown] = useState(false);

  const formatDate = (date: Date | undefined) => {
    if (!date) return '';
    const day = date.getDate().toString().padStart(2, '0');
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const year = date.getFullYear();
    return `${day}/${month}/${year}`;
  };

  const LEAVE_TYPE_OPTIONS = [
    t('leaveRequestScreen.leaveType1'),
    t('leaveRequestScreen.leaveType2'),
    t('leaveRequestScreen.leaveType3'),
  ];
  const handleSubmit = () => {};

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }}>
      <Box flexDirection='row' alignItems='center' paddingX={24} >
        <GoBackButton onBack={() => router.back()} />
        <Box flex={1} alignItems='center' mr={40}>
          <Text fontSize={18} fontWeight='semibold' color={colors.text}>
            {t('leaveRequestScreen.title')}
          </Text>
        </Box>
      </Box>
      <Box flex={1} backgroundColor={colors.background}>
        <Box flex={1}>
          <Box paddingX={16} paddingY={20} margin={16} flex={1}>
            <Box
              style={[styles.warningBox, { backgroundColor: '#FFF6E0' }]}
              mb={24}
            >
              <Box flexDirection='row' alignItems='flex-start' position='relative'>
                <Ionicons name='alert-circle-outline' size={20} color='#966422' />
                <Box flex={1}>
                  <Text
                    fontSize={14}
                    color='#966422'
                    style={{ lineHeight: 20 }}
                  >
                    {t('leaveRequestScreen.warning')}
                  </Text>
                </Box>
              </Box>
            </Box>

            <Box bgColor={colors.surface} gap={16} pt={12} paddingX={16} borderRadius={12}>
              {/* From date */}
              <Box>
                <Text
                  fontSize={14}
                  fontWeight='medium'
                  color={colors.text}
                  style={{ marginBottom: 6 }}
                >
                  {t('leaveRequestScreen.fromDate')}{' '}
                  <Text color='#DF1C41'>*</Text>
                </Text>
                <TouchableOpacity
                  style={[
                    styles.inputContainer,
                    { borderColor: colors.border },
                  ]}
                  onPress={() => setShowFromDatePicker(true)}
                  activeOpacity={0.7}
                >
                  <Text
                    fontSize={16}
                    color={fromDate ? colors.text : colors.placeholder}
                    style={styles.inputText}
                  >
                    {fromDate ? formatDate(fromDate) : 'DD/MM/YYYY'}
                  </Text>
                  <ChevronDown size={20} color={colors.text} />
                </TouchableOpacity>
              </Box>
              {/* To date */}
              <Box>
                <Text
                  fontSize={14}
                  fontWeight='medium'
                  color={colors.text}
                  style={{ marginBottom: 6 }}
                >
                  {t('leaveRequestScreen.toDate')}{' '}
                  <Text color='#DF1C41'>*</Text>
                </Text>
                <TouchableOpacity
                  style={[
                    styles.inputContainer,
                    { borderColor: colors.border },
                  ]}
                  onPress={() => setShowToDatePicker(true)}
                  activeOpacity={0.7}
                >
                  <Text
                    fontSize={16}
                    color={toDate ? colors.text : colors.placeholder}
                    style={styles.inputText}
                  >
                    {toDate ? formatDate(toDate) : 'DD/MM/YYYY'}
                  </Text>
                  <ChevronDown size={20} color={colors.text} />
                </TouchableOpacity>
              </Box>
              {/* Leave type */}
              <Box>
                <Text
                  fontSize={14}
                  fontWeight='medium'
                  color={colors.text}
                  style={{ marginBottom: 6 }}
                >
                  {t('leaveRequestScreen.leaveType')}{' '}
                  <Text color={colors.palette.red}>*</Text>
                </Text>
                <TouchableOpacity
                  style={[
                    styles.inputContainer,
                    { borderColor: colors.border },
                  ]}
                  onPress={() => setShowLeaveTypeDropdown(true)}
                  activeOpacity={0.7}
                >
                  <Text
                    fontSize={16}
                    color={leaveType ? colors.text : colors.placeholder}
                    style={styles.inputText}
                  >
                    {leaveType || t('leaveRequestScreen.leaveType')}
                  </Text>
                  <ChevronDown size={20} color={colors.text} />
                </TouchableOpacity>
                {/* Dropdown modal */}
                <Modal
                  visible={showLeaveTypeDropdown}
                  transparent
                  animationType='fade'
                  onRequestClose={() => setShowLeaveTypeDropdown(false)}
                >
                  <TouchableOpacity
                    style={styles.modalOverlay}
                    activeOpacity={1}
                    onPress={() => setShowLeaveTypeDropdown(false)}
                  >
                    <Box style={styles.dropdownBox}>
                      {LEAVE_TYPE_OPTIONS.map(option => (
                        <TouchableOpacity
                          key={option}
                          style={styles.dropdownItem}
                          activeOpacity={0.7}
                          onPress={() => {
                            setLeaveType(option);
                            setShowLeaveTypeDropdown(false);
                          }}
                        >
                          <Text
                            fontSize={16}
                            color={colors.text}
                            style={styles.dropdownItemText}
                          >
                            {option}
                          </Text>
                        </TouchableOpacity>
                      ))}
                    </Box>
                  </TouchableOpacity>
                </Modal>
              </Box>

              <TextAreaWithCounter
                backgroundColor={colors.card}
                label={t('leaveRequestScreen.reason')}
                placeholder={t('leaveRequestScreen.placeholderReason')}
                value={reason}
                onChangeText={setReason}
              />
            </Box>
          </Box>
          <Box px={24} height={52}>
          <Button
            text={t('leaveRequestScreen.submit')}
            variant='primary'
            rounded
            textStyle={{ fontSize: 16, fontWeight: '600', paddingVertical: 4 }}
          />
          </Box>
        </Box>
      </Box>

      {/* From date picker */}
      {showFromDatePicker && (
        <DateTimePicker
          value={fromDate || new Date()}
          mode='date'
          display={Platform.OS === 'ios' ? 'spinner' : 'default'}
          onChange={(event, date) => {
            setShowFromDatePicker(false);
            if (date) setFromDate(date);
          }}
        />
      )}
      {/* To date picker */}
      {showToDatePicker && (
        <DateTimePicker
          value={toDate || new Date()}
          mode='date'
          display={Platform.OS === 'ios' ? 'spinner' : 'default'}
          onChange={(event, date) => {
            setShowToDatePicker(false);
            if (date) setToDate(date);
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
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#FAEDCC',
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
  dropdownItemText: {
    fontWeight: '500',
    color: '#333',
  },
});
