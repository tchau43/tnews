import React, { useCallback } from 'react';
import { StyleSheet, ScrollView, useWindowDimensions, Alert } from 'react-native';
import { Box } from '@/components/common/Layout/Box';
import { FontSize } from '@/theme/fonts';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Text } from '@/components/common/Text/Text';
import { useTranslation } from 'react-i18next';
import { UserProfile } from '@/features/account/components/UserProfile';
import { Section } from '@/features/account/components/Section';
import { Item } from '@/features/account/components/Item';
import { useTheme } from '@react-navigation/native';
import ToggleSwitch from '@/components/common/Toggle/ToggleButton';
import { LogoutDialog } from '@/features/account/components/LogoutDialog';
import { useAuth } from '@/features/auth/hooks/useAuth';

export default function AccountScreen() {
  const { colors } = useTheme();
  const { top } = useSafeAreaInsets();
  const { t } = useTranslation('account');
  const [showLogoutDialog, setShowLogoutDialog] = React.useState(false);
  const { height: windowHeight } = useWindowDimensions();
  const [scrollEnabled, setScrollEnabled] = React.useState(false);
  const { logout, user, isAuthenticated } = useAuth();
  const [isLoggingOut, setIsLoggingOut] = React.useState(false);

  const handleLogout = useCallback(() => {
    setShowLogoutDialog(true);
  }, []);

  const handleConfirmLogout = useCallback(async () => {
    try {
      setIsLoggingOut(true);
      await logout();
      setShowLogoutDialog(false);

    } finally {
      setIsLoggingOut(false);
    }
  }, [logout, user]);

  const handleCancelLogout = useCallback(() => {
    setShowLogoutDialog(false);
  }, []);

  return (
    <Box flex={1} backgroundColor={colors.surface}>
      <Box flex={1}>
        <UserProfile name='John Doe' email='johndoe@example.com' />
        <Box
          // mt={32}
          py={32}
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
                  href='/account/personal-data'
                />
              </Section>

              <Section title={t('sections.about')}>
                <Item
                  icon='QuestionCircle'
                  label={t('items.supportCenter')}
                  href='/account/support-center'
                />
                <Item
                  icon='Locked'
                  label={t('items.privacyPolicy')}
                  href='/account/privacy-policy'
                />
                <Item
                  icon='DocumentKey'
                  label={t('items.termsAndConditions')}
                  href='/account/terms-and-conditions'
                />
              </Section>

              <Section title={t('sections.general')}>
                <Item
                  icon='Globe'
                  label={t('items.language')}
                  href='/account/language'
                />
                <Item
                  icon='Bell01'
                  label={t('items.pushNotification')}
                  rightExtra={
                    <ToggleSwitch
                      containerStyle={{ width: 44, height: 24 }}
                      circleStyle={{ width: 20, height: 20, marginRight: 20 }}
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
                    <Text
                      fontSize={FontSize.MEDIUM}
                      color={colors.textSecondary}
                    >
                      {t('items.cacheSize', { size: '88 MB' })}
                    </Text>
                  }
                />
                <Item
                  icon='BlockSquare'
                  label={t('items.deleteAccount')}
                  href='/account/delete-account'
                />
                <Item
                  icon='Logout05'
                  label={t('items.logout')}
                  onPress={handleLogout}
                  labelColor={colors.error}
                  iconColor={colors.error}
                />
                <Item icon='Globe' label='go to internal' href='/(internal)' />
              </Section>
            </Box>
          </Box>
        </Box>
      </Box>
      <LogoutDialog
        visible={showLogoutDialog}
        onClose={handleCancelLogout}
        onConfirm={handleConfirmLogout}
      />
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
