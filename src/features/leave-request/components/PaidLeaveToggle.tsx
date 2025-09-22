import React, { useState } from 'react';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import ToggleSwitch from '@/components/common/Toggle/ToggleButton';
import { FontSize } from '@/theme/fonts';
import { useTheme } from '@react-navigation/native';

const PaidLeaveToggle = () => {
  const { colors } = useTheme();

  const [showToggle, setShowToggle] = useState<boolean>(true);

  const handleChangeToggle = () => {
    setShowToggle(prev => !prev);
  };

  return (
    <Box
      flexDirection='row'
      justifyContent='space-between'
      alignItems='center'
      pb={16}
    >
      <Box opacity={showToggle ? 1 : 0.3}>
        <Text
          fontSize={FontSize.MEDIUM}
          fontWeight='semibold'
          color={colors.palette.neutral[1]}
          style={{ lineHeight: FontSize.MEDIUM * 1.55 }}
        >
          Use Paid Leave Days
        </Text>
        <Text
          fontSize={FontSize.SMALL}
          color={colors.palette.neutral[2]}
          style={{ lineHeight: FontSize.SMALL * 1.55 }}
        >
          3 paid leave days remaining
        </Text>
      </Box>

      <ToggleSwitch value={showToggle} onToggle={handleChangeToggle} />
    </Box>
  );
};

export default PaidLeaveToggle;
