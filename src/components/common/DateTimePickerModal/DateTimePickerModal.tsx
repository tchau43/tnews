import React from 'react';
import { useTranslation } from 'react-i18next';
import DatePicker from 'react-native-date-picker';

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
  const handleConfirm = (date: Date) => {
    onConfirm(date);
    onClose();
  };

  return (
    <DatePicker
      modal
      open={visible}
      date={initialDateTime || new Date()}
      mode={mode}
      onConfirm={handleConfirm}
      onCancel={onClose}
      maximumDate={maxDate}
      minimumDate={minDate}
      title={null}
      confirmText={t('ok')}
      cancelText={t('cancel')}
      locale={i18n.language}
      is24hourSource="locale"
    />
  );
}

