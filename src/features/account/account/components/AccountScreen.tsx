import React, { useCallback } from 'react';
import { StyleSheet, ScrollView, useWindowDimensions } from 'react-native';
import { Box } from '@/components/common/Layout/Box';
import { FontSize } from '@/theme/fonts';
import { Text } from '@/components/common/Text/Text';
import { useTranslation } from 'react-i18next';
import { UserProfile } from '@/features/account/account/components/UserProfile';
import { Section } from '@/features/account/account/components/Section';
import { Item } from '@/features/account/account/components/Item';
import { useTheme } from '@react-navigation/native';
import ToggleSwitch from '@/components/common/Toggle/ToggleButton';
import { LogoutDialog } from '@/features/account/account/components/LogoutDialog';
import { useThemeStore } from '@/store/themeStore';
import { useAuth } from '@/features/auth/hooks/useAuth'; // Import useAuth hook
import Button from '@/components/common/Button';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

interface AccountScreenProps {
  isInternal?: boolean;
}

export function AccountScreen({ isInternal = false }: AccountScreenProps) {
  const { colors } = useTheme();
  const { t } = useTranslation('account');
  const [showLogoutDialog, setShowLogoutDialog] = React.useState(false);
  const themeMode = useThemeStore(s => s.themeMode);
  const setThemeMode = useThemeStore(s => s.setThemeMode);
  const { height } = useWindowDimensions();
  const { top } = useSafeAreaInsets();
  const { user, logout } = useAuth();
  const router = useRouter();

  const handleLogout = useCallback(() => {
    setShowLogoutDialog(true);
  }, []);

  const handleConfirmLogout = useCallback(async () => {
    try {
      setShowLogoutDialog(false);
      await logout();
      console.log('User logged out successfully');
    } catch (error) {
      console.error('Logout failed:', error);
    }
  }, [logout]);

  const handleCancelLogout = useCallback(() => {
    setShowLogoutDialog(false);
  }, []);

  return (
    <Box flex={1} backgroundColor={colors.surface}>
      <Box
        position='absolute'
        top={height / 2}
        left={0}
        right={0}
        bottom={0}
        backgroundColor={colors.background}
      />
      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ flexGrow: 1 }}>
        <Box flex={1}>
          {user ? (
            <>
              <UserProfile
                name={user?.name || 'John Doe'}
                email={user?.email || 'johndoe@example.com'}
              />
              <Box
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
                        href={
                          isInternal
                            ? '/internal/personal-data-internal'
                            : '/account/personal-data'
                        }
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
                            circleStyle={{
                              width: 20,
                              height: 20,
                              marginRight: 20,
                            }}
                            activeColor={colors.primary}
                            inactiveColor={colors.toggleInactive}
                            value={true}
                            onToggle={() => {}}
                          />
                        }
                      />
                      <Item
                        icon='Moon01'
                        label={t('items.darkMode')}
                        rightExtra={
                          <ToggleSwitch
                            containerStyle={{ width: 44, height: 24 }}
                            circleStyle={{
                              width: 20,
                              height: 20,
                              marginRight: 20,
                            }}
                            activeColor={colors.primary}
                            inactiveColor={colors.toggleInactive}
                            value={themeMode === 'dark'}
                            onToggle={(v: boolean) =>
                              setThemeMode(v ? 'dark' : 'light')
                            }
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
                        size={24}
                        label={t('items.logout')}
                        onPress={handleLogout}
                        labelColor={colors.error}
                        iconColor={colors.error}
                      />
                      {!isInternal && (
                        <Item
                          icon='Globe'
                          label={t('signInPrompt.goToInternal')}
                          href='/internal'
                        />
                      )}
                    </Section>
                  </Box>
                </Box>
              </Box>
            </>
          ) : (
            <>
              <Box
                alignItems='center'
                justifyContent='center'
                pb={32}
                px={28}
                marginTop={Math.max(top, 16)}
              >
                <Text
                  fontSize={FontSize.EXTRA_LARGE}
                  fontWeight='bold'
                  align='center'
                >
                  {t('signInPrompt.title')}
                </Text>
                <Text
                  fontSize={FontSize.SMALL}
                  color={colors.textSecondary}
                  align='center'
                  style={{ marginTop: 8 }}
                >
                  {t('signInPrompt.description1')}
                </Text>
                <Text
                  fontSize={FontSize.SMALL}
                  color={colors.textSecondary}
                  align='center'
                >
                  {t('signInPrompt.description2')}
                </Text>
                <Box mt={12} width={'50%'}>
                  <Button
                    text={t('signInPrompt.signInButton')}
                    onPress={() => router.push('/(auth)/login')}
                  />
                </Box>
              </Box>
              <Box
                py={32}
                backgroundColor={colors.background}
                borderTopLeftRadius={16}
                borderTopRightRadius={16}
                flex={1}
                // minHeight={height/2}
              >
                <Box style={styles.card}>
                  <Box flexDirection='column' gap={20}>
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
                  </Box>
                </Box>
              </Box>
            </>
          )}
        </Box>
        <LogoutDialog
          visible={showLogoutDialog}
          onClose={handleCancelLogout}
          onConfirm={handleConfirmLogout}
        />
      </ScrollView>
    </Box>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 16,
    paddingHorizontal: 28,
  },
});
