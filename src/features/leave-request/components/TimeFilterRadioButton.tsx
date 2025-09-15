import React from 'react';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import { BorderRadius } from '@/theme/borderRadius';
import { FontSize } from '@/theme/fonts';
import { useTheme } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';
import { TouchableOpacity } from 'react-native';
import { TIME_FILTERS } from '../types/types';
import type { TimeFilter } from '../types/types';

const TimeFilterRadioButton = ({
  time,
  isSelected,
  onSelect,
}: {
  time: TimeFilter;
  isSelected: boolean;
  onSelect: (time: TimeFilter) => void;
}) => {
  const { t } = useTranslation('leaveRequest');
  const { colors: themeColors } = useTheme();

  const times = Object.values(TIME_FILTERS);
  const isLast = time === times[times.length - 1];

  const handleSelect = () => {
    onSelect(time);
  };

  return (
    <TouchableOpacity onPress={handleSelect}>
      <Box
        height={42}
        flexDirection='row'
        alignItems='center'
        gap={8}
        paddingBottom={16}
        borderBottom={1}
        borderColor={themeColors.border}
        marginBottom={isLast ? 0 : 16}
      >
        {isSelected ? (
          <Box
            boxSize={16}
            border={5}
            borderColor={'#D86024'}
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
          {t(`historyScreen.timeFilters.${time}`)}
        </Text>
      </Box>
    </TouchableOpacity>
  );
};

export default TimeFilterRadioButton;
