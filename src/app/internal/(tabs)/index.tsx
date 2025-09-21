import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Image,
  ImageBackground,
  TouchableOpacity,
  useWindowDimensions,
  StyleSheet,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '@react-navigation/native';
import dayjs from 'dayjs';
import 'dayjs/locale/vi';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import GreetingHeader from '@/features/attendance/components/GreetingHeader';
import { useAuthStore } from '@/store/authStore';
import { formatHm, workedDurationExcludingLunch } from '@/utils/time';
import { useCheckAction } from '@/features/attendance/hooks/useCheckAction';
import type { CheckActionMode } from '@/features/attendance/hooks/useCheckAction';
import { useTranslation } from 'react-i18next';
import { useTodayAttendance } from '@/features/attendance/hooks/useGetTodayAttendance';
import SimpleModal from '@/components/modal/SimpleModal';
import { Alert } from '@/assets/svg/attendance/Alert';
import { DESIGN_DIMENSIONS } from '@/constants/enum';
import BackGroundUp from '@/assets/svg/attendance/BackGroundUp';
import BackGroundDown from '@/assets/svg/attendance/BackGroundDown';

const IndexScreen = () => {
  const { top } = useSafeAreaInsets();
  const [now, setNow] = useState(new Date());
  const { colors } = useTheme();
  const hour = now.getHours();
  const { t } = useTranslation('attendance');
  const { width, height } = useWindowDimensions();
  const HEIGHT_CONTAINER = (height / DESIGN_DIMENSIONS.SCREEN_HEIGHT) * 551;

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const titleByTime = useMemo(() => {
    if (hour < 12) return t('goodMorning');
    if (hour < 18) return t('goodAfternoon');
    return t('goodEvening');
  }, [hour, t]);

  return (
    <Box paddingTop={top} paddingX={24} flex={1} alignItems='center'>
      <GreetingHeader title={titleByTime} hashtag={'TEST'} />
      <Box
        position='absolute'
        top={(282 / DESIGN_DIMENSIONS.SCREEN_HEIGHT) * height}
      >
        <ImageBackground
          source={require('@/assets/images/Touch.png')}
          resizeMode='cover'
          style={styles.imageTouch}
        >
          <Text fontSize={18} fontWeight='bold'>Check in</Text>
        </ImageBackground>
      </Box>
      <Box
        height={HEIGHT_CONTAINER}
        mt={24}
        width={'100%'}
        alignItems='center'
        justifyContent='space-between'
      >
        <Box position='absolute' top={0}>
          <BackGroundUp
            width={width - 48}
            height={Math.ceil((235 / DESIGN_DIMENSIONS.SCREEN_HEIGHT) * height)}
          />
        </Box>
        <Box position='absolute' bottom={0}>
          <BackGroundDown
            width={width - 48}
            height={
              Math.ceil((283 / DESIGN_DIMENSIONS.SCREEN_HEIGHT) * height) + 10
            }
          />
        </Box>
        <Box alignItems='center' width={'100%'} paddingTop={24}>
          <Text
            fontWeight='bold'
            fontSize={40}
            color={colors.background}
            style={{ lineHeight: 40 }}
          >
            {dayjs(now).format('hh:mm A')}
          </Text>
          <Text fontWeight='bold' fontSize={12} color={colors.background}>
            {dayjs(now).format('dddd, MMMM-DD, YYYY')}
          </Text>
        </Box>
        <Box
          position='absolute'
          top={(282 / DESIGN_DIMENSIONS.SCREEN_HEIGHT) * height}
        ></Box>
      </Box>
    </Box>
  );
};

export default IndexScreen;

const styles = StyleSheet.create({
  imageTouch: {
    width: 174,
    height: 174,
    justifyContent: 'flex-end',
    alignItems: 'center',
    paddingBottom: 40,
  },
});
