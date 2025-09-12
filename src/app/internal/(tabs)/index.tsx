import React, { useEffect, useState } from 'react';
import { Image, TouchableOpacity, Modal } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '@react-navigation/native';
import { format } from 'date-fns';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import GreetingHeader from '@/features/attendance/components/GreetingHeader';

const IndexScreen = () => {
  const { top } = useSafeAreaInsets();
  const { colors } = useTheme();
  const [now, setNow] = useState(new Date());
  const [isCheckedIn, setIsCheckedIn] = useState(false);
  const [showPopup, setShowPopup] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const handleCheckAction = () => {
    if (isCheckedIn) {
      // Nếu đã check-in, hiển thị popup khi check-out
      setShowPopup(true);
    } else {
      // Nếu chưa check-in, chuyển sang trạng thái check-in
      setIsCheckedIn(true);
    }
  };

  const handleContinueWorking = () => {
    setShowPopup(false);
  };

  const handleCheckOut = () => {
    setIsCheckedIn(false);
    setShowPopup(false);
  };

  return (
    <Box paddingTop={top + 16} paddingX={24}>
      <GreetingHeader title='Good Morning!' hashtag='#thaomy00' />
      <Box marginTop={24} alignItems='center'>
        <Box
          width={327}
          height={235}
          borderRadius={16}
          overflow='hidden'
          alignItems='center'
          justifyContent='center'
        >
          <Image source={require('@/assets/images/AttendanceBg1.png')} />
          <Box
            position='absolute'
            top={16}
            left={16}
            right={16}
            alignItems='center'
          >
            <Text fontWeight='bold' fontSize={40} color={colors.background}>
              {format(now, 'hh:mm a').toUpperCase()}
            </Text>
            <Text fontWeight='bold' fontSize={12} color={colors.background}>
              {format(now, 'EEEE, MMMM-dd, yyyy')}
            </Text>
          </Box>
        </Box>
        <Box
          width={327}
          height={283}
          borderRadius={24}
          overflow='hidden'
          marginTop={33}
        >
          <Image
            source={require('@/assets/images/AttendanceBg3.png')}
            resizeMode='cover'
          />
          <Box
            position='absolute'
            top={35}
            left={16}
            right={16}
            flexDirection='row'
            alignItems='center'
            justifyContent='space-between'
          >
            <Text fontSize={16} fontWeight='light' color={colors.text}>
              From
            </Text>
            <Text fontSize={16} fontWeight='light' color={colors.text}>
              To
            </Text>
          </Box>
        </Box>
        <Box
          width={206}
          height={206}
          position='absolute'
          top={142}
          alignItems='center'
        >
          <TouchableOpacity onPress={handleCheckAction}>
            <Image
              source={
                isCheckedIn
                  ? require('@/assets/images/Checkout.png')
                  : require('@/assets/images/Checkin.png')
              }
              resizeMode='cover'
            />
            <Box position='absolute' bottom={40} alignItems='center'></Box>
          </TouchableOpacity>
        </Box>
      </Box>

      <Modal visible={showPopup} transparent={true} animationType='fade'>
        <Box
          flex={1}
          backgroundColor='rgba(0,0,0,0.5)'
          alignItems='center'
          justifyContent='center'
        >
          <Box
            width='100%'
            maxWidth={350}
            borderRadius={20}
            paddingX={24}
            paddingY={32}
            alignItems='center'
            backgroundColor={colors.background}
          >
            <Box
              width={80}
              height={80}
              alignItems='center'
              justifyContent='center'
              marginBottom={24}
            >
              <Image
                source={require('@/assets/images/Alert.png')}
                resizeMode='cover'
              />
            </Box>
            <Box mt={15}>
              <Text fontSize={16} fontWeight='bold' color={colors.text}>
                Today's work time:
                <Text fontSize={17} fontWeight='bold' color='#FF8C42'>
                  {' '}
                  5h 42m
                </Text>
              </Text>
            </Box>
            <Text fontSize={12} color={colors.textSecondary} align='center'>
              This is less than the standard 8 hours.{'\n'}Do you still want to
              check out now?
            </Text>

            {/* Buttons */}
            <Box width='100%' gap={12}>
              <TouchableOpacity
                onPress={handleContinueWorking}
                activeOpacity={0.8}
              >
                <Box
                  width='100%'
                  height={48}
                  borderRadius={100}
                  alignItems='center'
                  justifyContent='center'
                  backgroundColor={colors.primary}
                  mt={24}
                  mb={8}
                >
                  <Text fontSize={16} fontWeight='medium' color='white'>
                    Continue working
                  </Text>
                </Box>
              </TouchableOpacity>

              <TouchableOpacity onPress={handleCheckOut} activeOpacity={0.8}>
                <Box
                  width='100%'
                  height={48}
                  borderRadius={24}
                  alignItems='center'
                  justifyContent='center'
                >
                  <Text fontSize={16} fontWeight='medium' color={colors.text}>
                    Check out anyway
                  </Text>
                </Box>
              </TouchableOpacity>
            </Box>
          </Box>
        </Box>
      </Modal>
    </Box>
  );
};

export default IndexScreen;
