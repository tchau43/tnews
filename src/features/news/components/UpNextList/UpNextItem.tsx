import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import { useTheme } from '@react-navigation/native';
import { Image, TouchableOpacity } from 'react-native';
import { UpNextItemType } from './UpNextList';
const UpNextItem = (item: UpNextItemType) => {
  const theme = useTheme();

  const colors = {
    background: theme.colors.background,
    surface: (theme.colors as any).surface,
    text: theme.colors.text,
    textSecondary: (theme.colors as any).textSecondary,
    link: (theme.colors as any).link,
    separator: (theme.colors as any).separator,
    overlay: (theme.colors as any).overlay,
  };

  const { image, title, timeAgo, category } = item;
  return (
    <TouchableOpacity>
      <Box
        flexDirection='row'
        gap={12}
        p={12}
        rounded={12}
        backgroundColor={colors.surface}
        alignItems='center'
      >
        <Image
          source={image}
          style={{ width: 80, height: 80, borderRadius: 8 }}
        />
        <Box flex={1}>
          <Box mb={8}>
            <Text
              numberOfLines={2}
              ellipsizeMode='tail'
              fontWeight='semibold'
              fontSize={16}
            >
              {title}
            </Text>
          </Box>
          <Text color={colors.textSecondary} fontSize={12}>
            {timeAgo} • {category}
          </Text>
        </Box>
      </Box>
    </TouchableOpacity>
  );
};

export default UpNextItem;
