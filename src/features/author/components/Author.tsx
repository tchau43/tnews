import React, { useState } from 'react';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import { colors } from '@/theme/colors';
import { useTheme } from '@react-navigation/native';
import { Image } from 'react-native';
import Button from '@/components/common/Button';
import type { AuthorDetail } from '@/features/author/types/author';
import { useTranslation } from 'react-i18next';

export default function Author(props: AuthorDetail) {
  const { colors: colorsTheme } = useTheme();
  const { t } = useTranslation('author');
  const [isFollowed, setIsFollowed] = useState(!!props.isFollowed);
  const isAuthenticated = true;

  const handleFollow = () => {
    if (isAuthenticated) setIsFollowed(prev => !prev);
  };
  return (
    <Box mx={8}>
      <Box
        flexDirection='row'
        alignItems='center'
        justifyContent='space-between'
      >
        <Box flexDirection='row' justifyContent='flex-start'>
          <Image
            style={{
              width: 56,
              height: 56,
              borderRadius: 50,
              backgroundColor: colorsTheme.primary,
            }}
            source={props.avatarUrl ? { uri: props.avatarUrl } : undefined}
            accessibilityLabel={`${props.displayName} avatar`}
          />
          <Box ml={10} justifyContent='center'>
            <Text fontWeight='bold'>{props.displayName}</Text>
            <Text color={colors.greyscale[400]}>{`@${props.username}`}</Text>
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
      <Text
        color={colors.greyscale[400]}
        style={{ marginTop: 8 }}
        numberOfLines={3}
      >
        {props.description}
      </Text>
      <Box
        flexDirection='row'
        justifyContent='space-around'
        alignItems='center'
        p={20}
        mt={8}
        mb={12}
        borderBottom={1}
        borderColor={colors.greyscale[100]}
      >
        <Box alignItems='center' pr={10}>
          <Text fontWeight='bold' fontSize={18}>
            {props.storiesCount.toLocaleString()}
          </Text>
          <Text color={colors.greyscale[400]}>{t('stories')}</Text>
        </Box>
        <Box
          alignItems='center'
          borderRightWidth={1}
          borderLeftWidth={1}
          borderColor={colors.greyscale[100]}
          px={30}
        >
          <Text fontWeight='bold' fontSize={18}>
            {props.followersCount.toLocaleString()}
          </Text>
          <Text color={colors.greyscale[400]}>{t('followers')}</Text>
        </Box>
        <Box alignItems='center'>
          <Text fontWeight='bold' fontSize={18}>
            {props.followingCount.toLocaleString()}
          </Text>
          <Text color={colors.greyscale[400]}>{t('following')}</Text>
        </Box>
      </Box>
    </Box>
  );
}
