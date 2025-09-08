import React from 'react';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import Button from '@/components/common/Button';

export function ScreenItem({ item, onNext, onBack }) {
  return (
    <Box paddingX={24}>
      <Text fontWeight='semibold' fontSize={24}>
        {item.title}
      </Text>
      <Text>{item.subTitle}</Text>
      <Box flex={1}>{item.render()}</Box>
      <Box>
        <Button
          text={'Continue'}
          textStyle={{ fontWeight: 'semibold', fontSize: 16 }}
          onPress={onNext}
        />
      </Box>
    </Box>
  );
}
