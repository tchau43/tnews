import { Box } from '@/components/common/Layout/Box';
import React from 'react';
import { ExploreThemeBg } from '../../types/type';

type Props = {
  value: string;
  onChange: (hex: ExploreThemeBg) => void;
  readonly colors?: ExploreThemeBg[];
};

const DEFAULT_COLORS: ExploreThemeBg[] = ['#FFFFFF', '#0D0D12'];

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
            w='49%'
            h={45}
            rounded={8}
            bgColor={c}
            borderWidth={selected ? 1 : 0}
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
