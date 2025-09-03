import React from 'react';
import { StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { Box } from '@/components/common/Layout/Box';
import { FontSize } from '@/theme/fonts';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Item, Section, LogoutButton, UserProfile } from '@/components/account';
import { Text } from '@/components/common/Text/Text';

export default function ProfileScreen() {
  const router = useRouter();
  const { top } = useSafeAreaInsets();

  return (
    <Box pt={top + 16} style={styles.screen}>
      <Box flexGrow={1}>
        <UserProfile name="John Doe" email="johndoe@example.com" />

        <Box style={styles.card} mt={32} py={20}>
          <Box flexDirection="column" gap={20}>
            <Section title="Personal Info">
              <Item
                icon="user"
                label="Personal Data"
                href="/profile/personal-data"
              />
              <Item
                icon="key"
                label="Account Security"
                onPress={() => router.push('/profile/account-security')}
              />
            </Section>

            <Section title="About">
              <Item
                icon="help-circle"
                label="Support Center"
                href="/profile/support-center"
              />
              <Item
                icon="lock"
                label="Privacy & Policy"
                href="/profile/privacy-policy"
              />
              <Item icon="info" label="About App" href="/profile/about" />
            </Section>

            <Section title="General">
              <Item icon="globe" label="Language" href="/profile/language" />
              <Item
                icon="bell"
                label="Push Notification"
                href="/profile/push-notification"
              />
              <Item
                icon="trash-2"
                label="Clear Cache"
                rightExtra={<Text fontSize={FontSize.MEDIUM}>88 MB</Text>}
              />
              <Item
                icon="x-circle"
                label="Delete Account"
                onPress={() => router.push('/profile/delete-account')}
              />
            </Section>
          </Box>
        </Box>
      </Box>

      <LogoutButton onPress={() => console.log('Logout pressed')} />
    </Box>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  card: {
    backgroundColor: 'white',
    borderRadius: 16,
    paddingHorizontal: 20,
    // shadowColor: '#000',
    // shadowOffset: { width: 0, height: 2 },
    // shadowOpacity: 0.1,
    // shadowRadius: 3.84,
    // elevation: 1,
  },
});
