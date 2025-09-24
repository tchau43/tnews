import React from 'react';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import { TouchableOpacity, Image } from 'react-native';
import { useTheme } from '@react-navigation/native';
import { FontSize } from '@/theme/fonts';

type Props = {
  title?: string;
  hashtag?: string;
  avatarUri?: string;
  onPressAvatar?: () => void;
};

const GreetingHeader: React.FC<Props> = ({
  title = 'Good Morning!',
  hashtag = '#username',
  avatarUri,
  onPressAvatar,
}) => {
  const { colors } = useTheme();
  return (
    <Box flexDirection='row' alignItems='center'>
      <Box flex={1}>
        <Text
          fontWeight='semibold'
          fontSize={FontSize.EXTRA_LARGE}
          style={{ lineHeight: FontSize.EXTRA_LARGE * 1.55 }}
        >
          {title}
        </Text>
        {!!hashtag && (
          <Text
            fontWeight='light'
            fontSize={FontSize.MEDIUM}
            color={colors.textSecondary}
            style={{ lineHeight: FontSize.MEDIUM * 1.55 }}
          >
            #{hashtag}
          </Text>
        )}
      </Box>

      <TouchableOpacity
        onPress={onPressAvatar}
        activeOpacity={onPressAvatar ? 0.7 : 1}
        accessibilityRole={onPressAvatar ? 'button' : undefined}
        accessibilityLabel='Profile avatar'
      >
        <Image
          source={
            avatarUri
              ? { uri: avatarUri }
              : require('@/assets/images/avatar-placeholder.png')
          }
        />
      </TouchableOpacity>
    </Box>
  );
};

export default GreetingHeader;
