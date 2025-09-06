import ChevronLeftIcon from '@/assets/icons/ChevronLeftIcon';
import Button from '@/components/common/Button';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import DeleteReasonRadioButton from '@/features/profile/components/DeleteReasonRadioButton';
import OtherReasonRadioButton from '@/features/profile/components/OtherReasonRadioButton';
import { BorderRadius } from '@/theme/borderRadius';
import { FontSize } from '@/theme/fonts';
import { Entypo } from '@expo/vector-icons';
import { useTheme } from '@react-navigation/native';
import { useCallback, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  TextInput,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export const DELETE_REASONS = {
  noLongerUsing: 'noLongerUsing',
  foundABetter: 'foundABetter',
  privacyConcerns: 'privacyConcerns',
  tooManyEmailNoti: 'tooManyEmailNoti',
  difficultyNavigating: 'difficultyNavigating',
  sercurityConcerns: 'sercurityConcerns',
  personalReasons: 'personalReasons',
  other: 'other',
} as const;

export type DeleteReason = keyof typeof DELETE_REASONS;

const DeleteAccountScreen = () => {
  const { t } = useTranslation('profile');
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

  return (
    <SafeAreaView style={{ backgroundColor: themeColors.surface, flex: 1 }}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 64 : 0}
      >
        <ScrollView
          contentContainerStyle={{ flexGrow: 1 }}
          keyboardShouldPersistTaps='handled'
        >
          <Box pt={16} px={24} flex={1}>
            <Box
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
                  borderRadius: 9999,
                }}
              />
              <Text fontWeight='bold' fontSize={FontSize.EXTRA_LARGE}>
                {t('deleteAccount.title')}
              </Text>
            </Box>

            <Text color={themeColors.textSecondary} fontSize={14}>
              {t('deleteAccount.subTitle')}
            </Text>

            <Box
              backgroundColor={themeColors.background}
              p={16}
              marginTop={16}
              borderRadius={BorderRadius.LARGE}
              gap={16}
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
                  style={styles.textarea}
                  value={otherReason}
                  onChangeText={setOtherReason}
                  placeholder={t('deleteAccount.otherReasonPlaceholder')}
                  multiline
                  numberOfLines={3}
                  textAlignVertical='top'
                  maxLength={200}
                />
              )}
            </Box>

            <Pressable
              onPress={() => {
                console.log('Press Custom Button');
              }}
            >
              <Text
                color={themeColors.error}
                fontSize={16}
                fontWeight='semibold'
              >
                Delete Account
              </Text>
            </Pressable>
          </Box>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default DeleteAccountScreen;

const styles = StyleSheet.create({
  textarea: {
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: BorderRadius.MEDIUM,
    paddingVertical: 12,
    paddingHorizontal: 10,
    marginBottom: 28,
    minHeight: 110,
    fontSize: FontSize.LARGE,
  },
});
