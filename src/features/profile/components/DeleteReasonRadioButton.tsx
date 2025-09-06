import { DeleteReason } from '@/app/(tabs)/profile/delete-account';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import { BorderRadius } from '@/theme/borderRadius';
import { FontSize } from '@/theme/fonts';
import { useTheme } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';
import { Pressable } from 'react-native';

const DeleteReasonRadioButton = ({
  reason,
  isSelected,
  onSelect,
}: {
  reason: DeleteReason;
  isSelected: boolean;
  onSelect: (reason: DeleteReason) => void;
}) => {
  const { t } = useTranslation('profile');
  const { colors: themeColors } = useTheme();

  const handleSelect = () => {
    onSelect(reason);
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
            border={5}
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
          {t(`deleteAccount.deleteReasons.${reason}`)}
        </Text>
      </Box>
    </Pressable>
  );
};

export default DeleteReasonRadioButton;
