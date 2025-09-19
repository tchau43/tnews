import Bell from '@/assets/svg/homeInternal/Bell';
import FilterLeft from '@/assets/svg/homeInternal/FilterLeft';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import dayjs from 'dayjs';
import React, { useMemo } from 'react';
import { Image, ScrollView } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
const InternalScreen = () => {
  const dateStr = useMemo(() => dayjs().format('DD MMMM, YYYY'), []);
  const { top } = useSafeAreaInsets();
  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: 'white' }}
      contentInsetAdjustmentBehavior='never'
      scrollEventThrottle={16}
    >
      <Box flex={1} backgroundColor={'#ffffff'} pt={top + 16}>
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
                <Text fontWeight='bold' color={'black'} fontSize={18}>
                  ThaoMy
                </Text>
                <Text color={'gray'} fontSize={18}>
                  #thaomy00
                </Text>
              </Box>
            </Box>
            <Box
              backgroundColor={'#FDF9F8'}
              borderColor={'gray'}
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
                backgroundColor={'#DF1C41'}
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
              <Text color={'gray'} fontSize={16}>
                Overview
              </Text>
            </Box>
            <Box
              flexDirection='row'
              justifyContent='center'
              alignItems='center'
              borderRadius={50}
              borderColor={'gray'}
              px={12}
              py={4}
              borderWidth={1}
            >
              <FilterLeft />
              <Box mr={8}></Box>
              <Text color={'black'} fontSize={16}>
                This month
              </Text>
            </Box>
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
              padding={12}
            >
              <Box flex={1}>
                <Text></Text>
              </Box>
              <Box flex={1}>
                <Text color={'white'} fontSize={18}>
                  Working days
                </Text>
                <Text color={'white'} fontSize={30} fontWeight='bold'>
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
                  <Text color={'black'} fontSize={18} fontWeight='bold'>
                    On time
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
                    <Text color={'black'} fontSize={18} fontWeight='bold'>
                      Late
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
                    <Text color={'black'} fontWeight='medium' fontSize={12}>
                      146 mins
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
                <Text color={'gray'} fontSize={13} fontWeight='semibold'>
                  Absent
                </Text>
                <Text color={'black'} fontSize={20} fontWeight='bold'>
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
                <Text color={'gray'} fontSize={13} fontWeight='semibold'>
                  On leave
                </Text>
                <Text color={'black'} fontSize={20} fontWeight='bold'>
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
                <Text color={'gray'} fontSize={13} fontWeight='semibold'>
                  Overtime work
                </Text>
              </Box>
              <Box flexDirection='row' justifyContent='space-around'>
                <Text color={'black'} fontSize={20} fontWeight='bold'>
                  21
                </Text>
                <Text color={'gray'} fontSize={13} fontWeight='medium'>
                  hours
                </Text>
              </Box>
            </Box>
          </Box>

          {/* today-time */}
          <Box
            height={160}
            style={{
              shadowColor: 'black',
              shadowOpacity: 0.12,
              shadowRadius: 10,
              shadowOffset: { width: 0, height: 6 },
              elevation: 6,
            }}
            mb={8}
          >
            <Text color={'#6B6B6B'}>Today time</Text>

            <Box
              flex={1}
              p={16}
              mt={8}
              backgroundColor={'#FAE2CE'}
              borderRadius={24}
            >
              <Text color={'black'} fontWeight={'bold'}>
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
                  <Text color={'white'} fontWeight={'semibold'}>
                    Clock in
                  </Text>
                  <Text color={'white'} fontWeight={'bold'}>
                    09:29 AM
                  </Text>
                </Box>
                <Box h={'60%'} borderLeftWidth={1} borderColor={'white'}></Box>
                <Box flex={1} justifyContent='center' alignItems='center'>
                  <Text color={'white'} fontWeight={'semibold'}>
                    Clock out
                  </Text>
                  <Text color={'white'} fontWeight={'bold'}>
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
              <Text color={'gray'} fontSize={16}>
                Daily Work Hours
              </Text>
            </Box>
            <Box
              flexDirection='row'
              justifyContent='center'
              alignItems='center'
              borderRadius={50}
              borderColor={'gray'}
              px={12}
              py={4}
              borderWidth={1}
            >
              <FilterLeft />
              <Box mr={8}></Box>
              <Text color={'black'} fontSize={16}>
                Last 7 days
              </Text>
            </Box>
          </Box>

          {/* Chart */}
        </Box>
      </Box>
    </ScrollView>
  );
};

export default InternalScreen;
