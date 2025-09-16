import React, { useState, useEffect, useRef } from 'react';
import {
  Modal,
  Pressable,
  Dimensions,
  TouchableOpacity,
  View,
  ScrollView,
} from 'react-native';
import { Calendar } from 'react-native-calendars';
import { useTheme } from '@react-navigation/native';
import { Text } from '@/components/common/Text/Text';
import { Box } from '@/components/common/Layout/Box';
import { FontSize } from '@/theme/fonts';
import { useTranslation } from 'react-i18next';
import { ChevronLeft } from '@/assets/icons/ChevronLeft';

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
  
  // Force re-render state
  const [forceRender, setForceRender] = useState(0);
  
  // Year picker state
  const [showYearPicker, setShowYearPicker] = useState(false);
  const scrollViewRef = useRef<ScrollView>(null);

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
    console.log('[DatePicker] navigateMonth called with direction:', direction);
    console.log('[DatePicker] current currentDate:', currentDate);
    
    const current = new Date(currentDate + 'T00:00:00'); // Thêm time để tránh timezone issues
    const year = current.getFullYear();
    const month = current.getMonth();
    
    console.log('[DatePicker] current year:', year, 'month:', month);
    
    let newYear = year;
    let newMonth = month;
    
    if (direction === 'next') {
      newMonth = month + 1;
      if (newMonth > 11) {
        newMonth = 0;
        newYear = year + 1;
      }
    } else if (direction === 'prev') {
      newMonth = month - 1;
      if (newMonth < 0) {
        newMonth = 11;
        newYear = year - 1;
      }
    }
    
    console.log('[DatePicker] new year:', newYear, 'new month:', newMonth);
    
    // Tạo ngày đầu tháng mới để tránh lỗi khi tháng cũ có nhiều ngày hơn tháng mới
    const newDate = new Date(newYear, newMonth, 1);
    const newDateString = newDate.toISOString().split('T')[0];
    
    console.log('[DatePicker] newDate object:', newDate);
    console.log('[DatePicker] newDate.toISOString():', newDate.toISOString());
    console.log('[DatePicker] setting new currentDate to:', newDateString);
    
    // Đảm bảo format đúng YYYY-MM-DD
    const formattedDate = `${newYear}-${String(newMonth + 1).padStart(2, '0')}-01`;
    console.log('[DatePicker] formatted date:', formattedDate);
    
    setCurrentDate(formattedDate);
    setForceRender(prev => prev + 1); // Force re-render
  };

  const getCurrentMonthYear = () => {
    const date = new Date(currentDate);
    return date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
  };

  const handleYearSelect = (year: number) => {
    setShowYearPicker(false);
    const current = new Date(currentDate);
    const newDate = new Date(year, current.getMonth(), 1);
    setCurrentDate(newDate.toISOString().split('T')[0]);
    setForceRender(prev => prev + 1);
  };

  const getCurrentYear = () => {
    return new Date(currentDate).getFullYear();
  };

  const generateYears = () => {
    const currentYear = new Date().getFullYear();
    const years = [];
    // Chỉ từ năm hiện tại trở về trước
    for (let year = currentYear; year >= currentYear - 100; year--) {
      years.push(year);
    }
    return years;
  };

  const scrollToCurrentYear = (scrollViewRef: any) => {
    // Vì năm hiện tại luôn ở đầu danh sách, scroll về top
    if (scrollViewRef) {
      setTimeout(() => {
        scrollViewRef.scrollTo({
          y: 0, // Năm hiện tại ở đầu danh sách
          animated: true,
        });
      }, 100);
    }
  };

  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType='fade'
      onRequestClose={onClose}
    >
      <Pressable 
        style={{
          flex: 1,
          backgroundColor: colors.overlay,
          justifyContent: 'center',
          alignItems: 'center',
          paddingHorizontal: 20,
        }} 
        onPress={onClose}
      >
        <Pressable
          style={{
            backgroundColor: colors.card,
            borderRadius: 16,
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.1,
            shadowRadius: 10,
            elevation: 8,
            overflow: 'hidden',
            width: width * 0.9, 
            maxWidth: 360,
          }}
          onPress={e => e.stopPropagation()}
        >
          {/* Custom Header */}
          <Box
            flexDirection='row'
            justifyContent='space-between'
            alignItems='center'
            backgroundColor={colors.background}
            borderRadius={8}
            paddingTop={16}
            paddingY={12}
            marginX={16}
            marginBottom={8}  
            zIndex={1}            
          >
            <TouchableOpacity 
              onPress={() => {
                setShowYearPicker(true);
                // Scroll to current year after modal opens
                setTimeout(() => {
                  scrollToCurrentYear(scrollViewRef.current);
                }, 300);
              }}
              style={{ flexDirection: 'row', alignItems: 'center' }}
            >
              <Text 
                style={{
                  fontSize: FontSize.EXTRA_LARGE,
                  fontWeight: 'bold',
                  color: colors.text,
                  marginRight: 8,
                }}
              >
                {getCurrentMonthYear()}
              </Text>
              <ChevronLeft 
                size={16} 
                color={colors.text} 
                style={{ transform: [{ rotate: '180deg' }] }} 
              />
            </TouchableOpacity>
            <Box flexDirection='row' alignItems='center' gap={16}>
              <TouchableOpacity 
                onPress={() => navigateMonth('prev')}
                style={{ padding: 4 }}
              >
                <ChevronLeft size={20} color={colors.text} />
              </TouchableOpacity>
              <TouchableOpacity 
                onPress={() => navigateMonth('next')}
                style={{ padding: 4 }}
              >
                <ChevronLeft 
                  size={20} 
                  color={colors.text} 
                  style={{ transform: [{ rotate: '180deg' }] }} 
                />
              </TouchableOpacity>
            </Box>
          </Box>
          
          {/* Custom Day Header - Uppercase */}
          <Box
              flexDirection='row'
              justifyContent='space-around'
              alignItems='center'
              paddingY={8}
              // paddingX={16}
              backgroundColor={colors.background}
              zIndex={1}
          >
            {['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'].map((day, index) => (
              <Text 
                key={index}
                style={{
                  fontSize: 13,
                  color: colors.textSecondary,
                  fontWeight: '500',
                  textAlign: 'center',
                  flex: 1,
                  textTransform: 'uppercase',
                }}
              >
                {day}
              </Text>
            ))}
          </Box>
          
          <Calendar
            key={`${currentDate}-${forceRender}`} // Force re-render khi currentDate thay đổi
            current={currentDate}
            onDayPress={handleDayPress}
            onMonthChange={(month: any) => {
              console.log('[DatePicker] Month changed to:', month.dateString);
              // Chỉ cập nhật nếu tháng thực sự thay đổi
              if (month.dateString !== currentDate) {
                setCurrentDate(month.dateString);
              }
            }}
            markedDates={
              selectedDate
                ? {
                    [selectedDate]: {
                      selected: true,
                      selectedColor: colors.primary,
                      selectedTextColor: colors.onPrimary,
                    },
                  }
                : {}
            }
            maxDate={maxDate || today}
            firstDay={0} // 0 = Sunday, đúng với ảnh
            enableSwipeMonths={false} // Tắt swipe để dùng custom navigation
            disableMonthChange={false} // Cho phép month change để có thể nhảy đến tháng đúng
            style={{
              borderRadius: 16,
              // paddingTop: -32,
              height: 310,
              marginTop: -24,
            }}
            // Theme inline
            theme={{
              backgroundColor: colors.background,
              calendarBackground: colors.background,
              textSectionTitleColor: colors.textSecondary,
              selectedDayBackgroundColor: colors.primary,
              selectedDayTextColor: colors.onPrimary,
              todayTextColor: colors.text,
              dayTextColor: colors.text,
              textDisabledColor: colors.textTertiary,
              dotColor: colors.primary,
              selectedDotColor: colors.onPrimary,
              arrowColor: 'transparent',
              disabledArrowColor: 'transparent',
              monthTextColor: 'transparent',
              indicatorColor: colors.primary,
              textDayFontSize: 17,
              textMonthFontSize: 1,
              textDayHeaderFontSize: 13,
            }}
            hideArrows={true}
            hideExtraDays={true}
            hideDayNames={true}
            
          />
        </Pressable>
      </Pressable>
      
      {/* Year Picker Modal */}
      {showYearPicker && (
        <Modal
          visible={showYearPicker}
          transparent={true}
          animationType="fade"
          onRequestClose={() => setShowYearPicker(false)}
        >
          <Pressable 
            style={{
              flex: 1,
              backgroundColor: 'rgba(0, 0, 0, 0.5)',
              justifyContent: 'center',
              alignItems: 'center',
            }}
            onPress={() => setShowYearPicker(false)}
          >
            <Pressable
              style={{
                backgroundColor: colors.card,
                borderRadius: 16,
                padding: 20,
                width: width * 0.8,
                maxHeight: 400,
              }}
              onPress={e => e.stopPropagation()}
            >
              <Text 
                style={{
                  fontSize: 18,
                  fontWeight: 'bold',
                  color: colors.text,
                  textAlign: 'center',
                  marginBottom: 16,
                }}
              >
                Select Year
              </Text>
              <ScrollView 
                ref={scrollViewRef}
                style={{ maxHeight: 300 }}
                showsVerticalScrollIndicator={true}
                onLayout={() => {
                  // Scroll to current year when ScrollView is ready
                  setTimeout(() => {
                    scrollToCurrentYear(scrollViewRef.current);
                  }, 100);
                }}
              >
                {generateYears().map((year) => (
                  <TouchableOpacity
                    key={year}
                    onPress={() => handleYearSelect(year)}
                    style={{
                      paddingVertical: 12,
                      paddingHorizontal: 16,
                      backgroundColor: year === getCurrentYear() ? colors.primary : 'transparent',
                      borderRadius: 8,
                      marginVertical: 2,
                    }}
                  >
                    <Text
                      style={{
                        fontSize: 16,
                        color: year === getCurrentYear() ? colors.onPrimary : colors.text,
                        textAlign: 'center',
                        fontWeight: year === getCurrentYear() ? 'bold' : 'normal',
                      }}
                    >
                      {year}
                    </Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </Pressable>
          </Pressable>
        </Modal>
      )}
    </Modal>
  );
}
