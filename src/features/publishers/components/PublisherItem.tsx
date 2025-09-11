import React from 'react';
import Button from '@/components/common/Button';
import { Box } from '@/components/common/Layout/Box';
import { colors } from '@/theme/colors';
import { useTranslation } from 'react-i18next';
import { Text } from '@/components/common/Text/Text';
import { formatCompact } from '@/utils/numberFormat';
import type { Publisher } from '../types/publishers';
import { Image } from 'react-native';
import { router } from 'expo-router';

export type PublisherItemProps = Publisher & {
  onToggleFollow?: () => void;
};

export default function PublisherItem(props: PublisherItemProps) {
  const { t } = useTranslation('publishers');
  const isAuthenticated = true;
  const isActive = props.isFollowing && isAuthenticated;

  return (
    <Box mt={18} mx={10} flexDirection='row' justifyContent='space-between'>
      <Box
        onPress={() =>
          router.push({
            pathname: '/publisher/[id]',
            params: { id: props.id },
          })
        }
      >
        <Box flexDirection='row' justifyContent='flex-start'>
          <Image
            style={{
              width: 48,
              height: 48,
              borderRadius: 48,
            }}
            source={props.avatarUrl ? { uri: props.avatarUrl } : undefined}
            accessibilityLabel={`${props.name} avatar`}
          />

          <Box ml={12} justifyContent='center'>
            <Text fontWeight='bold'>{props.name}</Text>
            <Text color={colors.greyscale[400]}>
              {`${formatCompact(props.postNum)} ${t('posts', { count: props.postNum })}`}
            </Text>
          </Box>
        </Box>
      </Box>
      <Button
        text={t(isActive ? 'following' : 'follow')}
        style={{ justifyContent: 'center' }}
        size='small'
        onPress={props.onToggleFollow}
        textStyle={{ color: isActive ? colors.black : colors.white }}
        variant={isActive ? 'text' : 'primary'}
        contentStyle={{
          paddingVertical: 8,
          paddingHorizontal: 16,
          borderColor: isActive ? colors.greyscale[100] : 'transparent',
          borderWidth: 1,
        }}
      />
    </Box>
  );
}
