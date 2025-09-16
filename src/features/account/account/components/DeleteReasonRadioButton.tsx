import React from 'react';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import { BorderRadius } from '@/theme/borderRadius';
import { FontSize } from '@/theme/fonts';
import { useTheme } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';
import { TouchableOpacity } from 'react-native';
import {
  DELETE_REASONS,
  type DeleteReason,
} from '../types/deleteAccount.types';

const DeleteReasonRadioButton = ({
  reason,
  isSelected,
  onSelect,
}: {
  reason: DeleteReason;
  isSelected: boolean;
  onSelect: (reason: DeleteReason) => void;
}) => {
  const { t } = useTranslation('account');
  const { colors } = useTheme();

  const handleSelect = () => {
    onSelect(reason);
  };

  return (
    <TouchableOpacity
      onPress={handleSelect}
      accessibilityRole='radio'
      accessibilityState={{ selected: isSelected }}
      accessibilityLabel={t(`deleteAccount.deleteReasons.${reason}`)}
    >
      <Box
        height={42}
        flexDirection='row'
        alignItems='center'
        gap={8}
        paddingBottom={16}
        borderBottom={reason === DELETE_REASONS['other'] ? 0 : 1}
        borderColor={colors.border}
        marginBottom={reason === DELETE_REASONS['other'] ? 0 : 16}
      >
        {isSelected ? (
          <Box
            boxSize={16}
            border={4.8}
            borderColor={colors.primary}
            rounded={BorderRadius.FULL}
          ></Box>
        ) : (
          <Box
            boxSize={16}
            border={1}
            borderColor={colors.palette.greyscale[100]}
            rounded={BorderRadius.FULL}
          ></Box>
        )}
        <Text numberOfLines={1} fontSize={FontSize.LARGE} style={{ flex: 1 }}>
          {t(`deleteAccount.deleteReasons.${reason}`)}
        </Text>
      </Box>
    </TouchableOpacity>
  );
};

export default DeleteReasonRadioButton;
