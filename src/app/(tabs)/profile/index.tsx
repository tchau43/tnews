import React from 'react';
import { ScrollView } from 'react-native';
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

export default function ProfileScreen() {
  const { colors } = useTheme();
  const { top, bottom } = useSafeAreaInsets();
  const { t } = useTranslation('profile');

  return (
    <Box pt={top + 16} backgroundColor={colors.surface} flex={1}>
      <UserProfile name='John Doe' email='johndoe@example.com' />

      <Box
        mt={32}
        py={16}
        backgroundColor={colors.background}
        borderTopRadius={24}
        flex={1}
      >
        <ScrollView
          style={{ flex: 1 }}
          contentContainerStyle={{ flexGrow: 1, paddingBottom: bottom + 16 }}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <Box borderRadius={24} px={20}>
            <Box flexDirection='column' gap={12}>
              <Section title={t('sections.personalInfo')}>
                <Item
                  icon='UserCircle'
                  label={t('items.personalData')}
                  href='/personal-data'
                />
                {/* <Item
                icon='key'
                label='Account Security'
                href='/account-security'
              /> */}
              </Section>

              <Section title={t('sections.about')}>
                <Item
                  icon='QuestionCircle'
                  label={t('items.supportCenter')}
                  href='/support-center'
                />
                <Item
                  icon='Locked'
                  label={t('items.privacyPolicy')}
                  href='/privacy-policy'
                />
                {/* <Item icon='InformationCircle' label={t('items.aboutApp')} href='/about' /> */}
              </Section>

              <Section title={t('sections.general')}>
                <Item
                  icon='Globe'
                  label={t('items.language')}
                  href='/language'
                />
                <Item
                  icon='Bell01'
                  label={t('items.pushNotification')}
                  href='/push-notification'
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
                  href='/delete-account'
                />
              </Section>
            </Box>
          </Box>
        </ScrollView>
        <LogoutButton onPress={() => console.log('Logout pressed')} />
      </Box>
    </Box>
  );
}
