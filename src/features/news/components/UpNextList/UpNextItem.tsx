import { Box } from '@/components/common/Layout/Box';
import { useTheme } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';
import { Image, TouchableOpacity } from 'react-native';
import NewsDetailText from '../Text/NewsDetailText';
import { UpNextItemType } from './UpNextList';
const UpNextItem = (item: UpNextItemType) => {
  const { t } = useTranslation('newsdetails');
  const { colors } = useTheme();

  const { image, title, timeAgo, timeRead } = item;
  return (
    <TouchableOpacity>
      <Box
        flexDirection='row'
        gap={12}
        p={12}
        rounded={12}
        backgroundColor={colors.background}
        alignItems='center'
      >
        <Image
          source={typeof image === 'string' ? { uri: image } : image}
          style={{ width: 80, height: 80, borderRadius: 8 }}
        />

        <Box flex={1}>
          <Box mb={8}>
            <NewsDetailText
              numberOfLines={2}
              ellipsizeMode='tail'
              fontWeight='bold'
              fontSize={16}
              color={colors.text}
            >
              {title}
            </NewsDetailText>
          </Box>
          <NewsDetailText color={colors.textSecondary} fontSize={12}>
            {t('hoursAgo', { count: timeAgo })} •{' '}
            {t('minsRead', { count: timeRead })}
          </NewsDetailText>
        </Box>
      </Box>
    </TouchableOpacity>
  );
};

export default UpNextItem;
