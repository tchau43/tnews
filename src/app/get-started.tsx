/* eslint-disable react-native/no-inline-styles */
/* eslint-disable react-native/no-color-literals */
import React from 'react';
import { ImageBackground, SafeAreaView, View } from 'react-native';
import { useTheme } from '@react-navigation/native';
// import { useRouter } from 'expo-router';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import Button from '@/components/common/Button';
// import { useDeviceStore } from '@/store/deviceStore';
// import { images } from '@/assets/images';

export default function GetStarted() {
//   const router = useRouter();
  const { colors } = useTheme();
//   const { setHasSeenOnboarding } = useDeviceStore();

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }}>
      <ImageBackground
        source={require('../assets/images/get-started.jpg')}
        style={{ flex: 1 }}
        resizeMode="cover"
      />

      <View
        style={{
          backgroundColor: '#fff',
          borderTopLeftRadius: 24,
          borderTopRightRadius: 24,
          paddingHorizontal: 24,
          paddingTop: 60,
          paddingBottom: 60,
          marginTop: -20,
        }}
      >
        <Text
          fontSize={20}
          color={colors.text}
          align="center"
          style={{ marginBottom: 12, fontFamily: 'CrimsonPro-Bold', fontWeight:'bold' }}
        >
          Stay updated with just one tap on our platform.
        </Text>

        <Text
          fontSize={14}
          color={colors.text}
          align="center"
          style={{ marginBottom: 30 }}
        >
          From all over the world, you’ll never miss a lot.
        </Text>

        <Box mb={20} px={20}>
        <Button
          text="Sign In"
          variant="primary"
           onPress={() => {
            // setHasSeenOnboarding(true);
            // router.replace("/login");
          }}
          rounded
          textStyle={{
            color: colors.background,
            paddingVertical: 4,
            fontSize: 16,
          }}
        />
      </Box>
    <Box mb={20} px={20}>
        <Button
          text="Create an Account"
          variant={'secondary'}
           onPress={() => {
            // setHasSeenOnboarding(true);
            // router.replace("/login");
          }}
          rounded
          textStyle={{
            color: colors.primary,
            paddingVertical: 4,
            fontSize: 16,
          }}
        />
      </Box>
        {/* Create account link */}
        <Box mb={20} px={20}>
        <Button
          text="Maybe later"
          variant={'secondary'}
           onPress={() => {
            // setHasSeenOnboarding(true);
            // router.replace("/login");
          }}
          rounded
          textStyle={{
            color: colors.primary,
            paddingVertical: 4,
            fontSize: 16,
          }}
        />
      </Box>

        
      </View>
    </SafeAreaView>
  );
}
