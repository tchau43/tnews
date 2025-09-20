import Calendar from '@/assets/icons/svg/Calendar';
import { DatePickerModal } from '@/components/common/DatePickerModal';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import { FontSize } from '@/theme/fonts';
import { useTheme } from '@react-navigation/native';
import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import dayjs from '@/lib/dayjs';
import { TouchableOpacity } from 'react-native';
import i18n from '@/i18n/config';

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

  useEffect(() => {
    if (!value && onChange) {
      const todayISO = getTodayISO();
      const isVietnamese = i18n.language === 'vi';
      const formatted = isVietnamese 
        ? dayjs(todayISO).format('DD [Tháng] MM, YYYY')
        : dayjs(todayISO).format('MMMM DD, YYYY');
      onChange(formatted, todayISO);
    }
  }, [value, onChange, i18n.language]);

  const getTodayISO = (): string => {
    const now = new Date();
    const yyyy = now.getFullYear();
    const mm = String(now.getMonth() + 1).padStart(2, '0');
    const dd = String(now.getDate()).padStart(2, '0');
    return `${yyyy}-${mm}-${dd}`;
  };

  const getTodayFormatted = (): string => {
    const todayISO = getTodayISO();
    const isVietnamese = i18n.language === 'vi';
    return isVietnamese 
      ? dayjs(todayISO).format('DD [Tháng] MM, YYYY')
      : dayjs(todayISO).format('MMMM DD, YYYY');
  };

  const handleDateSelect = (dateString: string) => {
    const todayISO = getTodayISO();
    const selected = dayjs(dateString);
    const normalizedISO = selected.isAfter(dayjs(todayISO))
      ? todayISO
      : selected.format('YYYY-MM-DD');
    const isVietnamese = i18n.language === 'vi';
    const formatted = isVietnamese 
      ? dayjs(normalizedISO).format('DD [Tháng] MM, YYYY')
      : dayjs(normalizedISO).format('MMMM DD, YYYY');
    onChange?.(formatted, normalizedISO);
  };

  const handlePress = () => {
    setModalVisible(true);
  };

  const getCalendarDate = (formattedDate: string): string => {
    if (!formattedDate) return '';
    try {
      if (formattedDate.includes('Tháng') && formattedDate.includes(',')) {
        const parts = formattedDate.split(',');
        if (parts.length === 2) {
          const monthDay = parts[0].trim();
          const year = parts[1].trim();

          const monthDayParts = monthDay.split(' Tháng ');
          if (monthDayParts.length === 2) {
            const day = monthDayParts[0];
            const month = monthDayParts[1];
            const paddedDay = day.padStart(2, '0');
            const paddedMonth = month.padStart(2, '0');
            const isoDate = `${year}-${paddedMonth}-${paddedDay}`;
            return isoDate;
          }
        }
      }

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
              return isoDate;
            }
          }
        }
      }

      const date = new Date(formattedDate);
      if (isNaN(date.getTime())) {
        return '';
      }
      const isoDate = date.toISOString().split('T')[0];
      
      return isoDate;
    } catch (error) {
      return '';
    }
  };

  return (
    <>
      <Box gap={6} mb={12}>
        <Text fontSize={FontSize.MEDIUM} color={colors.text} fontWeight='medium'>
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
              {value || getTodayFormatted()}
            </Text>
            <Calendar size={16} color={colors.textSecondary} />
          </Box>
        </TouchableOpacity>
      </Box>

      <DatePickerModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        selectedDate={getCalendarDate(value || getTodayFormatted()) || undefined}
        onDateSelect={handleDateSelect}
        maxDate={getTodayISO()}
      />
    </>
  );
}
