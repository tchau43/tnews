// src/features/homeInternal/components/WorkHourBottomSheet.tsx
import BottomSheet, {
  type AppBottomSheetRef,
} from '@/components/common/BottomSheet/BottomSheet';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import {
  useZustandHomeInternal,
  type WorkhourKey,
} from '@/store/newsDetailZustand';
import { useTheme } from '@react-navigation/native';
import React, {
  forwardRef,
  useImperativeHandle,
  useMemo,
  useRef,
  useState,
} from 'react';
import { Pressable } from 'react-native';
export type PeriodKey = 'last7days' | 'thismonth' | 'lastmonth';

export interface WorkHourBottomSheetRef extends AppBottomSheetRef {}
export interface WorkHourBottomSheetProps {
  value?: WorkhourKey;
  onApply?: (v: WorkhourKey) => void;
  onReset?: () => void;
}

const WorkHourBottomSheet = forwardRef<
  WorkHourBottomSheetRef,
  WorkHourBottomSheetProps
>(({ value = 'last7days', onApply, onReset }, ref) => {
  const sheetRef = useRef<AppBottomSheetRef>(null);
  const { colors } = useTheme();
  const { setWorkHourState, workHourState } = useZustandHomeInternal();
  const [selected, setSelected] = useState<WorkhourKey>(value);
  useImperativeHandle(ref, () => ({
    present: () => sheetRef.current?.present(),
    dismiss: () => sheetRef.current?.dismiss(),
    close: () => sheetRef.current?.close(),
  }));

  const options: Array<{ key: WorkhourKey; label: string }> = useMemo(
    () => [
      { key: 'last7days', label: 'Last 7 days' },
      { key: 'thismonth', label: 'This month' },
      { key: 'lastmonth', label: 'Last month' },
    ],
    [],
  );

  const handleReset = () => {
    setWorkHourState('last7days');
    onReset?.();
    sheetRef.current?.dismiss();
  };

  const handleApply = () => {
    setWorkHourState(selected);
    sheetRef.current?.dismiss();
  };
  const handleDismiss = () => {
    setWorkHourState(workHourState);
    setSelected(workHourState);
  };
  return (
    <BottomSheet
      onDismiss={handleDismiss}
      ref={sheetRef}
      initialIndex={0}
      contentMode='view'
    >
      <Box px={20} pt={8} pb={16}>
        {options.map((opt, idx) => (
          <Box key={opt.key} mb={idx < options.length - 1 ? 12 : 0}>
            <Pressable
              onPress={() => setSelected(opt.key)}
              style={({ pressed }) => [
                { opacity: pressed ? 0.7 : 1 },
                { paddingVertical: 10 },
              ]}
            >
              <Box flexDirection='row' alignItems='center' gap={12}>
                <Box
                  width={18}
                  height={18}
                  borderRadius={9}
                  borderWidth={2}
                  borderColor={selected === opt.key ? '#E08050' : colors.border}
                  alignItems='center'
                  justifyContent='center'
                >
                  {selected === opt.key ? (
                    <Box
                      width={8}
                      height={8}
                      borderRadius={4}
                      backgroundColor='#E08050'
                    />
                  ) : null}
                </Box>
                <Text fontSize={16} color={colors.text}>
                  {opt.label}
                </Text>
              </Box>
            </Pressable>

            {idx < options.length - 1 ? (
              <Box height={1} backgroundColor={colors.border} mt={10} />
            ) : null}
          </Box>
        ))}

        <Box
          flexDirection='row'
          justifyContent='space-between'
          mt={20}
          gap={12}
        >
          <Pressable
            onPress={handleReset}
            style={({ pressed }) => [
              {
                flex: 1,
                paddingVertical: 12,
                borderRadius: 24,
                borderWidth: 1,
                borderColor: '#E08050',
                alignItems: 'center',
                backgroundColor: pressed ? '#FFF4EE' : 'transparent',
              },
            ]}
          >
            <Text fontSize={16} fontWeight='semibold' color='#E08050'>
              Reset
            </Text>
          </Pressable>

          <Pressable
            onPress={handleApply}
            style={({ pressed }) => [
              {
                flex: 1,
                paddingVertical: 12,
                borderRadius: 24,
                alignItems: 'center',
                backgroundColor: pressed ? '#cf6e3f' : '#E08050',
              },
            ]}
          >
            <Text fontSize={16} fontWeight='semibold' color='#FFFFFF'>
              Apply
            </Text>
          </Pressable>
        </Box>
      </Box>
    </BottomSheet>
  );
});

WorkHourBottomSheet.displayName = 'WorkHourBottomSheet';
export default WorkHourBottomSheet;
