import React, { useEffect } from 'react';
import { StyleSheet, BackHandler } from 'react-native';
import { useTheme } from '@react-navigation/native';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import { FontSize } from '@/theme/fonts';
import ChevronRight from '@/components/common/Icons/ChevronRight';
import { useTranslation } from 'react-i18next';

export interface GenderFieldProps {
  value?: 'Male' | 'Female';
  onChange: (val: 'Male' | 'Female') => void;
}

export function GenderField({ value, onChange }: GenderFieldProps) {
  const { colors } = useTheme();
  const [open, setOpen] = React.useState(false);
  const { t } = useTranslation('personalData');

  // Handle back button press to close dropdown
  useEffect(() => {
    const backAction = () => {
      if (open) {
        setOpen(false);
        return true;
      }
      return false;
    };

    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      backAction,
    );
    return () => backHandler.remove();
  }, [open]);

  return (
    <Box gap={6} mb={12}>
      <Text fontSize={FontSize.MEDIUM} color={colors.text}>
        {t('labels.gender')}
      </Text>
      <Box position='relative' zIndex={open ? 10 : 5}>
        <Box
          accessibilityRole='button'
          accessibilityLabel='Gender'
          accessibilityState={{ expanded: open }}
          onPress={() => setOpen(prev => !prev)}
          px={12}
          py={14}
          borderRadius={12}
          borderWidth={1}
          flexDirection='row'
          alignItems='center'
          justifyContent='space-between'
          backgroundColor={colors.background}
          borderColor={colors.border}
        >
          <Text
            fontSize={FontSize.MEDIUM}
            color={value ? colors.text : colors.textSecondary}
          >
            {value ?? t('labels.selectGender')}
          </Text>
          <ChevronRight size={16} color={colors.textSecondary} />
        </Box>
        {open ? (
          <Box
            position='absolute'
            left={0}
            right={0}
            mt={-2}
            borderRadius={12}
            borderWidth={1}
            style={[
              styles.menu,
              { backgroundColor: colors.surface, borderColor: colors.border },
            ]}
          >
            {(['Male', 'Female'] as const).map(option => (
              <Box
                key={option}
                accessibilityRole='button'
                accessibilityState={{ selected: value === option }}
                px={12}
                py={12}
                onPress={() => {
                  onChange(option);
                  setOpen(false);
                }}
                style={[
                  value === option && { backgroundColor: colors.background },
                ]}
              >
                <Text fontSize={FontSize.MEDIUM}>{option}</Text>
              </Box>
            ))}
          </Box>
        ) : null}
      </Box>
    </Box>
  );
}

const styles = StyleSheet.create({
  menu: {
    position: 'absolute',
    top: '100%',
    overflow: 'hidden',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
  },
});
