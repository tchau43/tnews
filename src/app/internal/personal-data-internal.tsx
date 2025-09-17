import React, { useState } from 'react';
import { StyleSheet, ScrollView, Image, ActivityIndicator } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { KeyboardAvoidingView, Platform } from 'react-native';
import { useTheme } from '@react-navigation/native';
import { Box } from '@/components/common/Layout/Box';
import { FontSize } from '@/theme/fonts';
import { useTranslation } from 'react-i18next';
import { Text } from '@/components/common/Text/Text';
import TopTabBar from '@/components/tab/TopTabBar';
import { Header } from '@/components/common/Header/Header';
import { usePersonalData } from '@/features/account/personal-data/hooks/usePersonalData';
import { AccountInfo } from '@/features/account/personal-data/components/AccountInfo';
import { EmployeeInfo } from '@/features/account/personal-data/components/EmployeeInfo';


const personalDataTabs = [
  { key: 'account', label: 'Account Info' },
  { key: 'employee', label: 'Employee Info' },
];

export default function PersonalDataScreen() {
  const { colors } = useTheme();
  const { t } = useTranslation('personalData');
  const insets = useSafeAreaInsets();
  const [activeTab, setActiveTab] = useState<string>('account');

  const { personalData, accountForm, employeeForm, isLoading } =
    usePersonalData();

  const renderTabContent = () => {
    if (isLoading) {
      return (
        <Box flex={1} justifyContent='center' alignItems='center'>
          <ActivityIndicator size='large' color={colors.primary} />
          <Text color={colors.text}>Loading...</Text>
        </Box>
      );
    }

    switch (activeTab) {
      case 'account':
        return <AccountInfo control={accountForm.control} />;
      case 'employee':
        return (
          <EmployeeInfo
            control={employeeForm.control}
            employmentStatuses={personalData.employee.employmentStatus}
          />
        );
      default:
        return <AccountInfo control={accountForm.control} />;
    }
  };

  return (
    <Box flex={1} bgColor={colors.surface} pb={insets.bottom}>
      <Header title={t('title')} />

      <Box paddingX={24}>
        <Box alignItems='center' mb={8}>
          <Box
            w={80}
            h={80}
            borderRadius={50}
            alignItems='center'
            justifyContent='center'
            backgroundColor={colors.border}
          >
            <Image
              source={{
                uri: personalData.avatar,
              }}
              style={styles.avatar}
              resizeMode='cover'
            />
          </Box>
          <Box mt={8} paddingX={24}>
            <Text
              fontWeight='semibold'
              color={colors.text}
              fontSize={FontSize.EXTRA_EXTRA_LARGE}
            >
              {personalData.name}
            </Text>
          </Box>
        </Box>

        <Box mt={8} mb={16}>
          <TopTabBar
            tabs={personalDataTabs}
            selectedKey={activeTab}
            onChange={setActiveTab}
            containerBg='#f0f0f0'
            activeBg={colors.primary}
            activeTextColor='#fff'
            inactiveTextColor='#333'
          />
        </Box>
      </Box>

      <Box backgroundColor={colors.surface} flex={1}>
        <KeyboardAvoidingView
          behavior={Platform.select({ ios: 'padding', android: 'height' })}
          style={{ flex: 1 }}
        >
          <ScrollView
            key={activeTab}
            keyboardDismissMode='on-drag'
            keyboardShouldPersistTaps='handled'
            contentContainerStyle={{
              paddingHorizontal: 24,
              paddingBottom: 12,
            }}
            showsVerticalScrollIndicator={false}
          >
            {renderTabContent()}
          </ScrollView>
        </KeyboardAvoidingView>
      </Box>
    </Box>
  );
}

const styles = StyleSheet.create({
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
});