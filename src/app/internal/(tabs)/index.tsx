import React, { useState } from 'react';
import {
  Image,
  ImageBackground,
  TouchableOpacity,
  useWindowDimensions,
  StyleSheet,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import dayjs from 'dayjs';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import GreetingHeader from '@/features/attendance/components/GreetingHeader';
import { Alert } from '@/assets/svg/attendance/Alert';
import BackGroundUp from '@/assets/svg/attendance/BackGroundUp';
import BackGroundDown from '@/assets/svg/attendance/BackGroundDown';
import { FontSize } from '@/theme/fonts';
import { useAttendance } from '@/features/attendance/hooks/useAttend';
import { useTheme } from '@react-navigation/native';
import ErrorPopup from '@/features/attendance/components/ErrorModal';
import CustomModal from '@/components/modal/CustomModal';

const IndexScreen = () => {
  const { top } = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const [parentH, setParentH] = useState(0);
  const { colors } = useTheme();

  const {
    now,
    titleByTime,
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

  return (
    <Box paddingTop={top} paddingX={24} flex={1} alignItems='center'>
      <GreetingHeader title={titleByTime} hashtag={userName} />

      <Box position='absolute' top={parentH * 0.52}>
        <TouchableOpacity
          onPress={pressHandler}
          disabled={isSubmitting}
          activeOpacity={0.8}
        >
          <Box opacity={isSubmitting ? 0.6 : 1}>
            <ImageBackground
              source={require('@/assets/images/Touch.png')}
              resizeMode='cover'
              style={styles.imageTouch}
            >
              <Text fontSize={FontSize.MEDIUM} fontWeight='bold'>
                {centerImageSource}
              </Text>
            </ImageBackground>
          </Box>
        </TouchableOpacity>
      </Box>

      <Box
        flex={1}
        mb={36}
        mt={24}
        width={'100%'}
        alignItems='center'
        justifyContent='space-between'
        pb={(parentH * 235) / 551 - 58}
        maxHeight={600}
        onLayout={e => setParentH(e.nativeEvent.layout.height)}
      >
        <Box position='absolute' top={0}>
          <BackGroundUp width={width - 48} height={parentH * 0.45} />
        </Box>
        <Box position='absolute' bottom={0} paddingBottom={0}>
          <BackGroundDown width={width - 48} height={parentH * 0.52} />
        </Box>

        <Box alignItems='center' width={'100%'} paddingTop={24}>
          <Text
            fontWeight='bold'
            fontSize={FontSize.CLOCK}
            color={colors.background}
            style={{ lineHeight: 40 }}
          >
            {dayjs(now).format('hh:mm A')}
          </Text>
          <Text fontSize={FontSize.LARGE} color={colors.background}>
            {dayjs(now).format('dddd, MMMM-DD, YYYY')}
          </Text>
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
        <Box
          width={'100%'}
          flexDirection='row'
          justifyContent='space-between'
          paddingX={16}
        >
          <Box alignItems='flex-start'>
            <Box mb={5}>
              <Text fontSize={FontSize.MEDIUM} color={colors.textSecondary}>
                {t('from')}
              </Text>
            </Box>
            <Text
              fontSize={FontSize.EXTRA_LARGE}
              fontWeight='bold'
              color={fromHasValue ? colors.text : colors.textSecondary}
            >
              {fromText}
            </Text>
          </Box>

          <Box alignItems='flex-end'>
            <Box mb={5}>
              <Text fontSize={FontSize.MEDIUM} color={colors.textSecondary}>
                {t('to')}
              </Text>
            </Box>
            <Text
              fontSize={FontSize.EXTRA_LARGE}
              fontWeight='bold'
              color={toHasValue ? colors.text : colors.textSecondary}
            >
              {toDisplayText}
            </Text>
          </Box>
        </Box>
      </Box>
      <ErrorPopup
        visible={errorModalContent.visible}
        onClose={errorModalContent.onClose}
        message={errorModalContent.message}
      />
      <CustomModal
        visible={modalContent.visible}
        showCloseButton={false}
        handleClose={modalContent.onClose}
        buttonText={t('continue')}
        buttonVariant='primary'
        handlePressButton={modalContent.onContinue}
        secondaryButtonText={t('checkout')}
        onPressSecondaryButton={modalContent.onForceCheckout}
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
            <Box mt={15} mb={10} justifyContent='center'>
              <Text fontSize={16} fontWeight='bold' color={colors.text}>
                {t('title')}
                <Text fontSize={17} fontWeight='bold' color={colors.primary}>
                  {modalContent.workedTime}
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

const styles = StyleSheet.create({
  imageTouch: {
    width: 175,
    height: 175,
    justifyContent: 'flex-end',
    alignItems: 'center',
    paddingBottom: 40,
  },
});
