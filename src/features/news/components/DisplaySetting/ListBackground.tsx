import { Box } from '@/components/common/Layout/Box';
import { useTheme } from '@react-navigation/native';
import React from 'react';
import { ExploreThemeBg } from '../../types/type';

type Props = {
  value: string;
  onChange: (hex: ExploreThemeBg) => void;
  readonly colorsDefault?: ExploreThemeBg[];
};

const DEFAULT_COLORS: ExploreThemeBg[] = ['#FFFFFF', '#0D0D12'];

export default function ListBackground({
  value,
  onChange,
  colorsDefault = DEFAULT_COLORS,
}: Props) {
  const { colors } = useTheme();
  return (
    <Box flexDirection='row' gap={12} mt={12}>
      {colorsDefault.map(c => {
        const selected = value === c;
        return (
          <Box
            key={c}
            w='49%'
            h={45}
            rounded={8}
            bgColor={c}
            borderWidth={selected ? 3 : 0.5}
            borderColor={colors.borderBackground}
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
