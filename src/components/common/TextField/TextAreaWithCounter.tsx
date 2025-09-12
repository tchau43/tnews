import React, { forwardRef, memo } from 'react';
import { StyleSheet } from 'react-native';
import { useTheme } from '@react-navigation/native';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import TextField from './TextField';
import type { TextAreaWithCounterProps } from './types';

const TextAreaWithCounter = forwardRef<any, TextAreaWithCounterProps>(
  (
    {
      label,
      placeholder,
      value = '',
      onChangeText,
      maxLength = 200,
      containerStyle,
      textAreaStyle,
      counterStyle,
      counterPosition = 'bottom-left',
      showCounter = true,
      counterColor,
      backgroundColor,
      ...props
    },
    ref,
  ) => {
    const { colors } = useTheme();

    const characterCount = value?.length || 0;

    const getCounterPositionStyle = () => {
      const baseStyle = {
        position: 'absolute' as const,
        zIndex: 1,
      };

      switch (counterPosition) {
        case 'bottom-right':
          return { ...baseStyle, bottom: 28, right: 12 };
        case 'top-left':
          return { ...baseStyle, top: 28, left: 12 };
        case 'top-right':
          return { ...baseStyle, top: 28, right: 12 };
        case 'bottom-left':
        default:
          return { ...baseStyle, bottom: 28, left: 12 };
      }
    };

    return (
      <Box style={[containerStyle]}>
        <Box position='relative'>
          <TextField
            {...props}
            ref={ref}
            label={label}
            isRequired={props?.isRequired}
            placeholder={placeholder}
            value={value}
            onChangeText={onChangeText}
            maxLength={maxLength}
            multiline
            numberOfLines={4}
            textAlignVertical='top'
            innerInputWrapper={{
              backgroundColor: backgroundColor || colors.card,
              borderRadius: 12,
              height: 120,
              alignItems: 'flex-start',
              paddingTop: 4,
              paddingBottom: showCounter ? 20 : 12, // Tạo space cho counter
              ...textAreaStyle,
            }}
            // Force placeholder to show immediately
            placeholderTextColor={colors.placeholder}
          />

          {showCounter && (
            <Box style={getCounterPositionStyle()}>
              <Text
                fontSize={12}
                color={counterColor || colors.textSecondary}
                style={counterStyle}
              >
                {characterCount}/{maxLength}
              </Text>
            </Box>
          )}
        </Box>
      </Box>
    );
  },
);

TextAreaWithCounter.displayName = 'TextAreaWithCounter';

export default memo(TextAreaWithCounter);
