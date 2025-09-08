import ChevronLeftIcon from '@/assets/icons/svg/ChevronLeftIcon';
import Button from '@/components/common/Button';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import DeleteAccountButton from '@/features/accountSetting/components/DeleteAccountButton';
import DeleteReasonRadioButton from '@/features/accountSetting/components/DeleteReasonRadioButton';
import {
  DELETE_REASONS,
  type DeleteReason,
} from '@/features/accountSetting/types/deleteAccount.types';
import { BorderRadius } from '@/theme/borderRadius';
import { FontSize } from '@/theme/fonts';
import { useTheme } from '@react-navigation/native';
import React, { useCallback, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  TextInput,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const DeleteAccountScreen = () => {
  const { t } = useTranslation('accountSetting');
  console.log(t('deleteAccount'));
  const [selectedReason, setSelectedReason] = useState<DeleteReason>(
    DELETE_REASONS['noLongerUsing'],
  );
  const [otherReason, setOtherReason] = useState('');

  const { colors: themeColors } = useTheme();

  const insets = useSafeAreaInsets();

  const handleSelectReason = useCallback((reason: DeleteReason) => {
    setSelectedReason(reason);
  }, []);

  const handleChangeOtherReason = useCallback((otherReason: string) => {
    setOtherReason(otherReason);
  }, []);

  const handleDelete = useCallback(() => {}, []);

  return (
    <KeyboardAvoidingView
      style={{
        flex: 1,
        paddingTop: insets.top,
        // paddingBottom: 42,
        backgroundColor: themeColors.surface,
      }}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 64 : 0}
    >
      <ScrollView
        contentContainerStyle={{ flexGrow: 1 }}
        keyboardShouldPersistTaps='handled'
      >
        <Box mt={16} px={24} flex={1}>
          {/* <Box
            alignItems='center'
            justifyContent='center'
            position='relative'
            marginBottom={28}
          >
            <Button
              rounded
              variant='tertiary'
              icon={<ChevronLeftIcon />}
              style={{
                position: 'absolute',
                left: 0,
                backgroundColor: themeColors.background,
                borderRadius: BorderRadius.FULL,
              }}
              onPress={() => router.back()}
            />

            <Text fontWeight='bold' fontSize={FontSize.EXTRA_LARGE}>
              {t('deleteAccount.title')}
            </Text>
          </Box> */}

          <Text color={themeColors.textSecondary} fontSize={14}>
            {t('deleteAccount.subTitle')}
          </Text>

          <Box
            backgroundColor={themeColors.background}
            p={16}
            marginTop={16}
            borderRadius={BorderRadius.LARGE}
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
              <TextInput
                style={[
                  styles.textarea,
                  {
                    color: themeColors.text,
                    borderColor: themeColors.border,
                    backgroundColor: themeColors.card,
                  },
                ]}
                value={otherReason}
                onChangeText={text => handleChangeOtherReason(text)}
                placeholder={t('deleteAccount.otherReasonPlaceholder')}
                placeholderTextColor={themeColors.textSecondary}
                multiline
                numberOfLines={3}
                textAlignVertical='top'
                maxLength={200}
              />
            )}
          </Box>

          <DeleteAccountButton onDelete={handleDelete} />
        </Box>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default DeleteAccountScreen;

const styles = StyleSheet.create({
  textarea: {
    borderWidth: 1,
    borderRadius: BorderRadius.MEDIUM,
    paddingVertical: 12,
    paddingHorizontal: 10,
    minHeight: 110,
    fontSize: FontSize.LARGE,
  },
});
