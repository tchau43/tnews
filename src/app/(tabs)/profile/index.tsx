import React from 'react';
import { StyleSheet, ScrollView } from 'react-native';
import { Box } from '@/components/common/Layout/Box';
import { FontSize } from '@/theme/fonts';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Text } from '@/components/common/Text/Text';
import { useTranslation } from 'react-i18next';
import { UserProfile } from '@/features/profile/components/UserProfile';
import { Section } from '@/features/profile/components/Section';
import { Item } from '@/features/profile/components/Item';
import { LogoutButton } from '@/features/profile/components/LogoutButton';
import { useTheme } from '@react-navigation/native';
import { router } from 'expo-router';

export default function ProfileScreen() {
  const { colors } = useTheme();
  const { top } = useSafeAreaInsets();
  const { t } = useTranslation('profile');

  return (
    <Box pt={top + 16} backgroundColor={colors.surface}>
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        <UserProfile name='John Doe' email='johndoe@example.com' />

        <Box
          mt={32}
          py={16}
          backgroundColor={colors.background}
          borderTopRadius={16}
          flex={1}
        >
          <Box style={styles.card}>
            <Box flexDirection='column' gap={12}>
              <Section title={t('sections.personalInfo')}>
                <Item
                  icon='UserCircle'
                  label={t('items.personalData')}
                  href='/profile/personal-data'
                />
                {/* <Item
                icon='key'
                label='Account Security'
                href='/profile/account-security'
              /> */}
              </Section>

              <Section title={t('sections.about')}>
                <Item
                  icon='QuestionCircle'
                  label={t('items.supportCenter')}
                  href='/profile/support-center'
                />
                <Item
                  icon='Locked'
                  label={t('items.privacyPolicy')}
                  href='/profile/privacy-policy'
                />
                <Item
                  icon='InformationCircle'
                  label={t('items.aboutApp')}
                  href='/profile/about'
                />
              </Section>

              <Section title={t('sections.general')}>
                <Item
                  icon='Globe'
                  label={t('items.language')}
                  href='/profile/language'
                />
                <Item
                  icon='Bell01'
                  label={t('items.pushNotification')}
                  href='/profile/push-notification'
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
                  icon='Trash05'
                  label={'Internal App'}
                  rightExtra={
                    <Text fontSize={FontSize.MEDIUM}>
                      {t('items.cacheSize', { size: 88 })}
                    </Text>
                  }
                  onPress={() => router.push('/inter')}
                />
                <Item
                  icon='BlockSquare'
                  label={t('items.deleteAccount')}
                  href='/profile/delete-account'
                />
              </Section>
            </Box>
          </Box>
          <LogoutButton onPress={() => console.log('Logout pressed')} />
        </Box>
      </ScrollView>
    </Box>
  );
}

const styles = StyleSheet.create({
  card: {
    // backgroundColor: 'white',
    borderRadius: 16,
    paddingHorizontal: 20,
    // shadowColor: '#000',
    // shadowOffset: { width: 0, height: 2 },
    // shadowOpacity: 0.1,
    // shadowRadius: 3.84,
    // elevation: 1,
  },
});
