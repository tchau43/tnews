import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import TextAreaWithCounter from '@/components/common/TextField/TextAreaWithCounter';
import DeleteAccountButton from '@/features/account/account/components/DeleteAccountButton';
import DeleteReasonRadioButton from '@/features/account/account/components/DeleteReasonRadioButton';
import {
  DELETE_REASONS,
  type DeleteReason,
} from '@/features/account/account/types/deleteAccount.types';
import { useKeyboardAwareScroll } from '@/hooks/useKeyboardAwareScroll';
import { BorderRadius } from '@/theme/borderRadius';
import { useTheme } from '@react-navigation/native';
import React, { useCallback, useRef, useState } from 'react';
import type { ScrollView } from 'react-native';
import { useTranslation } from 'react-i18next';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';
import { FontSize } from '@/theme/fonts';

const DeleteAccountScreen = () => {
  const { t } = useTranslation('account');
  const { scrollProps } = useKeyboardAwareScroll({
    bottomOffset: 100,
  });
  const scrollRef = useRef<ScrollView | null>(null);
  const [containerY, setContainerY] = useState(0);
  const [selectedReason, setSelectedReason] = useState<DeleteReason>(
    DELETE_REASONS['noLongerUsing'],
  );
  const [otherReason, setOtherReason] = useState('');

  const { colors: themeColors } = useTheme();

  const handleSelectReason = useCallback((reason: DeleteReason) => {
    setSelectedReason(reason);
  }, []);

  const handleChangeOtherReason = useCallback((otherReason: string) => {
    setOtherReason(otherReason);
  }, []);

  const handleDelete = useCallback(() => {}, []);

  const ensureContainerVisible = (extra: number) => {
    const targetY = Math.max(0, containerY - extra);
    scrollRef.current?.scrollTo?.({ y: targetY, animated: true });
  };

  return (
    <KeyboardAwareScrollView
      ref={scrollRef}
      {...scrollProps}
      keyboardShouldPersistTaps="handled"
      keyboardDismissMode="on-drag"
      style={{ flex: 1, backgroundColor: themeColors.surface }}
    >
      <Box mt={16} px={24} flex={1}>
        <Text
          color={themeColors.textSecondary}
          fontSize={FontSize.MEDIUM}
          style={{ lineHeight: 22 }}
        >
          {t('deleteAccount.subTitle')}
        </Text>

        <Box
          backgroundColor={themeColors.background}
          p={16}
          marginTop={16}
          borderRadius={BorderRadius.LARGE}
          onLayout={(e) => setContainerY(e.nativeEvent.layout.y)}
          pb={selectedReason === DELETE_REASONS.other ? 40 : 16}
        >
          {Object.entries(DELETE_REASONS).map(([key, value]) => (
            <DeleteReasonRadioButton
              key={key}
              reason={value}
              isSelected={value === selectedReason}
              onSelect={handleSelectReason}
            />
          ))}

          {selectedReason === DELETE_REASONS.other && (
            <TextAreaWithCounter
              // label={t('deleteAccount.otherReasonPlaceholder')}
              placeholder={t('deleteAccount.otherReasonPlaceholder')}
              value={otherReason}
              onChangeText={handleChangeOtherReason}
              backgroundColor={themeColors.surface}
              textAreaStyle={{
                height: 132,
              }}
              marginTop={-28}
              onFocus={() => ensureContainerVisible(120)}
            />
          )}
        </Box>

        <DeleteAccountButton onDelete={handleDelete} />
      </Box>
    </KeyboardAwareScrollView>
  );
};

export default DeleteAccountScreen;
