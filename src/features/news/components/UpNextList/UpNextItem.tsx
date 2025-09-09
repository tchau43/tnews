import { Box } from '@/components/common/Layout/Box';
import { useTheme } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';
import { Image, TouchableOpacity } from 'react-native';
import NewsDetailText from '../Text/NewsDetailText';
import { UpNextItemType } from './UpNextList';
const UpNextItem = (item: UpNextItemType) => {
  const { t } = useTranslation('newsdetails');
  const theme = useTheme();

  const colors = {
    background: theme.colors.background,
    surface: (theme.colors as any).surface,
    text: theme.colors.text,
    textSecondary: theme.colors.textSecondary,
    link: (theme.colors as any).link,
    separator: (theme.colors as any).separator,
    overlay: (theme.colors as any).overlay,
  };

  const { image, title, timeAgo, category, timeRead } = item;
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
            <NewsDetailText
              numberOfLines={2}
              ellipsizeMode='tail'
              fontWeight='bold'
              fontSize={16}
              color={colors.textSecondary}
            >
              {title}
            </NewsDetailText>
          </Box>
          <NewsDetailText color={colors.textSecondary} fontSize={12}>
            {timeAgo} {t('time')} • {timeRead} {t('minsRead')}
          </NewsDetailText>
        </Box>
      </Box>
    </TouchableOpacity>
  );
};

export default UpNextItem;
