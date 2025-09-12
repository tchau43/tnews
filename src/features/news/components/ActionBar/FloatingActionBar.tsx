import BookMark1 from '@/assets/svg/newsDetailsSVG/BookMark1';
import HeartIcon from '@/assets/svg/newsDetailsSVG/HeartIcon';
import { Box } from '@/components/common/Layout/Box';
import NewsDetailText from '@/features/news/components/Text/NewsDetailText';
import { useTheme } from '@react-navigation/native';
import React from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

type Props = {
  onHeartPress: () => void;
  onBookmarkPress: () => void;
  heartCount?: number;
  isLiked: boolean;
  isBookmarked?: boolean;
};

const FloatingActionBar: React.FC<Props> = ({
  onHeartPress,
  onBookmarkPress,
  heartCount = 764,
  isLiked = false,
  isBookmarked = false,
}) => {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();

  return (
    <Box
      position='absolute'
      alignSelf='center'
      w='40%'
      bottom={Math.max(16, insets.bottom + 16)}
      height={60}
      flexDirection='row'
      justifyContent='space-around'
      alignItems='center'
      backgroundColor={colors.surface}
      borderTopColor={colors.separator}
      borderRadius={12}
      zIndex={50}
      // style={{
      //   shadowColor: '#000',
      //   shadowOpacity: 0.008, // mờ nhẹ
      //   shadowRadius: 2, // nhỏ, không loe rộng
      //   shadowOffset: { width: 0, height: 0.1 },
      //   elevation: 2, // cho Android, giữ thấp để không loe
      // }}
    >
      <Box
        flexDirection='row'
        justifyContent='center'
        alignItems='center'
        onPress={onHeartPress}
      >
        <Box
          onPress={onHeartPress}
          justifyContent='center'
          alignItems='center'
          flexDirection='row'
        >
          <HeartIcon
            color={isLiked ? colors.iconHeart : colors.iconUnselected}
            width={30}
            height={30}
          />
          <NewsDetailText color={colors.text}>{heartCount}</NewsDetailText>
        </Box>
      </Box>

      <Box onPress={onBookmarkPress}>
        <BookMark1
          width={24}
          height={24}
          color={isBookmarked ? colors.iconBookMark : colors.iconUnselected}
        />
      </Box>
    </Box>
  );
};

export default FloatingActionBar;
