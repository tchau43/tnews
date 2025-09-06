import { Box } from '@/components/common/Layout/Box';
import React from 'react';

type Props = {
  value: string;
  onChange: (hex: string) => void;
  colors?: string[];
};

const DEFAULT_COLORS = ['#FFFFFF', '#0D0D12', '#56CBF5'];

export default function ListBackground({
  value,
  onChange,
  colors = DEFAULT_COLORS,
}: Props) {
  return (
    <Box flexDirection='row' gap={12} mt={12}>
      {colors.map(c => {
        const selected = value === c;
        return (
          <Box
            key={c}
            w={100}
            h={40}
            rounded={8}
            bgColor={c}
            borderWidth={selected ? 2 : 1}
            borderColor={selected ? '#56CBF5' : '#E1E6ED'}
            onPress={() => onChange(c)}
            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
            accessibilityRole='button'
            accessibilityLabel={`Select background ${c}`}
            testID={`bg-swatch-${c.replace('#', '')}`}
          />
        );
      })}
    </Box>
  );
}
