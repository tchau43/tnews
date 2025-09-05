import React from 'react';
import { Entypo } from '@expo/vector-icons';
import { Image } from 'react-native';
import { HighlightedTitle } from './HighlightedTitle';
import { Box } from '@/components/common/Layout/Box';
import { colors } from '@/theme/colors';
import { BorderRadius } from '@/theme/borderRadius';
import { Text } from '@/components/common/Text/Text';
import { useTheme } from '@react-navigation/native';

const NewsCard = ({
  id,
  imageUrl,
  title,
  authorName,
  readMins,
  searchText,
}: {
  id: number;
  imageUrl: string;
  title: string;
  authorName: string;
  readMins: number;
  searchText?: string;
}) => {
  const { colors: themeColors } = useTheme();

  return (
    <Box
      flexDirection='row'
      gap={14}
      alignItems='center'
      justifyContent='space-between'
      padding={12}
      backgroundColor={colors.white}
      borderRadius={12}
    >
      <Image
        source={{
          uri: imageUrl,
        }}
        style={{
          width: 80,
          height: 80,
          borderRadius: BorderRadius.MEDIUM,
        }}
      />

      <Box flex={1}>
        <HighlightedTitle title={title} searchText={searchText} />
        <Box flexDirection='row' alignItems='center' gap={2} marginTop={6}>
          <Text fontSize={12} color={colors.greyscale[400]}>
            by {authorName}
          </Text>
          <Entypo name='dot-single' size={18} color={colors.greyscale[400]} />
          <Text fontSize={12} color={colors.greyscale[400]}>
            {readMins} mins read
          </Text>
        </Box>
      </Box>
    </Box>
  );
};

export default NewsCard;
