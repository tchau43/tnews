import React, { useState } from 'react';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import { Image } from 'react-native';
import { useTranslation } from 'react-i18next';
import type { PublisherDetail } from '../types/publisher';
import { useRouter } from 'expo-router';
import { useTheme } from '@react-navigation/native';
import { FontSize } from '@/theme/fonts';
import { SuggestedPublisher } from '@/features/explore/types';

export default function PublisherItem(props: SuggestedPublisher) {
  const { t } = useTranslation('publisherDetail');
  const router = useRouter();
  const { colors } = useTheme();

  return (
    <Box mb={24}>
      <Box
        flexDirection='row'
        alignItems='center'
        justifyContent='space-between'
      >
        <Box
        // disabled={!props.clickable}
        // onPress={() => {
        //   if (props.clickable) {
        //     router.replace({
        //       pathname: '/publisher/[id]',
        //       params: { id: props.id },
        //     });
        //   }
        // }}
        >
          <Box
            flexDirection='row'
            justifyContent='flex-start'
            alignItems='center'
          >
            <Image
              source={props.avatar}
              style={{ width: 56, height: 56, borderRadius: 28 }}
              accessibilityRole='image'
              accessibilityLabel={`${props.name} avatar`}
            />

            <Box ml={10}>
              <Text fontWeight='semibold' fontSize={FontSize.EXTRA_LARGE}>
                {props.name}
              </Text>
              <Box flexDirection='row' alignItems='center' gap={2}>
                <Text fontWeight='bold' fontSize={FontSize.MEDIUM}>
                  {props.storiesCount?.toLocaleString()}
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
