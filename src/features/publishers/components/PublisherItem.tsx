import React from 'react';
import { Box } from '@/components/common/Layout/Box';
import { useTranslation } from 'react-i18next';
import { Text } from '@/components/common/Text/Text';
import { formatCompact } from '@/utils/numberFormat';
import type { Publisher } from '../types/publishers';
import { Image } from 'react-native';
import { router } from 'expo-router';
import FollowButton from '@/components/common/Button/FollowButton';
import { useTheme } from '@react-navigation/native';

export type PublisherItemProps = Publisher & {
  onToggleFollow?: (next: 'follow' | 'following') => void;
};

export default function PublisherItem(props: PublisherItemProps) {
  const { t } = useTranslation('publishers');
  const isAuthenticated = true;
  const isActive = props.isFollowing && isAuthenticated;
  const { colors } = useTheme();

  return (
    <Box mt={18} mx={10} flexDirection='row' justifyContent='space-between'>
      <Box
        disabled={!props.clickable}
        onPress={
          props.clickable
            ? () =>
                router.replace({
                  pathname: '/publisher/[id]',
                  params: { id: props.id },
                })
            : undefined
        }
      >
        <Box flexDirection='row' justifyContent='flex-start'>
          {props.avatarUrl ? (
            <Image
              style={{ width: 48, height: 48, borderRadius: 24 }}
              source={{ uri: props.avatarUrl }}
              accessibilityLabel={`${props.name} avatar`}
            />
          ) : (
            <Box
              width={48}
              height={48}
              borderRadius={24}
              alignItems='center'
              justifyContent='center'
              accessibilityLabel={`${props.name} avatar placeholder`}
              accessible
            >
              <Text fontWeight='bold'>{props.name?.charAt(0)}</Text>
            </Box>
          )}
          <Box ml={12} justifyContent='center'>
            <Text fontWeight='bold'>{props.name}</Text>
            <Text color={colors.textSecondary}>
              {t('posts', {
                count: props.postNum,
                replace: { count: formatCompact(props.postNum) },
              })}
            </Text>
          </Box>
        </Box>
      </Box>
      <FollowButton
        initialState={isActive ? 'following' : 'follow'}
        size='medium'
        onToggle={next => props.onToggleFollow?.(next)}
      />
    </Box>
  );
}
