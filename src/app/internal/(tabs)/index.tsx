import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Image, TouchableOpacity, Modal } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '@react-navigation/native';
import { format } from 'date-fns';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import GreetingHeader from '@/features/attendance/components/GreetingHeader';
import { useAuthStore } from '@/store/authStore';
import { formatHm, workedDurationExcludingLunch } from '@/utils/time';
import { useAttendanceStore } from '@/store/attendanceStore';
import { useTodayAttendance } from '@/features/attendance/hooks/useGetTodayAttendance';
import { useCheckAction } from '@/features/attendance/hooks/useCheckAction';
import type { CheckActionMode } from '@/features/attendance/hooks/useCheckAction';
import { useTranslation } from 'react-i18next';

const IndexScreen = () => {
  const { top } = useSafeAreaInsets();
  const { colors } = useTheme();
  const { user } = useAuthStore();
  const { t } = useTranslation('attendance');
  const [now, setNow] = useState(new Date());
  useTodayAttendance();
  const checkIn = useAttendanceStore(s => s.checkIn);
  const checkOut = useAttendanceStore(s => s.checkOut);
  const getNow = useCallback(() => new Date(), []);
  const checkActionOpts = useMemo(() => ({ getNow, manual: true }), [getNow]);
  const { onPress, isSubmitting, showPopup, setShowPopup, forceCheckout } =
    useCheckAction(checkActionOpts);

  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  const hour = now.getHours();
  const isEvening = hour >= 18;
  const isCheckedIn = !!checkIn;

  const workedMsNow = useMemo(
    () => (checkIn ? workedDurationExcludingLunch(checkIn, now) : 0),
    [checkIn, now],
  );

  const titleByTime = useMemo(() => {
    if (hour < 12) return t('goodMorning');
    if (hour < 18) return t('goodAfternoon');
    return t('goodEvening');
  }, [hour]);

  const fromHasValue = !!checkIn;
  const fromText = fromHasValue
    ? format(new Date(checkIn!), 'hh:mm a').toUpperCase()
    : t('inTime');

  const toHasValue = !!checkOut;
  const toDisplayText = toHasValue
    ? format(new Date(checkOut!), 'hh:mm a').toUpperCase()
    : t('outTime');
  const centerImageSource = isEvening
    ? require('@/assets/images/Checkout.png')
    : isCheckedIn
      ? require('@/assets/images/Checkout.png')
      : require('@/assets/images/Checkin.png');

  const centerMode: CheckActionMode = useMemo(() => {
    if (isEvening) {
      return isCheckedIn ? 'checkout' : 'checkin';
    }
    return isCheckedIn ? 'checkout' : 'checkin';
  }, [isEvening, isCheckedIn]);

  const pressHandler = useCallback(() => {
    onPress(centerMode);
  }, [onPress, centerMode]);

  return (
    <Box paddingTop={top + 16} paddingX={24}>
      <GreetingHeader title={titleByTime} hashtag={user?.name} />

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
            top={40}
            left={16}
            right={16}
            flexDirection='row'
            alignItems='center'
            justifyContent='space-between'
          >
            <Box alignItems='flex-start'>
              <Box mb={5}>
                <Text fontSize={12} color={colors.textSecondary}>
                  {t('from')}
                </Text>
              </Box>
              <Text
                fontSize={16}
                fontWeight='bold'
                color={fromHasValue ? colors.text : colors.textSecondary}
              >
                {fromText}
              </Text>
            </Box>

            <Box alignItems='flex-end'>
              <Box mb={5}>
                <Text fontSize={12} color={colors.textSecondary}>
                  {t('to')}
                </Text>
              </Box>
              <Text
                fontSize={16}
                fontWeight='bold'
                color={toHasValue ? colors.text : colors.textSecondary}
              >
                {toDisplayText}
              </Text>
            </Box>
          </Box>
        </Box>

        <Box
          width={206}
          height={206}
          position='absolute'
          top={142}
          alignItems='center'
        >
          <TouchableOpacity
            onPress={pressHandler}
            disabled={isSubmitting}
            activeOpacity={0.8}
          >
            <Box opacity={isSubmitting ? 0.6 : 1}>
              <Image source={centerImageSource} resizeMode='cover' />
            </Box>
          </TouchableOpacity>
        </Box>
      </Box>

      <Modal
        visible={showPopup}
        transparent
        animationType='fade'
        onRequestClose={() => setShowPopup(false)}
      >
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

            <Box mt={15} mb={5}>
              <Text fontSize={16} fontWeight='bold' color={colors.text}>
                {t('title')}
                <Text fontSize={17} fontWeight='bold' color='#FF8C42'>
                  {' '}
                  {formatHm(workedMsNow)}
                </Text>
              </Text>
            </Box>

            <Text fontSize={12} color={colors.textSecondary} align='center'>
              {t('subTitle1')}
              {'\n'}
              {t('subTitle2')}
            </Text>

            <Box width='100%' gap={12}>
              <TouchableOpacity
                onPress={() => setShowPopup(false)}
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
                    {t('continue')}
                  </Text>
                </Box>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={forceCheckout}
                activeOpacity={0.8}
                disabled={isSubmitting}
              >
                <Box
                  width='100%'
                  height={48}
                  borderRadius={24}
                  alignItems='center'
                  justifyContent='center'
                >
                  <Text fontSize={16} fontWeight='medium' color={colors.text}>
                    {isSubmitting ? t('continue') : t('checkout')}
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
