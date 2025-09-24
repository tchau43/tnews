import BlackLines from '@/assets/svg/BLackLines';
import Decor from '@/assets/svg/Decor';
import Bell from '@/assets/svg/homeInternal/Bell';
import FilterLeft from '@/assets/svg/homeInternal/FilterLeft';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import { ChartHome } from '@/features/homeInternal/components/ChartHome';
import OverviewBottomSheet from '@/features/homeInternal/components/OverviewBottomSheet';
import WorkHourBottomSheet from '@/features/homeInternal/components/WorkHourBottomSheet';
import { useZustandHomeInternal } from '@/store/newsDetailZustand';
import { FontSize } from '@/theme/fonts';
import { useTheme } from '@react-navigation/native';
import type { BottomSheetModal } from '@gorhom/bottom-sheet';
import dayjs from 'dayjs';
import React, { useMemo, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Image, ScrollView, TouchableOpacity } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import BottomSheet from '@/components/common/BottomSheet/BottomSheet';

const HomeScreen = () => {
  const { t } = useTranslation('homeinternal');
  const { colors } = useTheme();
  const dateStr = useMemo(() => dayjs().format('DD MMMM, YYYY'), []);
  const { top } = useSafeAreaInsets();

  const overviewRef = useRef<BottomSheetModal>(null);
  const workHourRef = useRef<BottomSheetModal>(null);
  const { overViewState, workHourState } = useZustandHomeInternal();
  const [overView, setOverView] = useState<'thismonth' | 'lastmonth'>(
    overViewState,
  );
  const [workHour, setWorkHour] = useState<
    'last7days' | 'thismonth' | 'lastmonth'
  >(workHourState);
  const options = [
    { key: 'last7days', label: 'Last 7 days' },
    { key: 'thismonth', label: 'This month' },
    { key: 'lastmonth', label: 'Last month' },
  ];

  const getLabelByKey = (key: string) => {
    const found = options.find(item => item.key === key);
    return found ? found.label : key;
  };

  return (
    <>
      <ScrollView
        style={{ flex: 1, backgroundColor: colors.background }}
        contentInsetAdjustmentBehavior='never'
        scrollEventThrottle={16}
      >
        <Box flex={1} backgroundColor={colors.background} pt={top + 16}>
          <Box px={28} py={20}>
            {/* header */}
            <Box flexDirection='row' justifyContent='space-between' mb={24}>
              <Box flexDirection='row' alignItems='center'>
                <Image
                  source={require('@/assets/images/Avatars.png')}
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: 18,
                    marginRight: 8,
                  }}
                />
                <Box>
                  <Text
                    fontWeight='bold'
                    color={'black'}
                    fontSize={FontSize.EXTRA_LARGE}
                  >
                    ThaoMy
                  </Text>
                  <Text color={'gray'} fontSize={FontSize.MEDIUM}>
                    #thaomy00
                  </Text>
                </Box>
              </Box>
              <Box
                backgroundColor={colors.palette.orange[6]}
                borderColor={colors.border}
                borderWidth={1}
                justifyContent='center'
                alignItems='center'
                w={48}
                h={48}
                borderRadius={50}
                position={'relative'}
              >
                <Bell />
                <Box
                  boxSize={8}
                  backgroundColor={colors.palette.error[100]}
                  borderRadius={50}
                  position={'absolute'}
                  top={17}
                  left={25}
                ></Box>
              </Box>
            </Box>
            {/* overview */}
            <Box
              flexDirection='row'
              justifyContent='space-between'
              mb={12}
              alignItems={'center'}
            >
              <Box>
                <Text
                  color={colors.textSecondary}
                  fontSize={FontSize.MEDIUM}
                  fontWeight='semibold'
                >
                  {t('overview')}
                </Text>
              </Box>
              <TouchableOpacity onPress={() => overviewRef.current?.present()}>
                <Box
                  flexDirection='row'
                  justifyContent='center'
                  alignItems='center'
                  borderRadius={50}
                  borderColor={colors.border}
                  px={12}
                  py={4}
                  borderWidth={1}
                >
                  <FilterLeft />
                  <Box mr={8}></Box>
                  <Text fontSize={FontSize.SMALL} fontWeight='semibold'>
                    {getLabelByKey(overView)}
                  </Text>
                </Box>
              </TouchableOpacity>
            </Box>

            {/* working day */}
            <Box
              justifyContent='space-between'
              flexDirection='row'
              gap={12}
              h={150}
              mb={24}
            >
              <Box
                flex={1}
                borderRadius={12}
                backgroundColor={'#D86024'}
                gap={14}
                padding={16}
                style={{
                  shadowColor: 'black',
                  shadowOpacity: 0.2,
                  shadowRadius: 8,
                  shadowOffset: { width: 4, height: 6 },
                  elevation: 6,
                  position: 'relative',
                }}
              >
                {/* Inner light gradients (top and left) using react-native-linear-gradient */}
                {/* Top fade */}
                <Box
                  pointerEvents='none'
                  style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 18, overflow: 'hidden', borderTopLeftRadius: 12, borderTopRightRadius: 12 }}
                >
                  {/* @ts-ignore - type mismatch for children in some setups */}
                  {require('react-native-linear-gradient').default ? (
                    React.createElement(require('react-native-linear-gradient').default, {
                      colors: ['rgba(255,255,255,0.35)', 'rgba(255,255,255,0.0)'],
                      start: { x: 0, y: 0 },
                      end: { x: 0, y: 0.5 },
                      style: { flex: 1 },
                    })
                  ) : null}
                </Box>
                {/* Left fade */}
                <Box
                  pointerEvents='none'
                  style={{ position: 'absolute', top: 0, bottom: 0, left: 0, width: 18, overflow: 'hidden', borderTopLeftRadius: 12, borderBottomLeftRadius: 12 }}
                >
                  {/* @ts-ignore */}
                  {require('react-native-linear-gradient').default ? (
                    React.createElement(require('react-native-linear-gradient').default, {
                      colors: ['rgba(255,255,255,0.32)', 'rgba(255,255,255,0.0)'],
                      start: { x: 0, y: 0 },
                      end: { x: 0.5, y: 0 },
                      style: { flex: 1 },
                    })
                  ) : null}
                </Box>
                <Box flex={1}>
                  <Decor />
                </Box>
                <Box flex={1} mb={16}>
                  <Text
                    color={'white'}
                    fontSize={FontSize.MEDIUM}
                    fontWeight='bold'
                  >
                    {t('workingDays')}
                  </Text>
                  <Text
                    color={'white'}
                    fontSize={40}
                    fontWeight='bold'
                    style={{ lineHeight: 40 * 1.2 }}
                  >
                    21
                  </Text>
                </Box>
              </Box>
              <Box flex={1} gap={16}>
                <Box
                  borderRadius={12}
                  flex={1}
                  backgroundColor={'#DDF3EF'}
                  p={8}
                  gap={8}
                  flexDirection='row'
                  justifyContent='center'
                  alignItems='center'
                >
                  <Box
                    backgroundColor={'#40C4AA'}
                    boxSize={32}
                    borderRadius={8}
                    justifyContent='center'
                    alignItems='center'
                  >
                    <Text color={'white'} fontWeight='semibold' fontSize={20}>
                      18
                    </Text>
                  </Box>
                  <Box flex={1}>
                    <Text
                      color={'black'}
                      fontSize={FontSize.MEDIUM}
                      fontWeight='bold'
                    >
                      {t('onTime')}
                    </Text>
                  </Box>
                </Box>
                <Box
                  borderRadius={12}
                  flex={1.8}
                  backgroundColor={'#FADBE1'}
                  p={8}
                >
                  <Box flex={2}>
                    <Box flexDirection='row' alignItems='center'>
                      <Box
                        backgroundColor={'#ED8296'}
                        boxSize={32}
                        borderRadius={8}
                        justifyContent='center'
                        alignItems='center'
                        mr={8}
                      >
                        <Text color={'white'} fontWeight='bold' fontSize={20}>
                          02
                        </Text>
                      </Box>
                      <Text
                        color={'black'}
                        fontSize={FontSize.MEDIUM}
                        fontWeight='bold'
                      >
                        {t('late')}
                      </Text>
                    </Box>
                  </Box>
                  <Box flex={2} justifyContent='flex-end' alignItems='flex-end'>
                    <Box
                      px={8}
                      py={4}
                      borderRadius={14}
                      backgroundColor={'#FFF0F3'}
                      flex={1}
                      justifyContent='center'
                      alignItems='center'
                    >
                      <Text color={'black'} fontSize={FontSize.SMALL}>
                        146 {t('minutes')}
                      </Text>
                    </Box>
                  </Box>
                </Box>
              </Box>
            </Box>

            {/* Absent-Onleave-Overtime-work */}
            <Box gap={16} h={75} flexDirection='row' mb={20}>
              <Box gap={16} flex={1.3} flexDirection='row'>
                <Box
                  flex={1}
                  p={6}
                  pt={12}
                  borderRadius={12}
                  borderWidth={0.5}
                  borderTopWidth={4}
                  borderTopColor={'#DF1C41'}
                  gap={8}
                  justifyContent='center'
                  alignItems='center'
                >
                  <Text fontSize={FontSize.MEDIUM}>{t('absent')}</Text>
                  <Text
                    color={'black'}
                    fontSize={FontSize.EXTRA_EXTRA_LARGE}
                    fontWeight='bold'
                  >
                    03
                  </Text>
                </Box>
                <Box
                  flex={1}
                  p={6}
                  pt={12}
                  borderRadius={12}
                  borderWidth={0.5}
                  borderTopWidth={4}
                  borderTopColor={'#FFBE4C'}
                  gap={8}
                  justifyContent='center'
                  alignItems='center'
                >
                  <Text fontSize={FontSize.MEDIUM}>{t('onLeave')}</Text>
                  <Text
                    color={'black'}
                    fontSize={FontSize.EXTRA_EXTRA_LARGE}
                    fontWeight='bold'
                  >
                    11
                  </Text>
                </Box>
              </Box>
              <Box
                flex={1}
                p={8}
                pt={12}
                borderRadius={12}
                borderWidth={0.5}
                borderTopWidth={4}
                borderTopColor={'#40C4AA'}
                justifyContent='space-between'
              >
                <Box justifyContent='center' alignItems='center'>
                  <Text color={colors.textSecondary} fontSize={FontSize.MEDIUM}>
                    {t('overtimeWork')}
                  </Text>
                </Box>
                <Box
                  flexDirection='row'
                  justifyContent='space-around'
                  alignItems='flex-end'
                >
                  <Text
                    color={'black'}
                    fontSize={FontSize.EXTRA_EXTRA_LARGE}
                    fontWeight='bold'
                  >
                    21
                  </Text>
                  <Box>
                    <Text
                      color={colors.textSecondary}
                      fontSize={FontSize.SMALL}
                    >
                      {t('hours')}
                    </Text>
                    <Box
                      position='absolute'
                      right={-20}
                      bottom={FontSize.SMALL / 2}
                    >
                      <BlackLines />
                    </Box>
                  </Box>
                </Box>
              </Box>
            </Box>

            {/* today-time */}
            <Box
              height={160}
              style={{
                shadowColor: 'black',
                shadowOpacity: 0.15,
                shadowRadius: 10,
                shadowOffset: { width: 5, height: 8 },
                elevation: 8,
              }}
              mb={8}
            >
              <Text
                color={colors.textSecondary}
                fontSize={FontSize.MEDIUM}
                fontWeight='semibold'
              >
                {t('todayTime')}
              </Text>

              <Box
                flex={1}
                p={16}
                mt={8}
                borderRadius={24}
                style={{ position: 'relative', overflow: 'hidden' }}
              >
                {/* Gradient background: top-right to bottom-left */}
                {require('react-native-linear-gradient').default ? (
                  React.createElement(require('react-native-linear-gradient').default, {
                    colors: ['#FAE2CE', '#FFF7E9'],
                    start: { x: 1, y: 0 },
                    end: { x: 0, y: 1 },
                    style: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 },
                  })
                ) : null}
                <Text fontSize={FontSize.MEDIUM} fontWeight={'bold'}>
                  25 March, 2025
                </Text>
                <Box
                  flex={1}
                  mt={8}
                  borderRadius={4}
                  backgroundColor={'#D85F23'}
                  h={70}
                  justifyContent='space-between'
                  alignItems='center'
                  flexDirection='row'
                >
                  <Box flex={1} justifyContent='center' alignItems='center'>
                    <Text
                      color={'white'}
                      fontWeight={'semibold'}
                      fontSize={FontSize.MEDIUM}
                    >
                      {t('clockIn')}
                    </Text>
                    <Text
                      color={'white'}
                      fontSize={FontSize.LARGE}
                      fontWeight={'bold'}
                    >
                      09:29 AM
                    </Text>
                  </Box>
                  <Box
                    h={'60%'}
                    borderLeftWidth={1}
                    borderColor={'white'}
                  ></Box>
                  <Box flex={1} justifyContent='center' alignItems='center'>
                    <Text
                      color={'white'}
                      fontWeight={'semibold'}
                      fontSize={FontSize.MEDIUM}
                    >
                      {t('clockOut')}
                    </Text>
                    <Text
                      color={'white'}
                      fontSize={FontSize.LARGE}
                      fontWeight={'bold'}
                    >
                      --:-- --
                    </Text>
                  </Box>
                </Box>
              </Box>
            </Box>

            {/* Daily Hours Work */}
            <Box
              flexDirection='row'
              justifyContent='space-between'
              mb={12}
              alignItems={'center'}
            >
              <Box>
                <Text
                  color={colors.textSecondary}
                  fontSize={FontSize.MEDIUM}
                  fontWeight='semibold'
                >
                  {t('dailyWorkHours')}
                </Text>
              </Box>
              <TouchableOpacity onPress={() => workHourRef.current?.present()}>
                <Box
                  flexDirection='row'
                  justifyContent='center'
                  alignItems='center'
                  borderRadius={50}
                  borderColor={colors.border}
                  px={12}
                  py={4}
                  borderWidth={1}
                >
                  <FilterLeft />
                  <Box mr={8}></Box>
                  <Text fontSize={FontSize.SMALL} fontWeight='semibold'>
                    {getLabelByKey(workHour)}
                  </Text>
                </Box>
              </TouchableOpacity>
            </Box>

            {/* Chart */}
            <ChartHome />

            {/* chart title */}
            <Box
              justifyContent='center'
              flexDirection='row'
              alignItems='center'
              mt={16}
            >
              <Box
                flexDirection='row'
                justifyContent='center'
                alignItems='center'
                mr={20}
              >
                <Box boxSize={8} backgroundColor={'#FCE1CE'} mr={5}></Box>
                <Text color={colors.textSecondary} fontSize={FontSize.SMALL}>
                  {t('standardHours')}
                </Text>
              </Box>
              <Box
                flexDirection='row'
                justifyContent='center'
                alignItems='center'
              >
                <Box boxSize={8} backgroundColor={'#E08050'} mr={5}></Box>
                <Text color={colors.textSecondary} fontSize={FontSize.SMALL}>
                  {t('otTime')}
                </Text>
              </Box>
            </Box>
          </Box>
        </Box>
      </ScrollView>

      <OverviewBottomSheet
        ref={overviewRef}
        value={overView}
        onApply={v => setOverView(v)}
      />

      <WorkHourBottomSheet
        ref={workHourRef}
        value={workHour}
        onApply={v => setWorkHour(v)}
      />
    </>
  );
};

export default HomeScreen;
