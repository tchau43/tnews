import React from 'react';
import { StyleSheet } from 'react-native';
import { useTheme } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import { GoBackButton } from '@/components/common/Header/HeaderGoBack';

interface OTHeaderProps {
  title?: string;
  onBack?: () => void;
  showBackButton?: boolean;
  rightElement?: React.ReactNode;
}

export default function OTHeader({
  title,
  onBack,
  showBackButton = true,
  rightElement,
}: OTHeaderProps) {
  const { colors } = useTheme();
  const { t } = useTranslation('overtime');

  const headerTitle = title || t('title.otRequestHistory');

  return (
    <Box
      flexDirection='row'
      alignItems='center'
      paddingX={16}
      paddingY={12}
      style={[styles.header, { borderBottomColor: colors.border }]}
    >
      {showBackButton && <GoBackButton onBack={onBack} />}
      <Box flex={1} alignItems='center' mr={showBackButton ? 40 : 0}>
        <Text fontSize={18} fontWeight='semibold' color={colors.text}>
          {headerTitle}
        </Text>
      </Box>
      {rightElement && (
        <Box position='absolute' right={16}>
          {rightElement}
        </Box>
      )}
    </Box>
  );
}

const styles = StyleSheet.create({
  header: {
    borderBottomWidth: 1,
    minHeight: 56,
  },
});
