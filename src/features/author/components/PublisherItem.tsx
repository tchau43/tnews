import React, { useState } from 'react';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import { Image } from 'react-native';
import { useTranslation } from 'react-i18next';
import type { PublisherDetail } from '../types/publisher';
import { useRouter } from 'expo-router';
import { useTheme } from '@react-navigation/native';
import FollowButton from '@/components/common/Button/FollowButton';

export default function PublisherItem(props: PublisherDetail) {
  const { t } = useTranslation('publisherDetail');
  const [isFollowed, setIsFollowed] = useState(!!props.isFollowed);
  const isAuthenticated = true;
  const router = useRouter();
  const { colors } = useTheme();
  const followState: 'follow' | 'following' = isFollowed
    ? 'following'
    : 'follow';

  const handleFollow = () => {
    if (isAuthenticated) setIsFollowed(prev => !prev);
  };
  return (
    <Box mx={8} mb={12}>
      <Box
        flexDirection='row'
        alignItems='center'
        justifyContent='space-between'
      >
        <Box
          disabled={!props.clickable}
          onPress={() => {
            if (props.clickable) {
              router.replace({
                pathname: '/publisher/[id]',
                params: { id: props.id },
              });
            }
          }}
        >
          <Box
            flexDirection='row'
            justifyContent='flex-start'
            alignItems='center'
          >
            {props.avatarUrl ? (
              <Image
                style={{ width: 56, height: 56, borderRadius: 28 }}
                source={{ uri: props.avatarUrl }}
                accessibilityLabel={`${props.name} avatar`}
              />
            ) : (
              <Box
                width={56}
                height={56}
                borderRadius={28}
                alignItems='center'
                justifyContent='center'
                accessibilityLabel={`${props.name} avatar placeholder`}
                accessible
              >
                <Text fontWeight='bold'>{props.name?.charAt(0)}</Text>
              </Box>
            )}
            <Box ml={10}>
              <Text fontWeight='bold'>{props.name}</Text>
            </Box>
          </Box>
        </Box>
        <FollowButton
          initialState={followState}
          size='small'
          onToggle={handleFollow}
        />
      </Box>
      <Box
        flexDirection='row'
        justifyContent='space-around'
        alignItems='center'
        mt={8}
        mb={12}
        borderColor={colors.border}
        gap={12}
      >
        <Box
          flex={1}
          alignItems='center'
          bgColor={colors.card}
          borderRadius={12}
          p={16}
        >
          <Text fontWeight='bold' fontSize={18}>
            {props.storiesCount.toLocaleString()}
          </Text>
          <Text color={colors.textSecondary}>
            {t('stories', { count: props.storiesCount })}
          </Text>
        </Box>
        <Box
          flex={1}
          alignItems='center'
          p={16}
          bgColor={colors.card}
          borderRadius={12}
        >
          <Text fontWeight='bold' fontSize={18}>
            {props.followersCount.toLocaleString()}
          </Text>
          <Text color={colors.textSecondary}>
            {t('followers', { count: props.followersCount })}
          </Text>
        </Box>
      </Box>
    </Box>
  );
}
