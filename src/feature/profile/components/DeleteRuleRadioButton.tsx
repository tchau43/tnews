import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import { BorderRadius } from '@/theme/borderRadius';
import { useTheme } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';

const DeleteRuleRadioButton = ({ rule }: { rule: string }) => {
  const { t } = useTranslation('profile');
  const { colors: themeColors } = useTheme();

  return (
    <Box flexDirection='row' alignItems='center' gap={8}>
      <Box
        boxSize={16}
        border={1}
        borderColor={themeColors.border}
        rounded={BorderRadius.FULL}
      ></Box>
      <Text key={rule}>{rule}</Text>
    </Box>
  );
};

export default DeleteRuleRadioButton;
