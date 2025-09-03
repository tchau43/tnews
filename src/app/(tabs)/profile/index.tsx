import React from 'react';
import { TouchableOpacity, StyleSheet, Image } from 'react-native';
import { Link, useRouter } from 'expo-router';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import { FontSize } from '@/theme/fonts';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors } from '@/theme/colors';
import { Feather } from '@expo/vector-icons';

type ItemProps = {
  icon: string;
  label: string;
  href?: string;
  onPress?: () => void;
  rightExtra?: React.ReactNode;
};

const Item: React.FC<ItemProps> = ({
  icon,
  label,
  href,
  onPress,
  rightExtra,
}) => {
  const navigable = Boolean(href || onPress);

  const content = (
    <TouchableOpacity
      style={styles.listItem}
      onPress={onPress}
      disabled={!onPress && !href}
    >
      <Box style={styles.itemIcon}>
        <Feather name={icon as any} size={20} color={colors.greyscale[400]} />
      </Box>
      <Text fontSize={FontSize.LARGE} style={{ flex: 1 }}>
        {label}
      </Text>
      {rightExtra}
      {navigable ? (
        <Feather name="chevron-right" size={20} color={colors.greyscale[400]} />
      ) : null}
    </TouchableOpacity>
  );

  if (href) {
    return (
      <Link href={href as any} asChild>
        {content}
      </Link>
    );
  }

  return content;
};

const Section: React.FC<{ title: string; children: React.ReactNode }> = ({
  title,
  children,
}) => (
  <Box mt={8}>
    <Box flexDirection="column" gap={16}>
      <Text
        fontSize={FontSize.SMALL}
        fontWeight="medium"
        color={colors.greyscale[400]}
      >
        {title}
      </Text>
      {children}
    </Box>
  </Box>
);

export default function ProfileScreen() {
  const router = useRouter();
  const { top } = useSafeAreaInsets();

  return (
    <Box pt={top + 16} style={styles.screen}>
      <Box flexGrow={1}>
        <Box flexDirection="row" alignItems="center" gap={16} pl={16} pr={16}>
          <Box alignItems="center" justifyContent="center">
            <Image
              source={{
                uri: 'https://via.placeholder.com/80x80/808080/FFFFFF?text=JD',
              }}
              style={styles.avatar}
            />
          </Box>
          <Box flexDirection="column" gap={8}>
            <Text fontSize={FontSize.EXTRA_LARGE} fontWeight="semibold">
              John Doe
            </Text>
            <Text fontSize={FontSize.MEDIUM}>johndoe@example.com</Text>
          </Box>
        </Box>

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
      <Box mt={16} alignItems="center" justifyContent="center" px={16} pb={16}>
        <TouchableOpacity style={styles.logoutButton}>
          <Box flexDirection="row" alignItems="center" gap={8}>
            <Feather name="log-out" size={20} color={colors.error[100]} />
            <Text fontSize={FontSize.LARGE} color={colors.error[100]}>
              Logout
            </Text>
          </Box>
        </TouchableOpacity>
      </Box>
    </Box>
  );
}

const styles = StyleSheet.create({
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 40,
    backgroundColor: '#e0e0e0',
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
  listItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  itemIcon: {
    width: 24,
    height: 24,
    marginRight: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconText: {
    fontSize: 18,
  },
  logoutButton: {
    width: '100%',
    paddingVertical: 14,
    borderRadius: 28,
    borderWidth: 1,
    borderColor: colors.error[100],
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoutIcon: {
    width: 20,
    height: 20,
    tintColor: colors.error[100],
  },
  screen: {
    flex: 1,
  },
});
