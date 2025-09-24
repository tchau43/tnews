import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import dayjs from 'dayjs';
import type { Dayjs } from 'dayjs';
import React, { useEffect, useMemo, useState } from 'react';
import { Image } from 'react-native';

const ORANGE = '#E86E1C';
const ORANGE_LIGHT = '#F9E8DC';
const CARD_BG = '#F4F4F4';

const Home = () => {
  const [now, setNow] = useState<Dayjs>(dayjs());

  useEffect(() => {
    const t = setInterval(() => setNow(dayjs()), 1000);
    return () => clearInterval(t);
  }, []);

  const timeStr = useMemo(() => now.format('hh:mm A'), [now]);
  const dateStr = useMemo(() => now.format('dddd, MMMM-DD, YYYY'), [now]);

  return (
    <Box flex={1} backgroundColor={'#FFFFFF'} padding={16}>
      {/* Header */}
      <Box
        flexDirection='row'
        alignItems='center'
        justifyContent='space-between'
        mb={16}
      >
        <Box>
          <Text fontSize={18} fontWeight='semibold'>
            Good Morning!
          </Text>
          <Text fontSize={12} color={'#8E8E93'}>
            #thaomy00
          </Text>
        </Box>

        <Image
          source={require('../../../assets/images/Avatars.png')}
          style={{ width: 36, height: 36, borderRadius: 18 }}
          resizeMode='cover'
        />
      </Box>

      {/* Time Card */}
      <Box
        backgroundColor={ORANGE}
        rounded={20}
        p={20}
        mb={-44}
        style={{
          shadowColor: '#000',
          shadowOpacity: 0.15,
          shadowRadius: 8,
          shadowOffset: { width: 0, height: 4 },
          elevation: 4,
        }}
      >
        <Text fontSize={36} fontWeight='bold' align='center' color={'#FFFFFF'}>
          {timeStr}
        </Text>
        <Text fontSize={13} align='center' color={'#FFEFE5'}>
          {dateStr}
        </Text>
      </Box>

      {/* Big circular Check-in button (overlapping) */}
      <Box alignItems='center' justifyContent='center'>
        <Box
          w={160}
          h={160}
          rounded={100}
          backgroundColor={'#FFFFFF'}
          alignItems='center'
          justifyContent='center'
          mt={-36}
          style={{
            shadowColor: '#000',
            shadowOpacity: 0.12,
            shadowRadius: 10,
            shadowOffset: { width: 0, height: 6 },
            elevation: 6,
          }}
        >
          <Box
            w={136}
            h={136}
            rounded={100}
            alignItems='center'
            justifyContent='center'
            backgroundColor={ORANGE_LIGHT}
          >
            {/* Fingerprint icon placeholder */}
            <Image
              source={require('../../../assets/images/teaser-icon.png')}
              style={{ width: 56, height: 56, opacity: 0.8 }}
              resizeMode='contain'
            />
          </Box>
        </Box>
        <Text fontSize={14} fontWeight='medium' color={'#7A7A7A'}>
          Check in
        </Text>
      </Box>

      {/* Bottom card */}
      <Box
        flex={1}
        backgroundColor={CARD_BG}
        rounded={20}
        mt={16}
        p={16}
        justifyContent='space-between'
      >
        {/* From/To times */}
        <Box flexDirection='row' justifyContent='space-between'>
          <Box>
            <Text fontSize={12} color={'#B0B0B0'}>
              From
            </Text>
            <Text fontSize={16} fontWeight='semibold' color={'#8E8E93'}>
              In time
            </Text>
          </Box>
          <Box alignItems='flex-end'>
            <Text fontSize={12} color={'#B0B0B0'}>
              To
            </Text>
            <Text fontSize={16} fontWeight='semibold' color={'#8E8E93'}>
              Out time
            </Text>
          </Box>
        </Box>

        {/* Fox image placeholder */}
        <Box alignItems='flex-end'>
          <Image
            source={require('../../../assets/images/teaser-icon.png')}
            style={{ width: 120, height: 120 }}
            resizeMode='contain'
          />
        </Box>
      </Box>
    </Box>
  );
};

export default Home;
