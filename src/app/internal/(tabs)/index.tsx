import React, { useState, useMemo } from 'react';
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
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import GreetingHeader from '@/features/attendance/components/GreetingHeader';
import { useAttendance } from '@/features/attendance/hooks/useAttend';
import { BackGroundUp } from '@/assets/svg/attendance/BackGroundUp';
import { BackGroundDown } from '@/assets/svg/attendance/BackGroundDown';
import ErrorPopup from '@/features/attendance/components/ErrorModal';
import AttendanceModal from '@/features/attendance/components/AttendanceModal';
import { FontSize } from '@/theme/fonts';

const CONTAINER_HORIZONTAL_MARGIN = 48;
const BASE_WIDTH = 327;
const BASE_HEIGHT_UP = 235;
const BASE_HEIGHT_DOWN = 309;
const MAX_SCALE = 1.2;

const IndexScreen = () => {
  const { top } = useSafeAreaInsets();
  const { colors } = useTheme();
  const { width } = useWindowDimensions();

  // State
  const [parentH, setParentH] = useState(0);
  const [upSectionHeight, setUpSectionHeight] = useState(0);
  const [downSectionHeight, setDownSectionHeight] = useState(0);
  const [touchHeight, setTouchHeight] = useState(0);

  const {
    now,
    titleByTime,
    formatDate,
    userName,
    fromText,
    fromHasValue,
    toDisplayText,
    toHasValue,
    centerImageSource,
    pressHandler,
    isSubmitting,
    modalContent,
    errorModalContent,
    t,
  } = useAttendance();

  const { containerWidth, scale, scaledHeightUp, scaledHeightDown } =
    useMemo(() => {
      const containerWidth = width - CONTAINER_HORIZONTAL_MARGIN;
      const scale = Math.min(containerWidth / BASE_WIDTH, MAX_SCALE);
      return {
        containerWidth,
        scale,
        scaledHeightUp: BASE_HEIGHT_UP * scale,
        scaledHeightDown: BASE_HEIGHT_DOWN * scale,
      };
    }, [width]);

  return (
    <Box paddingTop={top + 16} paddingX={24}>
      <GreetingHeader title={titleByTime} hashtag={userName} />

      <Box
        alignItems='center'
        onLayout={e => {
          const h = e.nativeEvent.layout.height;
          if (h !== parentH) setParentH(h);
        }}
        marginTop={24}
      >
        {/* Section Up */}
        <Box
          borderRadius={16}
          height={scaledHeightUp}
          width='100%'
          onLayout={e => {
            const h = e.nativeEvent.layout.height;
            if (h !== upSectionHeight) setUpSectionHeight(h);
          }}
        >
          <Box position='absolute' top={0} width='100%' alignItems='center'>
            <BackGroundUp width={Math.min(containerWidth, 365)} />
          </Box>

          <Box alignItems='center' width='100%' pt={24}>
            <Text
              fontWeight='extrabold'
              fontSize={FontSize.CLOCK}
              color={colors.background}
              style={{ lineHeight: 56 }}
            >
              {dayjs(now).format('hh:mm A')}
            </Text>
            <Text
              fontSize={FontSize.LARGE}
              color={colors.background}
              style={{ lineHeight: FontSize.LARGE * 1.6 }}
            >
              {formatDate}
            </Text>
          </Box>
        </Box>

        {/* Section Down */}
        <Box
          borderRadius={24}
          overflow='hidden'
          height={scaledHeightDown}
          alignItems='center'
          paddingTop={parentH / 7}
          paddingX={16}
          width={Math.min(containerWidth, 365)}
          onLayout={e => {
            const h = e.nativeEvent.layout.height;
            if (h !== downSectionHeight) setDownSectionHeight(h);
          }}
        >
          <Box position='absolute' bottom={0} width='100%' alignItems='center'>
            <BackGroundDown width={Math.min(containerWidth, 365)} />
          </Box>

          <Box
            width='100%'
            flexDirection='row'
            alignItems='center'
            justifyContent='space-between'
            zIndex={2}
          >
            <Box alignItems='flex-start'>
              <Box mb={5}>
                <Text fontSize={FontSize.MEDIUM} color={colors.textSecondary}>
                  {t('from')}
                </Text>
              </Box>
              <Text
                fontSize={FontSize.EXTRA_LARGE}
                fontWeight='semibold'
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

        {/* Touch Button */}
        <Box
          position='absolute'
          top={
            (parentH - upSectionHeight - downSectionHeight) / 2 +
            upSectionHeight -
            0.479 * touchHeight
          }
          onLayout={e => {
            const h = e.nativeEvent.layout.height;
            if (h !== touchHeight) setTouchHeight(h);
          }}
        >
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
                  fontSize={FontSize.EXTRA_LARGE * scale}
                  color={colors.text}
                >
                  {centerImageSource}
                </Text>
              </ImageBackground>
            </Box>
          </TouchableOpacity>
        </Box>
      </Box>

      {/* Modals */}
      <ErrorPopup
        visible={errorModalContent.visible}
        onClose={errorModalContent.onClose}
        message={errorModalContent.message}
      />
      <AttendanceModal
        visible={modalContent.visible}
        onClose={modalContent.onClose}
        onContinue={modalContent.onContinue}
        onForceCheckout={modalContent.onForceCheckout}
        workedTime={modalContent.workedTime}
        title={t('title')}
        continueText={t('continue')}
        checkoutText={t('checkout')}
        subTitle1={t('subTitle1')}
        subTitle2={t('subTitle2')}
      />
    </Box>
  );
};

export default IndexScreen;
