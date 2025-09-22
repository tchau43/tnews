import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useTheme } from '@react-navigation/native';
import DatePicker from 'react-native-date-picker';
import CenteredModal from '@/components/modal/CenteredModal';
import { Box } from '@/components/common/Layout/Box';
import Button from '@/components/common/Button/Button';
import { Text } from '@/components/common/Text/Text';
import { FontSize } from '@/theme/fonts';

export interface DateTimePickerModalProps {
  visible: boolean;
  onClose: () => void;
  onConfirm: (dateTime: Date) => void;
  initialDateTime?: Date;
  maxDate?: Date;
  minDate?: Date;
  mode?: 'date' | 'time' | 'datetime';
}

export function DateTimePickerModal({
  visible,
  onClose,
  onConfirm,
  initialDateTime,
  maxDate,
  minDate,
  mode = 'datetime',
}: DateTimePickerModalProps) {
  const { t, i18n } = useTranslation('common');
  const { colors } = useTheme();
  const [tempDate, setTempDate] = useState<Date>(initialDateTime || new Date());

  useEffect(() => {
    if (visible) {
      setTempDate(initialDateTime || new Date());
    }
  }, [visible, initialDateTime]);

  const handleOk = () => {
    onConfirm(tempDate);
    onClose();
  };

  return (
    <CenteredModal visible={visible} onClose={onClose}>
      <Box px={16} bgColor={colors.card}>
        <DatePicker
          date={tempDate}
          onDateChange={setTempDate}
          maximumDate={maxDate}
          minimumDate={minDate}
          mode={mode}
          locale={i18n.language}
          is24hourSource="locale"
          style={{ alignSelf: 'center' }}
        />

        <Box flexDirection='row' justifyContent='flex-end' alignItems='center' gap={16}>
          <Button
            variant='text'
            text={t('cancel')}
            contentStyle={{ minWidth: 80 }}
            textStyle={{ fontSize: FontSize.EXTRA_LARGE, fontWeight: 'bold' }}
            onPress={onClose}
          />
          <Button
            variant='text'
            text={t('ok')}
            contentStyle={{ minWidth: 80 }}
            textStyle={{ fontSize: FontSize.EXTRA_LARGE, fontWeight: 'bold' }}
            onPress={handleOk}
          />
        </Box>
      </Box>
    </CenteredModal>
  );
}

