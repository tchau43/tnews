/* eslint-disable react-native/no-inline-styles */
import React from 'react';
import { Image, SafeAreaView, TouchableOpacity } from 'react-native';
import { useTheme } from '@react-navigation/native';
import { useRouter } from 'expo-router';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import Button from '@/components/common/Button';
import { style } from '@/theme/style';
// import { images } from '@/assets/images';

export default function Onboarding2() {
  const router = useRouter();
  const { colors } = useTheme();

  return (
    <SafeAreaView style={style.container}>
        {/* Top bar: Skip + progress */}
      <Box
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          paddingHorizontal: 20,
          marginTop: 50,
        }}
      >
        {/* Progress bars */}
        <Box style={{ flex: 1, flexDirection: 'row', marginRight: 10 }}>
          <Box
            // eslint-disable-next-line react-native/no-inline-styles
            style={{
              flex: 1,
              height: 4,
              borderRadius: 2,
              backgroundColor: colors.placeholder, // active
              marginHorizontal: 2,
            }}
          />
          <Box
            style={{
              flex: 1,
              height: 4,
              borderRadius: 2,
              backgroundColor: colors.placeholder, // inactive
              marginHorizontal: 2,
            }}
          />
          <Box
            style={{
              flex: 1,
              height: 4,
              borderRadius: 2,
              backgroundColor: colors.primary, // inactive
              marginHorizontal: 2,
            }}
          />
        </Box>
        {/* Skip button */}
      <TouchableOpacity
        style={{ position: 'absolute', top: 40, right: 20 }}
        onPress={() => router.replace('/get-started')}
      >
        <Text fontSize={14} color={colors.primary}>
          Skip
        </Text>
      </TouchableOpacity>
        </Box>
      <Box flex={1} justifyContent="center" alignItems="center" px={20}>
        <Image
          source={require('../assets/images/obd3.png')}
          style={{ width: 300, height: 250 }}
          resizeMode="contain"
        />

        <Text
          fontSize={22}
        //   fontFamily="CrimsonPro"
          color={colors.text}
          align="center"
          style={{ marginTop: 30 }}
        >
          Get ready to explore the world of news!
        </Text>

        <Text
          fontSize={14}
          color={colors.text}
          align="center"
          style={{ marginTop: 15, paddingHorizontal: 20 }}
        >
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
          eiusmod tempor incididunt ut labore et dolore magna aliqua.
        </Text>
      </Box>
       
      <Box mb={40} px={20}>
        <Button
          text="Continue"
          variant="primary"
          onPress={() => router.push('/get-started')}
          rounded
          textStyle={{
            color: colors.background,
            paddingVertical: 4,
            fontSize: 16,
          }}
        />
      </Box>
    </SafeAreaView>
  );
}
