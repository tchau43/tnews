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

  // Track scroll positions for each picker
  const [dateScrollY, setDateScrollY] = useState(0);
  const [hourScrollY, setHourScrollY] = useState(0);
  const [minuteScrollY, setMinuteScrollY] = useState(0);
  const [periodScrollY, setPeriodScrollY] = useState(0);

  const dateScrollRef = useRef<ScrollView>(null);
  const hourScrollRef = useRef<ScrollView>(null);
  const minuteScrollRef = useRef<ScrollView>(null);
  const periodScrollRef = useRef<ScrollView>(null);

  // Calculate which item is currently selected based on scroll position
  const getSelectedIndexFromScroll = (scrollY: number, itemHeight: number = 40) => {
    return Math.round(scrollY / itemHeight);
  };

  // Generate date options (7 days around today)
  const generateDateOptions = (): PickerItem[] => {
    const dates: PickerItem[] = [];
    const today = new Date();
    
    for (let i = 0; i < 7; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() - 3 + i);
      
      const isToday = date.toDateString() === today.toDateString();
      const currentSelectedIndex = getSelectedIndexFromScroll(dateScrollY);
      const isSelected = i === currentSelectedIndex;
      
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
      const currentSelectedIndex = getSelectedIndexFromScroll(hourScrollY);
      const isSelected = (i - 1) === currentSelectedIndex;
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
      const currentSelectedIndex = getSelectedIndexFromScroll(minuteScrollY);
      const isSelected = i === currentSelectedIndex;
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
    const currentSelectedIndex = getSelectedIndexFromScroll(periodScrollY);
    return [
      { value: 'AM', label: 'AM', isSelected: 0 === currentSelectedIndex },
      { value: 'PM', label: 'PM', isSelected: 1 === currentSelectedIndex },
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

  // Update selected values based on scroll positions
  useEffect(() => {
    // Update date
    const selectedDateIndex = getSelectedIndexFromScroll(dateScrollY);
    if (selectedDateIndex >= 0 && selectedDateIndex < 7) {
      const today = new Date();
      const newDate = new Date(today);
      newDate.setDate(today.getDate() - 3 + selectedDateIndex);
      setSelectedDate(newDate);
    }

    // Update hour
    const selectedHourIndex = getSelectedIndexFromScroll(hourScrollY);
    if (selectedHourIndex >= 0 && selectedHourIndex < 12) {
      const hour12 = selectedHourIndex + 1;
      let hour24 = hour12;
      if (selectedPeriod === 'AM' && hour12 === 12) {
        hour24 = 0;
      } else if (selectedPeriod === 'PM' && hour12 !== 12) {
        hour24 = hour12 + 12;
      }
      setSelectedHour(hour24);
    }

    // Update minute
    const selectedMinuteIndex = getSelectedIndexFromScroll(minuteScrollY);
    if (selectedMinuteIndex >= 0 && selectedMinuteIndex < 60) {
      setSelectedMinute(selectedMinuteIndex);
    }

    // Update period
    const selectedPeriodIndex = getSelectedIndexFromScroll(periodScrollY);
    if (selectedPeriodIndex >= 0 && selectedPeriodIndex < 2) {
      setSelectedPeriod(selectedPeriodIndex === 0 ? 'AM' : 'PM');
    }
  }, [dateScrollY, hourScrollY, minuteScrollY, periodScrollY, selectedPeriod]);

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
      // Initialize scroll positions based on current selected values
      const itemHeight = 40;
      
      // Calculate initial scroll positions
      const initialDateScrollY = 3 * itemHeight; // Center position (Today is at index 3)
      const initialHourScrollY = ((selectedHour === 0 ? 12 : selectedHour > 12 ? selectedHour - 12 : selectedHour) - 1) * itemHeight;
      const initialMinuteScrollY = selectedMinute * itemHeight;
      const initialPeriodScrollY = (selectedPeriod === 'AM' ? 0 : 1) * itemHeight;
      
      // Set scroll positions
      setDateScrollY(initialDateScrollY);
      setHourScrollY(initialHourScrollY);
      setMinuteScrollY(initialMinuteScrollY);
      setPeriodScrollY(initialPeriodScrollY);
      
      // Scroll to selected items when modal opens
      setTimeout(() => {
        scrollToSelectedItem(dateScrollRef, itemHeight, 3); // Today is at index 3
        scrollToSelectedItem(hourScrollRef, itemHeight, (selectedHour === 0 ? 12 : selectedHour > 12 ? selectedHour - 12 : selectedHour) - 1);
        scrollToSelectedItem(minuteScrollRef, itemHeight, selectedMinute);
        scrollToSelectedItem(periodScrollRef, itemHeight, selectedPeriod === 'AM' ? 0 : 1);
      }, 100);
    }
  }, [visible]);

  const renderPickerWheel = (
    items: PickerItem[],
    onSelect: (value: string) => void,
    scrollRef: React.RefObject<ScrollView | null>,
    onScroll: (event: any) => void,
    maxScrollY?: number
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
        onScroll={onScroll}
        scrollEventThrottle={16}
        bounces={false}
        scrollEnabled={true}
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
            {renderPickerWheel(
              generateDateOptions(), 
              handleDateSelect, 
              dateScrollRef,
              (event) => {
                const scrollY = event.nativeEvent.contentOffset.y;
                // Giới hạn scroll range cho date picker (chỉ 7 items)
                const maxScrollY = 6 * 40; // 6 * itemHeight (vì index 0-6)
                const clampedScrollY = Math.max(0, Math.min(scrollY, maxScrollY));
                setDateScrollY(clampedScrollY);
              }
            )}
            
            {/* Hour Picker */}
            {renderPickerWheel(
              generateHourOptions(), 
              handleHourSelect, 
              hourScrollRef,
              (event) => {
                const scrollY = event.nativeEvent.contentOffset.y;
                const maxScrollY = 11 * 40; // 11 * itemHeight (vì index 0-11)
                const clampedScrollY = Math.max(0, Math.min(scrollY, maxScrollY));
                setHourScrollY(clampedScrollY);
              }
            )}
            
            {/* Minute Picker */}
            {renderPickerWheel(
              generateMinuteOptions(), 
              handleMinuteSelect, 
              minuteScrollRef,
              (event) => {
                const scrollY = event.nativeEvent.contentOffset.y;
                const maxScrollY = 59 * 40; // 59 * itemHeight (vì index 0-59)
                const clampedScrollY = Math.max(0, Math.min(scrollY, maxScrollY));
                setMinuteScrollY(clampedScrollY);
              }
            )}
            
            {/* Period Picker */}
            {renderPickerWheel(
              generatePeriodOptions(), 
              handlePeriodSelect, 
              periodScrollRef,
              (event) => {
                const scrollY = event.nativeEvent.contentOffset.y;
                const maxScrollY = 1 * 40; // 1 * itemHeight (vì index 0-1)
                const clampedScrollY = Math.max(0, Math.min(scrollY, maxScrollY));
                setPeriodScrollY(clampedScrollY);
              }
            )}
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
    left: 4,
    right: 4,
    height: 40,
    backgroundColor: 'rgba(0, 0, 0, 0.06)',
    borderRadius: 8,
    zIndex: 1,
    borderWidth: 1,
    borderColor: 'rgba(0, 0, 0, 0.08)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  pickerContent: {
    paddingVertical: 80, // Add padding to center items
  },
  pickerItem: {
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 4,
    marginHorizontal: 4,
    borderRadius: 8,
  },
  selectedPickerItem: {
    backgroundColor: 'rgba(0, 0, 0, 0.08)',
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 1,
  },
  pickerItemText: {
    fontSize: 16,
    color: colors.greyscale[300],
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
