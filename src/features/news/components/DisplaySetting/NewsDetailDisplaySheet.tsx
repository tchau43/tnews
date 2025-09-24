import Button from '@/components/common/Button';
import { Box } from '@/components/common/Layout/Box';
import AppBottomSheetModal from '@/features/news/components/BottomSheet/AppBottomSheetModal';
import ListBackground from '@/features/news/components/DisplaySetting/ListBackground';
import ListFont from '@/features/news/components/DisplaySetting/ListFont';
import NewsDetailText from '@/features/news/components/Text/NewsDetailText';
import { BottomSheetModal, BottomSheetView } from '@gorhom/bottom-sheet';
import Slider from '@react-native-community/slider';
import { useTheme } from '@react-navigation/native';
import React, { forwardRef } from 'react';
import { useTranslation } from 'react-i18next';
import { ExploreThemeBg } from '../../types/type';
import { FontSize } from '@/theme/fonts';
type Props = {
  min: number;
  max: number;
  value: number;
  onValueCommit: (v: number) => void;
  font: string;
  onChangeFont: (f: any) => void;
  bg: ExploreThemeBg;
  onChangeBg: (hex: ExploreThemeBg) => void;

  onDismiss?: () => void;
  onReset: () => void;
  onApply: () => void;
  backdropComponent?: any;
};

const NewsDetailDisplaySheet = forwardRef<BottomSheetModal, Props>(
  (
    {
      min,
      max,
      value,
      onValueCommit,
      font,
      onChangeFont,
      bg,
      onChangeBg,
      onDismiss,
      onReset,
      onApply,
      backdropComponent,
    },
    ref,
  ) => {
    const { colors } = useTheme();
    const { t } = useTranslation('newsdetails');
    return (
      <AppBottomSheetModal
        ref={ref}
        enablePanDownToClose
        enableOverDrag={false}
        backdropComponent={backdropComponent}
        enableContentPanningGesture={false}
        onDismiss={onDismiss}
      >
        <BottomSheetView>
          <Box padding={24} gap={24}>
            <Box alignItems='center'>
              <NewsDetailText
                fontSize={FontSize.TITLE}
                fontWeight='bold'
                color={colors.text}
              >
                {t('displaySettings')}
              </NewsDetailText>
            </Box>

            <Box>
              <NewsDetailText
                fontSize={FontSize.LARGE}
                fontWeight='bold'
                color={colors.text}
              >
                {t('font')}
              </NewsDetailText>
              <ListFont value={font as any} onChange={onChangeFont as any} />
            </Box>

            <Box>
              <NewsDetailText
                fontSize={FontSize.LARGE}
                fontWeight='bold'
                color={colors.text}
              >
                {t('fontSize')}
              </NewsDetailText>
              <Slider
                style={{ width: '100%', height: 40 }}
                minimumValue={min}
                maximumValue={max}
                step={1}
                value={value}
                minimumTrackTintColor={colors.borderBackground}
                maximumTrackTintColor='#E5E5E5'
                thumbTintColor={colors.borderBackground}
                onSlidingComplete={onValueCommit}
              />
            </Box>

            <Box>
              <NewsDetailText
                fontSize={FontSize.LARGE}
                fontWeight='bold'
                color={colors.text}
              >
                {t('backgroundColor')}
              </NewsDetailText>
              <ListBackground value={bg} onChange={onChangeBg} />
            </Box>

            <Box flexDirection='row' gap={16} h={48}>
              <Box flex={1}>
                <Button
                  text={t('reset')}
                  variant='secondary'
                  onPress={onReset}
                />
              </Box>
              <Box flex={1}>
                <Button text={t('apply')} variant='primary' onPress={onApply} />
              </Box>
            </Box>
          </Box>
        </BottomSheetView>
      </AppBottomSheetModal>
    );
  },
);

export default NewsDetailDisplaySheet;
