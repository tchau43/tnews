// src/features/news/components/Menu/NewsDetailMenu.tsx
import Display from '@/assets/svg/newsDetailsSVG/Display';
import Report from '@/assets/svg/newsDetailsSVG/Report';
import Share1 from '@/assets/svg/newsDetailsSVG/Share1';
import { Box } from '@/components/common/Layout/Box';
import NewsDetailText from '@/features/news/components/Text/NewsDetailText';
import { useTheme } from '@react-navigation/native';
import React from 'react';
import { useTranslation } from 'react-i18next';
type Props = {
  visible: boolean;
  top: number;
  onClose: () => void;
  onShare: () => void;
  onShowDisplay: () => void;
  onShowReport: () => void;
};

const NewsDetailMenu: React.FC<Props> = ({
  visible,
  top,
  onClose,
  onShare,
  onShowDisplay,
  onShowReport,
}) => {
  const { colors } = useTheme();
  const { t } = useTranslation('newsdetails');
  if (!visible) return null;

  return (
    <>
      <Box
        position='absolute'
        top={0}
        right={0}
        left={0}
        bottom={0}
        onPress={onClose}
        backgroundColor='transparent'
      />

      <Box
        position='absolute'
        top={top}
        right={24}
        w={150}
        bgColor={colors.surface}
        borderRadius={12}
        p={12}
        zIndex={200}
        style={{
          shadowColor: '#000',
          shadowOpacity: 0.12,
          shadowRadius: 12,
          shadowOffset: { width: 0, height: 8 },
          elevation: 8,
        }}
      >
        <Box
          onPress={() => {
            onClose(), onShare();
          }}
          flexDirection='row'
          alignItems='center'
          gap={8}
          py={8}
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
        >
          <Share1 width={24} height={24} color={colors.text} />
          {/* <Ionicons name='share-outline' size={20} color={colors.text} /> */}

          <NewsDetailText fontSize={16} color={colors.text}>
            {t('share')}
          </NewsDetailText>
        </Box>

        <Box h={1} bgColor={colors.separator} my={4} />

        <Box
          onPress={() => {
            onShowDisplay(), onClose();
          }}
          flexDirection='row'
          alignItems='center'
          gap={8}
          py={8}
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
        >
          <Display width={24} height={24} color={colors.text} />
          <NewsDetailText fontSize={16} color={colors.text}>
            {t('display')}
          </NewsDetailText>
        </Box>

        <Box h={1} bgColor={colors.separator} my={4} />

        <Box
          onPress={() => {
            onShowReport(), onClose();
          }}
          flexDirection='row'
          alignItems='center'
          gap={8}
          py={8}
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
        >
          <Report width={24} height={24} color={colors.text} />
          <NewsDetailText fontSize={16} color={colors.text}>
            {t('report')}
          </NewsDetailText>
        </Box>
      </Box>
    </>
  );
};

export default NewsDetailMenu;
