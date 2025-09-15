import React, { useState, useEffect, useRef } from 'react';
import {
  Modal,
  Pressable,
  Dimensions,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
} from 'react-native';
import { Text } from '@/components/common/Text/Text';
import { Box } from '@/components/common/Layout/Box';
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
}: DateTimePickerModalProps) {
  const { width } = Dimensions.get('window');
  const [selectedDate, setSelectedDate] = useState<Date>(
    initialDateTime || new Date(),
  );
  const [selectedHour, setSelectedHour] = useState<number>(
    initialDateTime?.getHours() || new Date().getHours(),
  );
  const [selectedMinute, setSelectedMinute] = useState<number>(
    initialDateTime?.getMinutes() || new Date().getMinutes(),
  );
  const [selectedPeriod, setSelectedPeriod] = useState<'AM' | 'PM'>(
    (initialDateTime?.getHours() || new Date().getHours()) >= 12 ? 'PM' : 'AM',
  );

  const [dateScrollY, setDateScrollY] = useState(0);
  const [hourScrollY, setHourScrollY] = useState(0);
  const [minuteScrollY, setMinuteScrollY] = useState(0);
  const [periodScrollY, setPeriodScrollY] = useState(0);

  const dateScrollRef = useRef<ScrollView>(null);
  const hourScrollRef = useRef<ScrollView>(null);
  const minuteScrollRef = useRef<ScrollView>(null);
  const periodScrollRef = useRef<ScrollView>(null);

  const getSelectedIndexFromScroll = (
    scrollY: number,
    itemHeight: number = 40,
  ) => {
    return Math.round(scrollY / itemHeight);
  };

  const calculateFontSize = (
    itemIndex: number,
    scrollY: number,
    itemHeight: number = 40,
  ) => {
    const centerIndex = scrollY / itemHeight;
    const distance = Math.abs(itemIndex - centerIndex);

    const maxFontSize = 24;
    const minFontSize = 12;

    if (distance <= 0.5) {
      return maxFontSize;
    } else if (distance <= 1.5) {
      const ratio = (distance - 0.5) / 1.0;
      return maxFontSize - (maxFontSize - 16) * ratio;
    } else if (distance <= 2.5) {
      const ratio = (distance - 1.5) / 1.0;
      return 16 - (16 - 14) * ratio;
    } else if (distance <= 3.5) {
      const ratio = (distance - 2.5) / 1.0;
      return 14 - (14 - minFontSize) * ratio;
    } else {
      return minFontSize;
    }
  };

  const calculateOpacity = (
    itemIndex: number,
    scrollY: number,
    itemHeight: number = 40,
  ) => {
    const centerIndex = scrollY / itemHeight;
    const distance = Math.abs(itemIndex - centerIndex);

    if (distance <= 0.5) {
      return 1.0;
    } else if (distance <= 1.5) {
      const ratio = (distance - 0.5) / 1.0;
      return 1.0 - ratio * 0.2;
    } else if (distance <= 2.5) {
      const ratio = (distance - 1.5) / 1.0;
      return 0.8 - ratio * 0.25;
    } else if (distance <= 3.5) {
      const ratio = (distance - 2.5) / 1.0;
      return 0.55 - ratio * 0.25;
    } else {
      return 0.3;
    }
  };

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
        label: isToday
          ? 'Today'
          : `${date.toLocaleDateString('en-US', { weekday: 'short' })} ${date.toLocaleDateString('en-US', { month: 'short' })} ${date.getDate()}`,
        isSelected,
      });
    }
    return dates;
  };

  const generateHourOptions = (): PickerItem[] => {
    const hours: PickerItem[] = [];
    for (let i = 1; i <= 12; i++) {
      const hour12 = i;
      const currentSelectedIndex = getSelectedIndexFromScroll(hourScrollY);
      const isSelected = i - 1 === currentSelectedIndex;
      hours.push({
        value: hour12.toString(),
        label: hour12.toString(),
        isSelected,
      });
    }
    return hours;
  };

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

    let newHour = selectedHour;
    if (period === 'AM' && selectedHour >= 12) {
      newHour = selectedHour - 12;
    } else if (period === 'PM' && selectedHour < 12) {
      newHour = selectedHour + 12;
    }
    setSelectedHour(newHour);
  };

  useEffect(() => {
    const selectedDateIndex = getSelectedIndexFromScroll(dateScrollY);
    if (selectedDateIndex >= 0 && selectedDateIndex < 7) {
      const today = new Date();
      const newDate = new Date(today);
      newDate.setDate(today.getDate() - 3 + selectedDateIndex);
      setSelectedDate(newDate);
    }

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

    const selectedMinuteIndex = getSelectedIndexFromScroll(minuteScrollY);
    if (selectedMinuteIndex >= 0 && selectedMinuteIndex < 60) {
      setSelectedMinute(selectedMinuteIndex);
    }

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

  const scrollToSelectedItem = (
    scrollRef: React.RefObject<ScrollView | null>,
    itemHeight: number,
    selectedIndex: number,
  ) => {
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
      const itemHeight = 40;

      const initialDateScrollY = 3 * itemHeight;
      const initialHourScrollY =
        ((selectedHour === 0
          ? 12
          : selectedHour > 12
            ? selectedHour - 12
            : selectedHour) -
          1) *
        itemHeight;
      const initialMinuteScrollY = selectedMinute * itemHeight;
      const initialPeriodScrollY =
        (selectedPeriod === 'AM' ? 0 : 1) * itemHeight;

      setDateScrollY(initialDateScrollY);
      setHourScrollY(initialHourScrollY);
      setMinuteScrollY(initialMinuteScrollY);
      setPeriodScrollY(initialPeriodScrollY);

      setTimeout(() => {
        scrollToSelectedItem(dateScrollRef, itemHeight, 3);
        scrollToSelectedItem(
          hourScrollRef,
          itemHeight,
          (selectedHour === 0
            ? 12
            : selectedHour > 12
              ? selectedHour - 12
              : selectedHour) - 1,
        );
        scrollToSelectedItem(minuteScrollRef, itemHeight, selectedMinute);
        scrollToSelectedItem(
          periodScrollRef,
          itemHeight,
          selectedPeriod === 'AM' ? 0 : 1,
        );
      }, 100);
    }
  }, [visible]);

  const renderPickerWheel = (
    items: PickerItem[],
    onSelect: (value: string) => void,
    scrollRef: React.RefObject<ScrollView | null>,
    onScroll: (event: any) => void,
    currentScrollY: number,
    containerStyle?: any,
    maxScrollY?: number,
  ) => (
    <Box style={[styles.pickerWheelContainer, containerStyle]}>
      {/* Selection indicator overlay */}
      <Box style={styles.selectionIndicator} />

      <ScrollView
        ref={scrollRef}
        style={styles.pickerWheel}
        showsVerticalScrollIndicator={false}
        snapToInterval={40}
        decelerationRate='fast'
        contentContainerStyle={styles.pickerContent}
        onScroll={onScroll}
        scrollEventThrottle={16}
        bounces={false}
        scrollEnabled={true}
        nestedScrollEnabled={true}
        directionalLockEnabled={true}
      >
        {items.map((item, index) => {
          const fontSize = calculateFontSize(index, currentScrollY);
          const opacity = calculateOpacity(index, currentScrollY);
          const isSelected = item.isSelected;

          return (
            <TouchableOpacity
              key={index}
              style={[
                styles.pickerItem,
                isSelected && styles.selectedPickerItem,
              ]}
              onPress={() => onSelect(item.value)}
              activeOpacity={0.7}
              delayPressIn={200} // Add delay to allow scroll gestures
            >
              <Text
                style={[
                  styles.pickerItemText,
                  {
                    fontSize: fontSize,
                    opacity: opacity,
                    fontWeight: isSelected ? 'bold' : 'normal',
                    color: isSelected ? colors.black : colors.greyscale[300],
                    fontFamily: isSelected ? 'Inter-Bold' : 'Inter-Regular',
                  },
                ]}
                numberOfLines={1}
                adjustsFontSizeToFit={true}
                minimumFontScale={0.8}
              >
                {item.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </Box>
  );

  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType='fade'
      onRequestClose={onClose}
    >
      <Pressable style={styles.overlay} onPress={onClose}>
        <Pressable
          style={[styles.modal, { width: width * 0.9 }]}
          onPress={e => e.stopPropagation()}
        >
          <Box style={styles.pickerContainer}>
            {/* Date Picker */}
            {renderPickerWheel(
              generateDateOptions(),
              handleDateSelect,
              dateScrollRef,
              event => {
                const scrollY = event.nativeEvent.contentOffset.y;

                const maxScrollY = 6 * 40;
                const clampedScrollY = Math.max(
                  0,
                  Math.min(scrollY, maxScrollY),
                );
                setDateScrollY(clampedScrollY);
              },
              dateScrollY,
              styles.datePickerContainer,
            )}

            {/* Hour Picker */}
            {renderPickerWheel(
              generateHourOptions(),
              handleHourSelect,
              hourScrollRef,
              event => {
                const scrollY = event.nativeEvent.contentOffset.y;
                const maxScrollY = 11 * 40;
                const clampedScrollY = Math.max(
                  0,
                  Math.min(scrollY, maxScrollY),
                );
                setHourScrollY(clampedScrollY);
              },
              hourScrollY,
              styles.timePickerContainer,
            )}

            {/* Minute Picker */}
            {renderPickerWheel(
              generateMinuteOptions(),
              handleMinuteSelect,
              minuteScrollRef,
              event => {
                const scrollY = event.nativeEvent.contentOffset.y;
                const maxScrollY = 59 * 40;
                const clampedScrollY = Math.max(
                  0,
                  Math.min(scrollY, maxScrollY),
                );
                setMinuteScrollY(clampedScrollY);
              },
              minuteScrollY,
              styles.timePickerContainer,
            )}

            {/* Period Picker */}
            {renderPickerWheel(
              generatePeriodOptions(),
              handlePeriodSelect,
              periodScrollRef,
              event => {
                const scrollY = event.nativeEvent.contentOffset.y;
                const maxScrollY = 1 * 40;
                const clampedScrollY = Math.max(
                  0,
                  Math.min(scrollY, maxScrollY),
                );
                setPeriodScrollY(clampedScrollY);
              },
              periodScrollY,
              styles.periodPickerContainer,
            )}
          </Box>

          {/* Action Buttons */}
          <Box style={styles.buttonContainer}>
            <TouchableOpacity style={styles.button} onPress={onClose}>
              <Text style={styles.cancelButtonText}>Cancel</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.button} onPress={handleConfirm}>
              <Text style={styles.confirmButtonText}>OK</Text>
            </TouchableOpacity>
          </Box>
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
    height: 280,
    position: 'relative',
  },
  datePickerContainer: {
    flex: 2.5,
    height: 280,
    position: 'relative',
  },
  timePickerContainer: {
    flex: 1,
    height: 280,
    position: 'relative',
  },
  periodPickerContainer: {
    flex: 0.8,
    height: 280,
    position: 'relative',
  },
  pickerWheel: {
    flex: 1,
    height: 280,
  },
  selectionIndicator: {
    position: 'absolute',
    top: 120,
    left: 4,
    right: 4,
    height: 40,
    backgroundColor: 'transparent',
    borderRadius: 8,
    zIndex: 1,
    pointerEvents: 'none', // Allow touch events to pass through
  },
  pickerContent: {
    paddingVertical: 120,
  },
  pickerItem: {
    height: 40,
    justifyContent: 'center',
    alignItems: 'flex-end',
    paddingHorizontal: 8,
    marginHorizontal: 4,
    borderRadius: 8,
  },
  selectedPickerItem: {},
  pickerItemText: {
    textAlign: 'right',
    fontFamily: 'Inter-Regular',
  },
  selectedPickerItemText: {},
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
