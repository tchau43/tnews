import React, { useState } from 'react';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import { Image } from 'react-native';
import { useTranslation } from 'react-i18next';
import type { PublisherDetail } from '../types/publisher';
import { useRouter } from 'expo-router';
import { useTheme } from '@react-navigation/native';
import { FontSize } from '@/theme/fonts';

export default function PublisherItem(props: PublisherDetail) {
  const { t } = useTranslation('publisherDetail');
  const router = useRouter();
  const { colors } = useTheme();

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
              <Text fontWeight='semibold' fontSize={FontSize.EXTRA_LARGE}>
                {props.name}
              </Text>
              <Box flexDirection='row' alignItems='center' gap={2}>
                <Text fontWeight='bold' fontSize={FontSize.MEDIUM}>
                  {props.storiesCount.toLocaleString()}
                </Text>
                <Text color={colors.textSecondary} fontSize={FontSize.SMALL}>
                  {t('stories', { count: props.storiesCount })}
                </Text>
              </Box>
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
