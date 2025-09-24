import { Box } from '@/components/common/Layout/Box';
import { useTheme } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';
import { Image, TouchableOpacity } from 'react-native';
import NewsDetailText from '../Text/NewsDetailText';
import { UpNextItemType } from './UpNextList';
import React, { useCallback } from 'react';
import { useRouter } from 'expo-router';
import { FontSize } from '@/theme/fonts';
import { BorderRadius } from '@/theme/borderRadius';
const UpNextItem = (item: UpNextItemType) => {
  const { t } = useTranslation('newsdetails');
  const { colors } = useTheme();
  const router = useRouter();

  const { image, title, timeAgo, timeRead } = item;

  const navigateToNewsDetail = useCallback(() => {
    router.push(`/news/${item.id}`);
  }, [item.id, router]);

  return (
    <TouchableOpacity onPress={navigateToNewsDetail} activeOpacity={0.7}>
      <Box
        flexDirection='row'
        gap={12}
        p={12}
        rounded={BorderRadius.SEMI_LARGE}
        backgroundColor={colors.background}
        alignItems='center'
      >
        <Image
          source={typeof image === 'string' ? { uri: image } : image}
          style={{ width: 80, height: 80, borderRadius: BorderRadius.MEDIUM }}
        />

        <Box flex={1}>
          <Box mb={8}>
            <NewsDetailText
              numberOfLines={2}
              ellipsizeMode='tail'
              fontWeight='bold'
              fontSize={FontSize.LARGE}
              color={colors.text}
            >
              {title.trim()}
            </NewsDetailText>
          </Box>
          <NewsDetailText
            color={colors.textSecondary}
            fontSize={FontSize.SMALL}
          >
            {t('hoursAgo', { count: timeAgo })} •{' '}
            {t('minsRead', { count: timeRead })}
          </NewsDetailText>
        </Box>
      </Box>
    </TouchableOpacity>
  );
};

export default UpNextItem;
