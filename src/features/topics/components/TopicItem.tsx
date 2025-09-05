import React from 'react';
import Button from '@/components/common/Button';
import { Box } from '@/components/common/Layout/Box';
import { colors } from '@/theme/colors';
import type { TopicItemProps } from '@/types/topic';
import { useTranslation } from 'react-i18next';
import { Text } from '@/components/common/Text/Text';
import { fonts } from '@/theme/fonts';

export default function TopicItem({
  id,
  name,
  postNum,
  isFollowed,
  onFollow,
}: TopicItemProps) {
  const { t } = useTranslation('topic');

  const formatCompact = (num: number): string => {
    if (num >= 1e6) return (num / 1e6).toFixed(1).replace(/\.0$/, '') + 'M';
    if (num >= 1e3) return (num / 1e3).toFixed(1).replace(/\.0$/, '') + 'K';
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
          <Text fontSize={24} color={colors.greyscale[200]}>
            {(name?.[0] ?? '#').toUpperCase()}
          </Text>
        </Box>

        <Box>
          <Text fontWeight="bold">{capitalizeFirstLetter(name)}</Text>
          <Text color={colors.greyscale[400]}>
            {`${formatCompact(postNum)} ${t('posts')}`}
          </Text>
        </Box>
      </Box>
      <Button
        text={t(isFollowed ? 'following' : 'follow')}
        size="small"
        onPress={() => onFollow?.(id)}
      />
    </Box>
  );
}
