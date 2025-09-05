import React from 'react';
import Button from '@/components/common/Button';
import { Box } from '@/components/common/Layout/Box';
import { colors } from '@/theme/colors';
import type { TopicItemProps } from '@/types/topic';
import { useTranslation } from 'react-i18next';
import { Text } from 'react-native';

export default function TopicItem({
  id,
  name,
  postNum,
  isFollowed,
  onFollow,
}: TopicItemProps) {
  const { t } = useTranslation('topic');

  const formatCompact = (num: number): string => {
    if (num >= 1e6) return (num / 1e6).toFixed(1) + 'M';
    if (num >= 1e3) return (num / 1e3).toFixed(1) + 'K';
    return num.toString();
  };

  const capitalizeFirstLetter = (str: string): string =>
    str ? str[0].toUpperCase() + str.slice(1) : '';

  return (
    <Box mt={18} mx={10} flexDirection="row" justifyContent="space-between">
      <Box flexDirection="row" justifyContent="flex-start">
        <Box
          w={48}
          h={48}
          borderRadius={24}
          bgColor={colors.greyscale[0]}
          justifyContent="center"
          alignItems="center"
          mr={10}
        >
          <Text style={{ fontSize: 24, color: colors.greyscale[200] }}>
            {(name?.[0] ?? '#').toUpperCase()}
          </Text>
        </Box>

        <Box>
          <Text style={{ fontWeight: 'bold' }}>
            {capitalizeFirstLetter(name)}
          </Text>
          <Text style={{ color: colors.greyscale[400] }}>
            {`${formatCompact(postNum)} ${t('posts')}`}
          </Text>
        </Box>
      </Box>
      <Button
        text={t(isFollowed ? 'following' : 'follow')}
        size="small"
        style={{ width: '20%' }}
        onPress={() => onFollow?.(id)}
      />
    </Box>
  );
}
