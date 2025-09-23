import React from 'react';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import { FontSize } from '@/theme/fonts';
import { useTheme } from '@react-navigation/native';
import { BarChart } from 'react-native-gifted-charts';
type MyItem = {
  label: string;
  value: number;
};
export const ChartHome = () => {
  const { colors } = useTheme();

  const barData = [
    { label: '30/08', value: 8 },
    { label: '31/08', value: 8 },
    { label: '01/09', value: 9.5 },
    { label: '02/09', value: 6 },
    { label: '03/09', value: 3 },
    { label: '04/09', value: 8 },
  ];

  const toStackData = (data: MyItem[]) =>
    data.map(item => {
      const topLabel = () => (
        <Box marginBottom={-25} alignItems='center'>
          <Text fontSize={FontSize.SMALL}>
            {item.value}
          </Text>
        </Box>
      );

      if (item.value > 8) {
        return {
          label: item.label,
          stacks: [
            { value: 8, color: '#FCE1CE' },
            { value: item.value - 8, color: '#E08050' },
          ],
          topLabelComponent: topLabel,
        };
      } else {
        return {
          label: item.label,
          stacks: [{ value: item.value, color: '#FCE1CE' }],
          topLabelComponent: topLabel,
        };
      }
    });

  const stackData = toStackData(barData);

  return (
    <Box marginLeft={-30}>
      <BarChart
        stackData={stackData}
        barWidth={34.5}
        maxValue={10}
        noOfSections={5}
        dashGap={3}
        // showYAxisIndices
        showReferenceLine1
        referenceLine1Position={8}
        referenceLine1Config={{
          color: '#E08050',
          dashWidth: 4,
          dashGap: 0,
        }}
        xAxisColor={colors.textSecondary}
        yAxisColor="#E08050"
      />
    </Box>
  );
};
