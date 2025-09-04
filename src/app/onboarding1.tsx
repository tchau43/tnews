/* eslint-disable react-native/no-inline-styles */
import React from 'react';
import { Image, SafeAreaView, TouchableOpacity } from 'react-native';
import { useTheme } from '@react-navigation/native';
import { useRouter } from 'expo-router';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import Button from '@/components/common/Button';
import { style } from '@/theme/style';
import { useDeviceStore } from '@/store/deviceStore';
import { set } from 'lodash';

export default function Onboarding1() {
  const router = useRouter();
  const { colors } = useTheme();
  const { setHasSeenOnboarding } = useDeviceStore();
  

  return (
    <SafeAreaView style={style.container}>
      <Box
        flexDirection="row"
        alignItems="center"
        style={{
          paddingHorizontal: 24,
          marginTop: 60,
        }}
      >
        <Box style={{ flex: 1, flexDirection: 'row', marginRight: 3 }}>
          <Box
            flex={1}
            height={4}
            borderRadius={2}
            backgroundColor={colors.primary}
            style={{ marginHorizontal: 2 }}
          />
          <Box
            flex={1}
            height={4}
            borderRadius={2}
            backgroundColor={colors.placeholder}
            style={{ marginHorizontal: 2 }}
          />

          <Box
            flex={1}
            height={4}
            borderRadius={2}
            backgroundColor={colors.placeholder}
            style={{ marginHorizontal: 2 }}
          />
        </Box>

        <TouchableOpacity
          style={{ position: 'absolute', top: 40, right: 30 }}
          onPress={() => {
            router.replace('/get-started');
            setHasSeenOnboarding(true);
          }}
        >
          <Text fontSize={14} color={colors.primary}>
            Skip
          </Text>
        </TouchableOpacity>
      </Box>
      <Box flex={1} justifyContent="center" alignItems="center" px={20}>
        <Image
          source={require('../assets/images/obd1.png')}
          style={{ width: 300, height: 250 }}
          resizeMode="contain"
        />

        <Text
          fontSize={22}
          fontWeight="bold"
          color={colors.text}
          align="center"
          style={{ marginTop: 30 }}
        >
          Welcome aboard, news enthusiast!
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

      <Box mb={60} px={20}>
        <Button
          text="Continue"
          variant="primary"
          onPress={() => {
            router.push('/onboarding2');
            setHasSeenOnboarding(true);
          }}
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
