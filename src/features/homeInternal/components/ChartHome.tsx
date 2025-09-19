// // src/features/home/components/ChartHome.tsx
// import React, { useMemo, useState } from 'react';
// import {
//   Dimensions,
//   ScrollView,
//   StyleSheet,
//   Text,
//   TouchableOpacity,
//   View,
// } from 'react-native';
// import { BarChart } from 'react-native-gifted-charts';

// const { width: SCREEN_W } = Dimensions.get('window');

// type Mode = 'last7' | 'thisMonth' | 'lastMonth';

// const LIGHT_ORANGE = '#FCE1CE';
// const HIGHLIGHT_ORANGE = '#E08050';
// const TARGET_VALUE = 8; // đường ngang target (8 giờ)

// const styles = StyleSheet.create({
//   container: { flex: 1, padding: 16, backgroundColor: '#fff' },
//   headerRow: { flexDirection: 'row', marginBottom: 12, alignItems: 'center' },
//   title: { fontSize: 18, fontWeight: '700', marginRight: 12 },
//   tabs: { flexDirection: 'row', flex: 1, justifyContent: 'space-between' },
//   tabBtn: {
//     paddingVertical: 6,
//     paddingHorizontal: 12,
//     borderRadius: 8,
//   },
//   tabText: { fontSize: 13, fontWeight: '600' },
//   tabActive: { backgroundColor: '#EDE0D8' },
//   chartWrapper: {
//     paddingVertical: 8,
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
//   note: { marginTop: 8, color: '#666', fontSize: 12 },
// });

// const ChartHome: React.FC = () => {
//   const [mode, setMode] = useState<Mode>('last7');

//   // === Mock datasets ===
//   const last7 = useMemo(
//     () => ({
//       labels: ['30/08', '31/08', '01/09', '02/09', '03/09', '04/09', '05/09'],
//       values: [8, 8, 9.5, 6, 3, 7.5, 8],
//     }),
//     [],
//   );

//   // For "thisMonth" and "lastMonth" we'll use weekly aggregates (4-5 bars)
//   const thisMonth = useMemo(
//     () => ({
//       labels: ['W1', 'W2', 'W3', 'W4', 'W5'],
//       values: [35 / 7, 40 / 7, 48 / 7, 32 / 7, 38 / 7].map(v =>
//         Number((v > 10 ? 10 : v).toFixed(1)),
//       ), // convert to hours (cap at 10)
//     }),
//     [],
//   );

//   const lastMonth = useMemo(
//     () => ({
//       labels: ['W1', 'W2', 'W3', 'W4'],
//       values: [28 / 7, 30 / 7, 22 / 7, 36 / 7].map(v =>
//         Number((v > 10 ? 10 : v).toFixed(1)),
//       ),
//     }),
//     [],
//   );

//   // choose dataset by mode
//   const { labels, values } = useMemo(() => {
//     if (mode === 'last7') return last7;
//     if (mode === 'thisMonth') return thisMonth;
//     return lastMonth;
//   }, [mode, last7, thisMonth, lastMonth]);

//   // Build data for gifted charts; set frontColor: highlight highest value
//   const chartData: any[] = useMemo(() => {
//     const maxValue = Math.max(...values);
//     return values.map((v, idx) => {
//       const isMax = v === maxValue;
//       return {
//         value: Number(v.toFixed(1)),
//         label: labels[idx] ?? String(idx + 1),
//         frontColor: isMax ? HIGHLIGHT_ORANGE : LIGHT_ORANGE,
//         // topLabelComponent is supported in many versions; if not, showValuesAsTopLabel will be used instead
//         topLabelComponent: (
//           <Text style={{ fontSize: 11, fontWeight: '600', color: '#333' }}>
//             {Number(v.toFixed(1))}h
//           </Text>
//         ),
//       };
//     });
//   }, [labels, values]);

//   // width available for chart
//   const chartWidth = SCREEN_W - 32; // padding 16 both sides

//   return (
//     <View style={styles.container}>
//       <View style={styles.headerRow}>
//         <Text style={styles.title}>Hours Tracked</Text>

//         <View style={styles.tabs}>
//           <TouchableOpacity
//             style={[
//               styles.tabBtn,
//               mode === 'last7' ? styles.tabActive : undefined,
//             ]}
//             onPress={() => setMode('last7')}
//           >
//             <Text
//               style={[
//                 styles.tabText,
//                 { color: mode === 'last7' ? '#000' : '#666' },
//               ]}
//             >
//               Last 7 days
//             </Text>
//           </TouchableOpacity>

//           <TouchableOpacity
//             style={[
//               styles.tabBtn,
//               mode === 'thisMonth' ? styles.tabActive : undefined,
//             ]}
//             onPress={() => setMode('thisMonth')}
//           >
//             <Text
//               style={[
//                 styles.tabText,
//                 { color: mode === 'thisMonth' ? '#000' : '#666' },
//               ]}
//             >
//               This month
//             </Text>
//           </TouchableOpacity>

//           <TouchableOpacity
//             style={[
//               styles.tabBtn,
//               mode === 'lastMonth' ? styles.tabActive : undefined,
//             ]}
//             onPress={() => setMode('lastMonth')}
//           >
//             <Text
//               style={[
//                 styles.tabText,
//                 { color: mode === 'lastMonth' ? '#000' : '#666' },
//               ]}
//             >
//               Last month
//             </Text>
//           </TouchableOpacity>
//         </View>
//       </View>

//       <ScrollView
//         horizontal={false}
//         showsVerticalScrollIndicator={false}
//         contentContainerStyle={{ paddingBottom: 24 }}
//       >
//         <View style={styles.chartWrapper}>
//           <BarChart
//             data={chartData}
//             width={chartWidth}
//             barWidth={20}
//             spacing={12}
//             roundedTop
//             noOfSections={5}
//             maxValue={10}
//             yAxisThickness={0}
//             xAxisLabelTextStyle={{ color: '#666', fontSize: 12 }}
//             yAxisTextStyle={{ color: '#666', fontSize: 12 }}
//             // referenceLines={[
//             //   {
//             //     value: TARGET_VALUE, // giá trị trên trục Y
//             //     color: '#E08050',
//             //     thickness: 1,
//             //     dashGap: 6,
//             //     dashWidth: 4,
//             //   },
//             // ]}
//             xAxisColor={'transparent'}
//             yAxisColor={'transparent'}
//           />

//           <Text style={styles.note}>
//             OY: 0 - 10 hours — X axis = time (days/weeks)
//           </Text>
//         </View>
//       </ScrollView>
//     </View>
//   );
// };

// export default ChartHome;
