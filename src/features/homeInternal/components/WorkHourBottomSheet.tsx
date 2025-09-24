import BottomSheet from '@/components/common/BottomSheet/BottomSheet';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import {
  useZustandHomeInternal,
  type WorkhourKey,
} from '@/store/newsDetailZustand';
import { useTheme } from '@react-navigation/native';
import type { BottomSheetModal } from '@gorhom/bottom-sheet';
import React, {
  forwardRef,
  useImperativeHandle,
  useMemo,
  useRef,
  useState,
} from 'react';
import { Pressable } from 'react-native';
import { useTranslation } from 'react-i18next';

export type PeriodKey = 'last7days' | 'thismonth' | 'lastmonth';

export interface WorkHourBottomSheetProps {
  value?: WorkhourKey;
  onApply?: (v: WorkhourKey) => void;
  onReset?: () => void;
}

const WorkHourBottomSheet = forwardRef<
  BottomSheetModal,
  WorkHourBottomSheetProps
>(({ value = 'last7days', onApply, onReset }, ref) => {
  const sheetRef = useRef<BottomSheetModal>(null);
  const { colors } = useTheme();
  const { setWorkHourState, workHourState } = useZustandHomeInternal();
  const [selected, setSelected] = useState<WorkhourKey>(value);
  const { t } = useTranslation('homeinternal');

  useImperativeHandle(ref, () => ({
    present: () => sheetRef.current?.present(),
    dismiss: () => sheetRef.current?.dismiss(),
    close: () => sheetRef.current?.close(),
    snapToIndex: (index: number) => sheetRef.current?.snapToIndex(index),
    snapToPosition: (position: string | number) => sheetRef.current?.snapToPosition(position),
    expand: () => sheetRef.current?.expand(),
    collapse: () => sheetRef.current?.collapse(),
    forceClose: () => sheetRef.current?.forceClose(),
  }));

  const options: Array<{ key: WorkhourKey; label: string }> = useMemo(
    () => [
      { key: 'last7days', label: t('last7days') },
      { key: 'thismonth', label: t('thismonth') },
      { key: 'lastmonth', label: t('lastmonth') },
    ],
    [],
  );

  const handleReset = () => {
    setWorkHourState('last7days');
    setSelected('last7days');
    onReset?.();
    sheetRef.current?.dismiss();
  };

  const handleApply = () => {
    onApply?.(selected);
    setWorkHourState(selected);
    sheetRef.current?.dismiss();
  };

  const handleDismiss = () => {
    setSelected(workHourState);
  };

  return (
    <BottomSheet
      ref={sheetRef}
      onDismiss={handleDismiss}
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
              {t('reset')}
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
              {t('apply')}
            </Text>
          </Pressable>
        </Box>
      </Box>
    </BottomSheet>
  );
});

WorkHourBottomSheet.displayName = 'WorkHourBottomSheet';
export default WorkHourBottomSheet;