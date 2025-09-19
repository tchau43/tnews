import Calendar from '@/assets/icons/svg/Calendar';
import { DatePickerModal } from '@/components/common/DatePickerModal';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import { FontSize } from '@/theme/fonts';
import { useTheme } from '@react-navigation/native';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { TouchableOpacity } from 'react-native';

export interface DateFieldProps {
  value?: string;
  onChange?: (date: string, date2: string) => void;
  label?: string;
  placeholder?: string;
}

export function DateField({
  value,
  onChange,
  label,
  placeholder,
}: DateFieldProps) {
  const { colors } = useTheme();
  const { t } = useTranslation('personalData');
  const [modalVisible, setModalVisible] = useState(false);

  const getTodayISO = (): string => {
    const now = new Date();
    const yyyy = now.getFullYear();
    const mm = String(now.getMonth() + 1).padStart(2, '0');
    const dd = String(now.getDate()).padStart(2, '0');
    return `${yyyy}-${mm}-${dd}`;
  };

  const handleDateSelect = (dateString: string) => {
    const todayISO = getTodayISO();
    const normalizedISO = dateString > todayISO ? todayISO : dateString;
    const date = new Date(normalizedISO);
    const formattedDate = date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });

    const getCalender = getCalendarDate(formattedDate);
    onChange?.(formattedDate, getCalender);
  };

  const handlePress = () => {
    setModalVisible(true);
  };

  const getCalendarDate = (formattedDate: string): string => {
    if (!formattedDate) return '';
    try {
      if (formattedDate.includes(',')) {
        const parts = formattedDate.split(',');
        if (parts.length === 2) {
          const monthDay = parts[0].trim();
          const year = parts[1].trim();

          const monthDayParts = monthDay.split(' ');
          if (monthDayParts.length === 2) {
            const monthName = monthDayParts[0];
            const day = monthDayParts[1];
            const monthMap: { [key: string]: string } = {
              January: '01',
              February: '02',
              March: '03',
              April: '04',
              May: '05',
              June: '06',
              July: '07',
              August: '08',
              September: '09',
              October: '10',
              November: '11',
              December: '12',
            };

            const monthNum = monthMap[monthName];
            if (monthNum) {
              const paddedDay = day.padStart(2, '0');
              const isoDate = `${year}-${monthNum}-${paddedDay}`;
              if (__DEV__) {
                // eslint-disable-next-line no-console
                console.log(
                  '[DateField] Converting:',
                  formattedDate,
                  '→',
                  isoDate,
                );
              }
              return isoDate;
            }
          }
        }
      }

      const date = new Date(formattedDate);
      if (isNaN(date.getTime())) {
        if (__DEV__) {
          // eslint-disable-next-line no-console
          console.log('[DateField] Invalid date:', formattedDate);
        }
        return '';
      }
      const isoDate = date.toISOString().split('T')[0];
      if (__DEV__) {
        // eslint-disable-next-line no-console
        console.log(
          '[DateField] Converting (fallback):',
          formattedDate,
          '→',
          isoDate,
        );
      }
      return isoDate;
    } catch (error) {
      if (__DEV__) {
        // eslint-disable-next-line no-console
        console.log('[DateField] Error converting date:', formattedDate, error);
      }
      return '';
    }
  };

  return (
    <>
      <Box gap={6} mb={12}>
        <Text fontSize={FontSize.MEDIUM} color={colors.text}>
          {label || t('labels.dateOfBirth')}
        </Text>
        <TouchableOpacity
          onPress={handlePress}
          accessibilityRole='button'
          accessibilityLabel={label || t('labels.dateOfBirth')}
          accessibilityHint={t('placeholders.dateOfBirth')}
        >
          <Box
            px={12}
            py={14}
            borderRadius={12}
            borderWidth={1}
            flexDirection='row'
            alignItems='center'
            justifyContent='space-between'
            backgroundColor={colors.background}
            borderColor={colors.border}
          >
            <Text
              fontSize={FontSize.MEDIUM}
              color={value ? colors.text : colors.textSecondary}
            >
              {value || placeholder || t('placeholders.dateOfBirth')}
            </Text>
            <Calendar size={16} color={colors.textSecondary} />
          </Box>
        </TouchableOpacity>
      </Box>

      <DatePickerModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        selectedDate={getCalendarDate(value || '') || undefined}
        onDateSelect={handleDateSelect}
        maxDate={getTodayISO()}
      />
    </>
  );
}
