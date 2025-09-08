import React, { useCallback } from 'react';
import { StyleSheet, ScrollView } from 'react-native';
import { Box } from '@/components/common/Layout/Box';
import { FontSize } from '@/theme/fonts';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Text } from '@/components/common/Text/Text';
import { useTranslation } from 'react-i18next';
import { UserProfile } from '@/features/accountSetting/components/UserProfile';
import { Section } from '@/features/accountSetting/components/Section';
import { Item } from '@/features/accountSetting/components/Item';
import { LogoutButton } from '@/features/accountSetting/components/LogoutButton';
import { useTheme } from '@react-navigation/native';
import ToggleSwitch from '@/components/common/Toggle /ToggleButton';

export default function ProfileScreen() {
  const { colors } = useTheme();
  const { top, bottom } = useSafeAreaInsets();
  const { t } = useTranslation('accountSetting');
  const handleLogout = useCallback(async () => {
    try {
    } catch (e) {
      console.warn('Logout failed', e);
    }
  }, []);

  return (
    <Box pt={top + 16} backgroundColor={colors.surface}>
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        <UserProfile name='John Doe' email='johndoe@example.com' />

        <Box
          mt={32}
          py={16}
          backgroundColor={colors.background}
          borderTopLeftRadius={16}
          borderTopRightRadius={16}
          flex={1}
        >
          <Box style={styles.card}>
            <Box flexDirection='column' gap={20}>
              <Section title={t('sections.personalInfo')}>
                <Item
                  icon='UserCircle'
                  label={t('items.personalData')}
                  href='/accountSetting/personal-data'
                />
                
              </Section>

            <Section title={t('sections.about')}>
              <Item
                icon='QuestionCircle'
                label={t('items.supportCenter')}
                href='/accountSetting/support-center'
              />
              <Item
                icon='Locked'
                label={t('items.privacyPolicy')}
                href='/accountSetting/privacy-policy'
              />
              {/* <Item
                icon='DocumentKey'
                label={t('items.termsAndConditions')}
                href='/accountSetting/terms-and-conditions'
              /> */}
            </Section>

              <Section title={t('sections.general')}>
                <Item
                  icon='Globe'
                  label={t('items.language')}
                  href='/accountSetting/language'
                />
                <Item
                  icon='Bell01'
                  label={t('items.pushNotification')}
                  rightExtra={
                    <ToggleSwitch
                      containerStyle={{ width: 44, height: 24 }}
                      circleStyle={{ width: 20, height: 20, marginRight : 20 }}
                      activeColor={colors.primary}
                      inactiveColor={colors.border}
                      value={true}
                      onToggle={() => {}}
                    />
                  }
                />
                <Item
                  icon='Trash05'
                  label={t('items.clearCache')}
                  rightExtra={
                    <Text fontSize={FontSize.MEDIUM}>
                      {t('items.cacheSize', { size: 88 })}
                    </Text>
                  }
                />
                <Item
                  icon='BlockSquare'
                  label={t('items.deleteAccount')}
                  href='/accountSetting/delete-account'
                />
              </Section>
            </Box>
          </Box>
          <LogoutButton onPress={handleLogout} />
        </Box>
      </ScrollView>
    </Box>
  );
}

const styles = StyleSheet.create({
  card: {
    // backgroundColor: 'white',
    borderRadius: 16,
    paddingHorizontal: 28,
    // shadowColor: '#000',
    // shadowOffset: { width: 0, height: 2 },
    // shadowOpacity: 0.1,
    // shadowRadius: 3.84,
    // elevation: 1,
  },
});
