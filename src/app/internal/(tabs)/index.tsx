import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Image,
  ImageBackground,
  TouchableOpacity,
  useWindowDimensions,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '@react-navigation/native';
import dayjs from 'dayjs';
import 'dayjs/locale/vi';
import Button from '@/components/common/Button/Button';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import { useRouter } from 'expo-router';
import GreetingHeader from '@/features/attendance/components/GreetingHeader';
import { useAuthStore } from '@/store/authStore';
import { formatHm, workedDurationExcludingLunch } from '@/utils/time';
import { useCheckAction } from '@/features/attendance/hooks/useCheckAction';
import type { CheckActionMode } from '@/features/attendance/hooks/useCheckAction';
import { useTranslation } from 'react-i18next';
import { useTodayAttendance } from '@/features/attendance/hooks/useGetTodayAttendance';
import { BackGroundUp } from '@/assets/svg/attendance/BackGroundUp';
import { BackGroundDown } from '@/assets/svg/attendance/BackGroundDown';
import SimpleModal from '@/components/modal/SimpleModal';
import { Alert } from '@/assets/svg/attendance/Alert';

const CONTAINER_HORIZONTAL_MARGIN = 48;
const BASE_WIDTH = 327;
const BASE_HEIGHT_UP = 235;
const BASE_HEIGHT_DOWN = 309;
const MAX_SCALE = 1.2;

const IndexScreen = () => {
  const { top } = useSafeAreaInsets();
  const { colors } = useTheme();
  const { user } = useAuthStore();
  const { t, i18n } = useTranslation('attendance');
  const { width } = useWindowDimensions();
  const [parentH, setParentH] = useState(0);

  useEffect(() => {
    dayjs.locale(i18n.language.startsWith('vi') ? 'vi' : 'en');
  }, [i18n.language]);

  const [now, setNow] = useState(new Date());
  const { data } = useTodayAttendance();
  const checkIn = data?.checkIn ?? null;
  const checkOut = data?.checkOut ?? null;

  const containerWidth = width - CONTAINER_HORIZONTAL_MARGIN;
  
  const scale = Math.min(containerWidth / BASE_WIDTH, MAX_SCALE);
  const scaledHeightUp = BASE_HEIGHT_UP * scale;
  const scaledHeightDown = BASE_HEIGHT_DOWN * scale;

  const getNow = useCallback(() => new Date(), []);
  const { onPress, isSubmitting, showPopup, setShowPopup, forceCheckout } =
    useCheckAction({
      getNow,
      manual: true,
      checkInIso: checkIn,
      invalidateKey: ['attendance', 'current'],
    });

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const hour = now.getHours();
  const isCheckedIn = !!checkIn && !checkOut;
  const hasCheckedOut = !!checkOut;

  const workedMsNow = useMemo(
    () => (checkIn ? workedDurationExcludingLunch(checkIn, now) : 0),
    [checkIn, now],
  );

  const fromHasValue = !!checkIn;
  const fromText = fromHasValue
    ? dayjs(checkIn!).format('hh:mm A')
    : t('inTime');

  const toHasValue = !!checkOut;
  const toDisplayText = toHasValue
    ? dayjs(checkOut!).format('hh:mm A')
    : t('outTime');

  const titleByTime = useMemo(() => {
    if (hour < 12) return t('goodMorning');
    if (hour < 18) return t('goodAfternoon');
    return t('goodEvening');
  }, [hour, t]);

  const centerImageSource = useMemo(() => {
    if (!checkIn || hasCheckedOut) {
      return t('checkInButton');
    }
    return t('checkOutButton');
  }, [checkIn, hasCheckedOut, t]);

  const centerMode: CheckActionMode = useMemo(() => {
    if (!checkIn || hasCheckedOut) {
      return 'checkin';
    }
    return 'checkout';
  }, [checkIn, hasCheckedOut]);

  const pressHandler = useCallback(() => {
    console.log('Button pressed:', {
      centerMode,
      checkIn: !!checkIn,
      checkOut: !!checkOut,
      hasCheckedOut,
      isCheckedIn,
    });
    onPress(centerMode);
  }, [onPress, centerMode, checkIn, checkOut, hasCheckedOut, isCheckedIn]);

  return (
    <Box paddingTop={top + 16} paddingX={24}>
      <GreetingHeader title={titleByTime} hashtag={user?.name} />
      <Box
        alignItems='center'
        onLayout={e => setParentH(e.nativeEvent.layout.height)}
      >
        <Box
          borderRadius={16}
          height={scaledHeightUp}
          width={'100%'}
          alignItems='center'
          mt={24}
        >
          <Box position='absolute' top={0} width={'100%'} alignItems='center'>
            <BackGroundUp width={Math.min(containerWidth, 365)} />
          </Box>

          <Box alignItems='center' width={'100%'} paddingTop={20 * scale}>
            <Text
              fontWeight='bold'
              fontSize={40 * scale}
              color={colors.background}
            >
              {dayjs(now).format('hh:mm A')}
            </Text>
            <Text
              fontWeight='bold'
              fontSize={12 * scale}
              color={colors.background}
            >
              {dayjs(now).format('dddd, MMMM-DD, YYYY')}
            </Text>
          </Box>
        </Box>

        <Box
          borderRadius={24}
          overflow='hidden'
          height={scaledHeightDown}
          alignItems='center'
          paddingTop={90}
          paddingX={16}
          width={Math.min(containerWidth, 365)}
        >
          <Box
            position='absolute'
            bottom={0}
            width={'100%'}
            alignItems='center'
          >
            <BackGroundDown width={Math.min(containerWidth, 365)} />
          </Box>

          <Box
            width={'100%'}
            flexDirection='row'
            alignItems='center'
            justifyContent='space-between'
            zIndex={2}
          >
            <Box alignItems='flex-start'>
              <Box mb={5}>
                <Text fontSize={12 * scale} color={colors.textSecondary}>
                  {t('from')}
                </Text>
              </Box>
              <Text
                fontSize={16 * scale}
                fontWeight='bold'
                color={fromHasValue ? colors.text : colors.textSecondary}
              >
                {fromText}
              </Text>
            </Box>

            <Box alignItems='flex-end'>
              <Box mb={5}>
                <Text fontSize={12 * scale} color={colors.textSecondary}>
                  {t('to')}
                </Text>
              </Box>
              <Text
                fontSize={16 * scale}
                fontWeight='bold'
                color={toHasValue ? colors.text : colors.textSecondary}
              >
                {toDisplayText}
              </Text>
            </Box>
          </Box>

          <Image
            source={require('@/assets/images/fox.png')}
            resizeMode='cover'
            style={{
              borderRadius: 24,
              position: 'absolute',
              bottom: 0,
              right: 0,
            }}
          />
        </Box>

        <Box position='absolute' top={parentH * 0.28}>
          <TouchableOpacity
            onPress={pressHandler}
            disabled={isSubmitting}
            activeOpacity={0.8}
          >
            <Box opacity={isSubmitting ? 0.6 : 1}>
              <ImageBackground
                source={require('@/assets/images/Touch.png')}
                resizeMode='cover'
                style={{
                  width: 200 * scale,
                  height: 200 * scale,
                  justifyContent: 'flex-end',
                  alignItems: 'center',
                  paddingBottom: 50 * scale,
                }}
              >
                <Text
                  fontWeight='bold'
                  fontSize={14 * scale}
                  color={colors.text}
                >
                  {centerImageSource}
                </Text>
              </ImageBackground>
            </Box>
          </TouchableOpacity>
        </Box>
      </Box>

      <SimpleModal
        visible={showPopup}
        showCloseButton={false}
        handleClose={() => setShowPopup(false)}
        buttonText={t('continue')}
        buttonVariant='primary'
        handlePressButton={() => setShowPopup(false)}
        secondaryButtonText={isSubmitting ? t('continue') : t('checkout')}
        onPressSecondaryButton={forceCheckout}
        loading={isSubmitting}
        bodyStyle={{ alignItems: 'center' }}
        footerStyle={{ gap: 12 }}
        secondaryButtonProps={{ textStyle: { color: colors.text } }}
        contentComponent={
          <Box alignItems='center'>
            <Box
              width={80}
              height={80}
              alignItems='center'
              justifyContent='center'
              marginBottom={16}
            >
              <Alert />
            </Box>
            <Box mt={15} mb={10}>
              <Text fontSize={16} fontWeight='bold' color={colors.text}>
                {t('title')}
                <Text fontSize={17} fontWeight='bold' color='#FF8C42'>
                  {formatHm(workedMsNow)}
                </Text>
              </Text>
            </Box>
            <Box mb={20}>
              <Text fontSize={12} align='center' color={colors.textSecondary}>
                {t('subTitle1')}
                {'\n'}
                {t('subTitle2')}
              </Text>
            </Box>
          </Box>
        }
      />
    </Box>
  );
};

export default IndexScreen;