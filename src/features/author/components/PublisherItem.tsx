import React, { useState } from 'react';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import { colors } from '@/theme/colors';
import { Image } from 'react-native';
import Button from '@/components/common/Button';
import { useTranslation } from 'react-i18next';
import type { PublisherDetail } from '../types/publisher';
import { useRouter } from 'expo-router';

export default function PublisherItem(props: PublisherDetail) {
  const { t } = useTranslation('publisher');
  const [isFollowed, setIsFollowed] = useState(!!props.isFollowed);
  const isAuthenticated = true;
  const router = useRouter();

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
          <Box flexDirection='row' justifyContent='flex-start'>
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
                bgColor={colors.greyscale[100]}
                accessibilityLabel={`${props.name} avatar placeholder`}
                accessible
              >
                <Text fontWeight='bold'>{props.name?.charAt(0)}</Text>
              </Box>
            )}
            <Box ml={10} justifyContent='center'>
              <Text fontWeight='bold'>{props.name}</Text>
            </Box>
          </Box>
        </Box>
        <Button
          text={t(isFollowed ? 'following' : 'follow')}
          size='small'
          onPress={handleFollow}
          textStyle={{
            color: isFollowed && isAuthenticated ? colors.black : colors.white,
          }}
          variant={isFollowed && isAuthenticated ? 'secondary' : 'primary'}
          contentStyle={{
            paddingVertical: 8,
            paddingHorizontal: 16,
            borderColor:
              isFollowed && isAuthenticated
                ? colors.greyscale[100]
                : 'transparent',
            borderWidth: 1,
          }}
        />
      </Box>
      <Box
        flexDirection='row'
        justifyContent='space-around'
        alignItems='center'
        mt={8}
        mb={12}
        borderColor={colors.greyscale[100]}
        gap={12}
      >
        <Box
          flex={1}
          alignItems='center'
          bgColor={colors.white}
          borderRadius={12}
          p={16}
        >
          <Text fontWeight='bold' fontSize={18}>
            {props.storiesCount.toLocaleString()}
          </Text>
          <Text color={colors.greyscale[400]}>{t('stories')}</Text>
        </Box>
        <Box
          flex={1}
          alignItems='center'
          p={16}
          bgColor={colors.white}
          borderRadius={12}
        >
          <Text fontWeight='bold' fontSize={18}>
            {props.followersCount.toLocaleString()}
          </Text>
          <Text color={colors.greyscale[400]}>{t('followers')}</Text>
        </Box>
      </Box>
    </Box>
  );
}
