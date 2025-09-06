import React from 'react';
import Button from '@/components/common/Button';
import { Box } from '@/components/common/Layout/Box';
import { colors } from '@/theme/colors';
import { useTranslation } from 'react-i18next';
import { Text } from '@/components/common/Text/Text';
import type { Topic } from '@/types/topic';
import { formatCompact } from '@/utils/numberFormat';

export type TopicItemProps = Topic & {
  onFollow?: (id: number) => void;
};

export default function TopicItem({
  id,
  name,
  postNum,
  isFollowed,
  onFollow,
}: TopicItemProps) {
  const { t } = useTranslation('topic');

  return (
    <Box mt={18} mx={10} flexDirection='row' justifyContent='space-between'>
      <Box flexDirection='row' justifyContent='flex-start'>
        <Box
          w={48}
          h={48}
          borderRadius={24}
          bgColor={colors.greyscale[0]}
          justifyContent='center'
          alignItems='center'
          mr={10}
        >
          <Text fontSize={24} color={colors.greyscale[200]}>
            {(name?.[0] ?? '#').toUpperCase()}
          </Text>
        </Box>

        <Box>
          <Text fontWeight='bold' style={{ textTransform: 'capitalize' }}>
            {name}
          </Text>
          <Text color={colors.greyscale[400]}>
            {`${formatCompact(postNum)} ${t('posts', { count: postNum })}`}
          </Text>
        </Box>
      </Box>
      <Button
        text={t(isFollowed ? 'following' : 'follow')}
        size='small'
        onPress={() => onFollow?.(id)}
      />
    </Box>
  );
}
