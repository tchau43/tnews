import React from 'react';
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
      title="Select Date & Time"
      confirmText="OK"
      cancelText="Cancel"
      locale="en"
      is24hourSource="locale"
    />
  );
}

