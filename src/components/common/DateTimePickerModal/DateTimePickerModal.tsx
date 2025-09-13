import React, { useState, useEffect, useRef } from 'react';
import {
  Modal,
  Pressable,
  Dimensions,
  TouchableOpacity,
  View,
  ScrollView,
  StyleSheet,
} from 'react-native';
import { useTheme } from '@react-navigation/native';
import { Text } from '@/components/common/Text/Text';
import { Box } from '@/components/common/Layout/Box';
import { FontSize } from '@/theme/fonts';
import { colors } from '@/theme/colors';

export interface DateTimePickerModalProps {
  visible: boolean;
  onClose: () => void;
  onConfirm: (dateTime: Date) => void;
  initialDateTime?: Date;
  maxDate?: Date;
  minDate?: Date;
}

interface PickerItem {
  value: string;
  label: string;
  isSelected?: boolean;
}

export function DateTimePickerModal({
  visible,
  onClose,
  onConfirm,
  initialDateTime,
  maxDate,
  minDate,
}: DateTimePickerModalProps) {
  const { width } = Dimensions.get('window');
  const [selectedDate, setSelectedDate] = useState<Date>(initialDateTime || new Date());
  const [selectedHour, setSelectedHour] = useState<number>(initialDateTime?.getHours() || new Date().getHours());
  const [selectedMinute, setSelectedMinute] = useState<number>(initialDateTime?.getMinutes() || new Date().getMinutes());
  const [selectedPeriod, setSelectedPeriod] = useState<'AM' | 'PM'>(
    (initialDateTime?.getHours() || new Date().getHours()) >= 12 ? 'PM' : 'AM'
  );

  const dateScrollRef = useRef<ScrollView>(null);
  const hourScrollRef = useRef<ScrollView>(null);
  const minuteScrollRef = useRef<ScrollView>(null);
  const periodScrollRef = useRef<ScrollView>(null);

  // Generate date options (7 days around selected date)
  const generateDateOptions = (): PickerItem[] => {
    const dates: PickerItem[] = [];
    const today = new Date();
    const startDate = new Date(selectedDate);
    startDate.setDate(startDate.getDate() - 3);

    for (let i = 0; i < 7; i++) {
      const date = new Date(startDate);
      date.setDate(startDate.getDate() + i);
      
      const isToday = date.toDateString() === today.toDateString();
      const isSelected = date.toDateString() === selectedDate.toDateString();
      
      dates.push({
        value: date.toISOString(),
        label: isToday ? 'Today' : `${date.toLocaleDateString('en-US', { weekday: 'short' })} ${date.toLocaleDateString('en-US', { month: 'short' })} ${date.getDate()}`,
        isSelected,
      });
    }
    return dates;
  };

  // Generate hour options (1-12)
  const generateHourOptions = (): PickerItem[] => {
    const hours: PickerItem[] = [];
    for (let i = 1; i <= 12; i++) {
      const hour12 = i;
      const isSelected = hour12 === (selectedHour === 0 ? 12 : selectedHour > 12 ? selectedHour - 12 : selectedHour);
      hours.push({
        value: hour12.toString(),
        label: hour12.toString(),
        isSelected,
      });
    }
    return hours;
  };

  // Generate minute options (0-59)
  const generateMinuteOptions = (): PickerItem[] => {
    const minutes: PickerItem[] = [];
    for (let i = 0; i < 60; i++) {
      const isSelected = i === selectedMinute;
      minutes.push({
        value: i.toString(),
        label: i.toString().padStart(2, '0'),
        isSelected,
      });
    }
    return minutes;
  };

  // Generate period options (AM/PM)
  const generatePeriodOptions = (): PickerItem[] => {
    return [
      { value: 'AM', label: 'AM', isSelected: selectedPeriod === 'AM' },
      { value: 'PM', label: 'PM', isSelected: selectedPeriod === 'PM' },
    ];
  };

  const handleDateSelect = (dateString: string) => {
    setSelectedDate(new Date(dateString));
  };

  const handleHourSelect = (hourString: string) => {
    const hour12 = parseInt(hourString);
    let hour24 = hour12;
    
    if (selectedPeriod === 'AM' && hour12 === 12) {
      hour24 = 0;
    } else if (selectedPeriod === 'PM' && hour12 !== 12) {
      hour24 = hour12 + 12;
    }
    
    setSelectedHour(hour24);
  };

  const handleMinuteSelect = (minuteString: string) => {
    setSelectedMinute(parseInt(minuteString));
  };

  const handlePeriodSelect = (periodString: string) => {
    const period = periodString as 'AM' | 'PM';
    setSelectedPeriod(period);
    
    // Adjust hour when period changes
    let newHour = selectedHour;
    if (period === 'AM' && selectedHour >= 12) {
      newHour = selectedHour - 12;
    } else if (period === 'PM' && selectedHour < 12) {
      newHour = selectedHour + 12;
    }
    setSelectedHour(newHour);
  };

  const handleConfirm = () => {
    const finalDate = new Date(selectedDate);
    finalDate.setHours(selectedHour, selectedMinute, 0, 0);
    onConfirm(finalDate);
    onClose();
  };

  const scrollToSelectedItem = (scrollRef: React.RefObject<ScrollView | null>, itemHeight: number, selectedIndex: number) => {
    if (scrollRef.current) {
      setTimeout(() => {
        scrollRef.current?.scrollTo({
          y: selectedIndex * itemHeight,
          animated: true,
        });
      }, 100);
    }
  };

  useEffect(() => {
    if (visible) {
      // Scroll to selected items when modal opens
      const itemHeight = 40;
      
      // Find selected indices
      const dateOptions = generateDateOptions();
      const hourOptions = generateHourOptions();
      const minuteOptions = generateMinuteOptions();
      const periodOptions = generatePeriodOptions();
      
      const selectedDateIndex = dateOptions.findIndex(item => item.isSelected);
      const selectedHourIndex = hourOptions.findIndex(item => item.isSelected);
      const selectedMinuteIndex = minuteOptions.findIndex(item => item.isSelected);
      const selectedPeriodIndex = periodOptions.findIndex(item => item.isSelected);
      
      if (selectedDateIndex >= 0) scrollToSelectedItem(dateScrollRef, itemHeight, selectedDateIndex);
      if (selectedHourIndex >= 0) scrollToSelectedItem(hourScrollRef, itemHeight, selectedHourIndex);
      if (selectedMinuteIndex >= 0) scrollToSelectedItem(minuteScrollRef, itemHeight, selectedMinuteIndex);
      if (selectedPeriodIndex >= 0) scrollToSelectedItem(periodScrollRef, itemHeight, selectedPeriodIndex);
    }
  }, [visible]);

  const renderPickerWheel = (
    items: PickerItem[],
    onSelect: (value: string) => void,
    scrollRef: React.RefObject<ScrollView | null>
  ) => (
    <View style={styles.pickerWheelContainer}>
      {/* Selection indicator overlay */}
      <View style={styles.selectionIndicator} />
      
      <ScrollView
        ref={scrollRef}
        style={styles.pickerWheel}
        showsVerticalScrollIndicator={false}
        snapToInterval={40}
        decelerationRate="fast"
        contentContainerStyle={styles.pickerContent}
      >
        {items.map((item, index) => (
          <TouchableOpacity
            key={index}
            style={[
              styles.pickerItem,
              item.isSelected && styles.selectedPickerItem,
            ]}
            onPress={() => onSelect(item.value)}
          >
            <Text
              style={[
                styles.pickerItemText,
                item.isSelected && styles.selectedPickerItemText,
              ]}
            >
              {item.label}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );

  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="fade"
      onRequestClose={onClose}
    >
      <Pressable 
        style={styles.overlay}
        onPress={onClose}
      >
        <Pressable
          style={[styles.modal, { width: width * 0.9 }]}
          onPress={e => e.stopPropagation()}
        >
          <View style={styles.pickerContainer}>
            {/* Date Picker */}
            {renderPickerWheel(generateDateOptions(), handleDateSelect, dateScrollRef)}
            
            {/* Hour Picker */}
            {renderPickerWheel(generateHourOptions(), handleHourSelect, hourScrollRef)}
            
            {/* Minute Picker */}
            {renderPickerWheel(generateMinuteOptions(), handleMinuteSelect, minuteScrollRef)}
            
            {/* Period Picker */}
            {renderPickerWheel(generatePeriodOptions(), handlePeriodSelect, periodScrollRef)}
          </View>
          
          {/* Action Buttons */}
          <View style={styles.buttonContainer}>
            <TouchableOpacity
              style={styles.button}
              onPress={onClose}
            >
              <Text style={styles.cancelButtonText}>Cancel</Text>
            </TouchableOpacity>
            
            <TouchableOpacity
              style={styles.button}
              onPress={handleConfirm}
            >
              <Text style={styles.confirmButtonText}>OK</Text>
            </TouchableOpacity>
          </View>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  modal: {
    backgroundColor: colors.white,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 8,
    overflow: 'hidden',
    maxWidth: 360,
  },
  pickerContainer: {
    flexDirection: 'row',
    paddingVertical: 20,
    paddingHorizontal: 16,
    position: 'relative',
  },
  pickerWheelContainer: {
    flex: 1,
    height: 200,
    position: 'relative',
  },
  pickerWheel: {
    flex: 1,
    height: 200,
  },
  selectionIndicator: {
    position: 'absolute',
    top: 80, // Center of the picker (200/2 - 40/2)
    left: 0,
    right: 0,
    height: 40,
    backgroundColor: 'rgba(0, 0, 0, 0.05)',
    borderRadius: 8,
    zIndex: 1,
  },
  pickerContent: {
    paddingVertical: 80, // Add padding to center items
  },
  pickerItem: {
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 4,
  },
  selectedPickerItem: {
    // Selected item styling is handled by text color
  },
  pickerItemText: {
    fontSize: 16,
    color: colors.greyscale[200],
    textAlign: 'center',
    fontFamily: 'Inter-Regular',
  },
  selectedPickerItemText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.black,
    fontFamily: 'Inter-Bold',
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderTopWidth: 1,
    borderTopColor: colors.greyscale[50],
  },
  button: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
  },
  cancelButtonText: {
    fontSize: 16,
    color: colors.orange[1],
    fontWeight: '500',
    fontFamily: 'Inter-Medium',
  },
  confirmButtonText: {
    fontSize: 16,
    color: colors.orange[1],
    fontWeight: '500',
    fontFamily: 'Inter-Medium',
  },
});
