import { TouchableOpacity } from 'react-native';
import { Box } from '@/components/common/Layout/Box';
import { useTheme } from '@react-navigation/native';
import IconMoreDetail from '@/assets/icons/IconMoreDetail';

type Props = {
  onPress?: () => void;
};

export function MoreButton({ onPress }: Props) {
  const { colors } = useTheme();
  return (
    <TouchableOpacity
      style={{
        width: 44,
        height: 44,
        borderRadius: 20,
        backgroundColor: colors.card,
        alignItems: 'center',
        justifyContent: 'center',
      }}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <IconMoreDetail width={25} height={25} color={colors.text} />
    </TouchableOpacity>
  );
}

