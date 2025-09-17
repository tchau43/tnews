import React from 'react';
import { View } from 'react-native';
import {
  VictoryAxis,
  VictoryBar,
  VictoryChart,
  VictoryLabel,
  VictoryTheme,
} from 'victory-native';

// 🔹 Kiểu dữ liệu cho từng điểm trong chart
export type WorkHourItem = {
  day: string; // Ví dụ: "30/08"
  hours: number; // Ví dụ: 8.5
};

// 🔹 Props cho component Chart (có thể truyền dữ liệu từ ngoài vào)
type WorkHoursChartProps = {
  data: WorkHourItem[];
};

const defaultData: WorkHourItem[] = [
  { day: '30/08', hours: 8 },
  { day: '31/08', hours: 8 },
  { day: '01/09', hours: 9.5 },
  { day: '02/09', hours: 6 },
  { day: '03/09', hours: 3 },
  { day: '04/09', hours: 7.5 },
  { day: '05/09', hours: 8 },
];

export default function WorkHoursChart({
  data = defaultData,
}: WorkHoursChartProps) {
  return (
    <View>
      <VictoryChart domainPadding={20} theme={VictoryTheme.material}>
        <VictoryAxis
          tickValues={data.map(d => d.day)}
          style={{ tickLabels: { fontSize: 10, angle: -30 } }}
        />
        <VictoryAxis dependentAxis tickFormat={x => `${x}`} />
        <VictoryBar
          data={data}
          x='day'
          y='hours'
          style={{
            data: { fill: '#f37335' },
            labels: { fill: '#333', fontSize: 10 },
          }}
          labels={({ datum }) => datum.hours}
          labelComponent={<VictoryLabel dy={-10} />}
        />
      </VictoryChart>
    </View>
  );
}
