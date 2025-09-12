import React, { useState, useEffect } from 'react';
import {
  Modal,
  Pressable,
  Dimensions,
  View,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { Calendar } from 'react-native-calendars';
import { useTheme } from '@react-navigation/native';
import { Text } from '@/components/common/Text/Text';
import { FontSize } from '@/theme/fonts';
import { useTranslation } from 'react-i18next';

export interface DatePickerModalProps {
  visible: boolean;
  onClose: () => void;
  selectedDate?: string;
  onDateSelect: (date: string) => void;
  maxDate?: string; // YYYY-MM-DD format
}

export function DatePickerModal({
  visible,
  onClose,
  selectedDate,
  onDateSelect,
  maxDate,
}: DatePickerModalProps) {
  const { colors } = useTheme();
  const { t } = useTranslation('personalData');
  const { width } = Dimensions.get('window');
  // Initialize với selectedDate nếu có, không thì dùng ngày hiện tại
  const [currentDate, setCurrentDate] = useState(() => {
    if (selectedDate) {
      return selectedDate;
    }
    return new Date().toISOString().split('T')[0];
  });

  const today = new Date().toISOString().split('T')[0];

  // Update currentDate khi selectedDate thay đổi (khi modal mở)
  useEffect(() => {
    console.log(
      '[DatePickerModal] Effect triggered - visible:',
      visible,
      'selectedDate:',
      selectedDate,
    );
    if (visible) {
      if (selectedDate) {
        // Nếu có selectedDate, nhảy đến tháng/năm của ngày đó
        console.log(
          '[DatePickerModal] Setting currentDate to selectedDate:',
          selectedDate,
        );
        setCurrentDate(selectedDate);
      } else {
        // Nếu không có selectedDate, dùng ngày hiện tại
        const today = new Date().toISOString().split('T')[0];
        console.log('[DatePickerModal] Setting currentDate to today:', today);
        setCurrentDate(today);
      }
    }
  }, [selectedDate, visible]);

  const handleDayPress = (day: any) => {
    onDateSelect(day.dateString);
    onClose();
  };

  const navigateMonth = (direction: 'prev' | 'next') => {
    const current = new Date(currentDate);
    if (direction === 'prev') {
      current.setMonth(current.getMonth() - 1);
    } else {
      current.setMonth(current.getMonth() + 1);
    }
    setCurrentDate(current.toISOString().split('T')[0]);
  };

  const getCurrentMonthYear = () => {
    const date = new Date(currentDate);
    return date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
  };

  // Theme giống hệt như trong ảnh
  const calendarTheme = {
    backgroundColor: '#FFFFFF',
    calendarBackground: '#FFFFFF',
    textSectionTitleColor: '#8E8E93', // Màu xám của SUN MON TUE...
    selectedDayBackgroundColor: '#00BCD4', // Màu cyan như trong ảnh
    selectedDayTextColor: '#FFFFFF',
    todayTextColor: '#000000', // Ngày hôm nay màu đen bình thường
    dayTextColor: '#000000',
    textDisabledColor: '#C7C7CC',
    dotColor: '#00BCD4',
    selectedDotColor: '#FFFFFF',
    arrowColor: 'transparent', // Ẩn mũi tên mặc định
    disabledArrowColor: 'transparent',
    monthTextColor: 'transparent', // Ẩn title mặc định
    indicatorColor: '#00BCD4',
    textDayFontSize: 17,
    textMonthFontSize: 1, // Minimal size thay vì 0
    textDayHeaderFontSize: 13,
    // Ẩn month text bằng cách đặt height = 0
    'stylesheet.calendar.header': {
      monthText: {
        fontSize: 1,
        height: 0,
        opacity: 0,
      },
    },
  };

  const renderCustomHeader = () => {
    return (
      <View style={styles.headerContainer}>
        <Text style={styles.headerText}>{getCurrentMonthYear()}</Text>
        <View style={styles.arrowContainer}>
          <TouchableOpacity onPress={() => navigateMonth('prev')}>
            <Text style={styles.arrowText}>{'<'}</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => navigateMonth('next')}>
            <Text style={styles.arrowText}>{'>'}</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType='fade'
      onRequestClose={onClose}
    >
      <Pressable style={styles.overlay} onPress={onClose}>
        <Pressable
          style={[styles.container, { width: width * 0.9, maxWidth: 360 }]}
          onPress={e => e.stopPropagation()}
        >
          {renderCustomHeader()}
          <Calendar
            current={currentDate}
            onDayPress={handleDayPress}
            onMonthChange={(month: any) => {
              console.log('[DatePicker] Month changed to:', month.dateString);
              setCurrentDate(month.dateString);
            }}
            markedDates={
              selectedDate
                ? {
                    [selectedDate]: {
                      selected: true,
                      selectedColor: '#00BCD4',
                      selectedTextColor: '#FFFFFF',
                    },
                  }
                : {}
            }
            maxDate={maxDate || today}
            theme={calendarTheme}
            hideExtraDays={true}
            firstDay={0} // 0 = Sunday, đúng với ảnh
            enableSwipeMonths={false} // Tắt swipe để dùng custom navigation
            hideArrows={true} // Ẩn mũi tên mặc định
            disableMonthChange={false} // Cho phép month change để có thể nhảy đến tháng đúng
            style={{
              borderRadius: 16,
            }}
          />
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
  container: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 8,
    overflow: 'hidden', // Đảm bảo border radius hoạt động
  },
  headerContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 8,
    backgroundColor: '#FFFFFF',
  },
  headerText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#000000',
  },
  arrowContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  arrowText: {
    fontSize: 20,
    color: '#000000',
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
});
