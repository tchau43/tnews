import {
  DELETE_REASONS,
  DeleteReason,
} from '@/app/(tabs)/profile/delete-account';
import Button from '@/components/common/Button';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import { BorderRadius } from '@/theme/borderRadius';
import { FontSize } from '@/theme/fonts';
import { useTheme } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';
import { Pressable } from 'react-native';

const OtherReasonRadioButton = ({
  isSelected,
  onSelect,
  onChangeOtherReason,
}: {
  isSelected: boolean;
  onSelect: (reason: DeleteReason) => void;
  onChangeOtherReason: (otherReason: string) => void;
}) => {
  const { t } = useTranslation('profile');
  const { colors: themeColors } = useTheme();

  const handleSelect = () => {
    onSelect(DELETE_REASONS['other']);
  };

  return (
    <Pressable onPress={handleSelect}>
      <Box
        flexDirection='row'
        alignItems='center'
        gap={8}
        paddingBottom={16}
        borderBottom={1}
        borderColor={themeColors.border}
      >
        {isSelected ? (
          <Box
            boxSize={16}
            border={6}
            borderColor={themeColors.primary}
            rounded={BorderRadius.FULL}
          ></Box>
        ) : (
          <Box
            boxSize={16}
            border={1}
            borderColor={themeColors.border}
            rounded={BorderRadius.FULL}
          ></Box>
        )}
        <Text fontSize={FontSize.LARGE}>
          {t('deleteAccount.deleteReasons.other')}
        </Text>
      </Box>
    </Pressable>
  );
};

export default OtherReasonRadioButton;
