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
  onChange?: (next: { display: string; iso: string }) => void;
  label?: string;
  placeholder?: string;
  initializeWithToday?: boolean;
}

export function DateField({
  value,
  onChange,
  label,
  placeholder,
  initializeWithToday = false,
}: DateFieldProps) {
  const { colors } = useTheme();
  const { t } = useTranslation('personalData');
  const [modalVisible, setModalVisible] = useState(false);

  useEffect(() => {
    if (!value && onChange && initializeWithToday) {
      const todayISO = getTodayISO();
      const isVietnamese = i18n.language === 'vi';
      const formatted = isVietnamese 
        ? dayjs(todayISO).format('DD [Tháng] MM, YYYY')
        : dayjs(todayISO).format('MMMM DD, YYYY');
      onChange({ display: formatted, iso: todayISO });
    }
  }, [value, onChange, i18n.language]);

  const getTodayISO = (): string => {
    const now = new Date();
    const yyyy = now.getFullYear();
    const mm = String(now.getMonth() + 1).padStart(2, '0');
    const dd = String(now.getDate()).padStart(2, '0');
    return `${yyyy}-${mm}-${dd}`;
  };

  const formatByLanguage = (iso: string): string => {
    const isVietnamese = i18n.language.startsWith('vi');
    return isVietnamese
      ? dayjs(iso).format('DD [Tháng] MM, YYYY')
      : dayjs(iso).format('MMMM DD, YYYY');
  };

  const getTodayFormatted = (): string => {
    const todayISO = getTodayISO();
    return formatByLanguage(todayISO);
  };

  const handleDateSelect = (dateString: string) => {
    const todayISO = getTodayISO();
    const selected = dayjs(dateString);
    const normalizedISO = selected.isAfter(dayjs(todayISO), 'day')
      ? todayISO
      : selected.format('YYYY-MM-DD');
    const formatted = formatByLanguage(normalizedISO);
    onChange?.({ display: formatted, iso: normalizedISO });
  };

  const handlePress = () => {
    setModalVisible(true);
  };

  const getCalendarDate = (formattedDate: string): string => {
    if (!formattedDate) return '';
    try {
      const viMatch = formattedDate.match(/^\s*(\d{1,2})\s*tháng\s*(\d{1,2})\s*,\s*(\d{4})\s*$/i);
      if (viMatch) {
        const [, d, m, y] = viMatch;
        const isoDate = `${y}-${String(m).padStart(2,'0')}-${String(d).padStart(2,'0')}`;
        return isoDate;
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
              {formatByLanguage(getCalendarDate(value || '') || getTodayISO())}
            </Text>
            <Calendar size={16} color={colors.textSecondary} />
          </Box>
        </TouchableOpacity>
      </Box>

      <DatePickerModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        selectedDate={getCalendarDate(value || '') || getTodayISO()}
        onDateSelect={handleDateSelect}
        maxDate={getTodayISO()}
      />
    </>
  );
}
