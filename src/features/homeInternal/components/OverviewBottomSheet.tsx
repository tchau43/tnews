// src/features/homeInternal/components/OverviewBottomSheet.tsx
import BottomSheet from '@/components/common/BottomSheet/BottomSheet';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import type { OverviewKey } from '@/store/newsDetailZustand';
import { useZustandHomeInternal } from '@/store/newsDetailZustand';
import { useTheme } from '@react-navigation/native';
import type { BottomSheetModal } from '@gorhom/bottom-sheet';
import React, {
  forwardRef,
  useImperativeHandle,
  useRef,
  useState,
} from 'react';
import { Pressable } from 'react-native';
import { useTranslation } from 'react-i18next';

export interface OverviewBottomSheetProps {
  value?: OverviewKey;
  onApply?: (v: OverviewKey) => void;
  onReset?: () => void;
}

const OverviewBottomSheet = forwardRef<
  BottomSheetModal,
  OverviewBottomSheetProps
>(({ value = 'thismonth', onApply, onReset }, ref) => {
  const sheetRef = useRef<BottomSheetModal>(null);
  const { colors } = useTheme();
  const [selected, setSelected] = useState<OverviewKey>(value);
  const { overViewState, setOverviewState } = useZustandHomeInternal();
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

  const items: Array<{ key: OverviewKey; label: string }> = [
    { key: 'thismonth', label: t('thismonth') },
    { key: 'lastmonth', label: t('lastmonth') },
  ];

  const handleReset = () => {
    setOverviewState('thismonth');
    setSelected('thismonth');
    onReset?.();
    sheetRef.current?.dismiss();
  };

  const handleApply = () => {
    onApply?.(selected);
    setOverviewState(selected);
    sheetRef.current?.dismiss();
  };

  const handleDismiss = () => {
    setSelected(overViewState);
  };

  return (
    <BottomSheet
      ref={sheetRef}
      onDismiss={handleDismiss}
    >
      <Box px={20} pt={8} pb={16}>
        {items.map((opt, idx) => (
          <Box key={opt.key} mb={idx < items.length - 1 ? 12 : 0}>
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

            {idx < items.length - 1 ? (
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

OverviewBottomSheet.displayName = 'OverviewBottomSheet';
export default OverviewBottomSheet;