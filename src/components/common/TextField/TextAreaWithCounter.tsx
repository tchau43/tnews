import React, { forwardRef, memo, useImperativeHandle, useRef, useState } from 'react';
import type { TextInput } from 'react-native';
import { useTheme } from '@react-navigation/native';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import TextField from './TextField';
import type { TextAreaWithCounterProps } from './types';

const TextAreaWithCounter = forwardRef<TextInput, TextAreaWithCounterProps>(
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
      padding,
      paddingHorizontal,
      paddingVertical,
      paddingTop,
      paddingRight,
      paddingBottom,
      paddingLeft,
      margin,
      marginHorizontal,
      marginVertical,
      marginTop,
      marginRight,
      marginBottom,
      marginLeft,
      isRequired,
      ...props
    },
    ref,
  ) => {
    const { colors } = useTheme();
    const [hasBlurred, setHasBlurred] = useState<boolean>(false);
    const innerInputRef = useRef<TextInput | null>(null);

    // Expose the inner input ref to parent
    useImperativeHandle(ref, () => innerInputRef.current as TextInput);

    const characterCount = value?.length || 0;

    const getCounterPositionStyle = () => {
      const baseStyle = {
        position: 'absolute' as const,
        zIndex: 1,
        pointerEvents: 'none' as const,
      };

      switch (counterPosition) {
        case 'bottom-right':
          return { ...baseStyle, bottom: 8, right: 12 };
        case 'top-left':
          return { ...baseStyle, top: 8, left: 12 };
        case 'top-right':
          return { ...baseStyle, top: 8, right: 12 };
        case 'bottom-left':
        default:
          return { ...baseStyle, bottom: 8, left: 12 };
      }
    };

    const isValueEmpty = !value || value.toString().trim().length === 0;
    const shouldShowRequiredError = Boolean(isRequired && hasBlurred && isValueEmpty);

    return (
      <Box
        style={containerStyle}
        onPress={() => {
          innerInputRef.current?.focus?.();
        }}
        h={160 + ((props.error || shouldShowRequiredError) ? 20 : 0)}
        // margin controls
        m={margin}
        mx={marginHorizontal}
        my={marginVertical}
        mt={marginTop}
        mr={marginRight}
        mb={marginBottom}
        ml={marginLeft}
        // padding controls
        p={padding}
        px={paddingHorizontal}
        py={paddingVertical}
        pt={paddingTop}
        pr={paddingRight}
        pb={paddingBottom}
        pl={paddingLeft}
      >
        <Box position='relative'>
          <TextField
            {...props}
            ref={innerInputRef}
            label={label}
            toolTip={
              isRequired ? (
                <Text color={colors.error}>
                  {' '}
                  *
                </Text>
              ) : props.toolTip
            }
            toolTipStyle={props.toolTipStyle}
            placeholder={placeholder}
            value={value}
            onChangeText={onChangeText}
            maxLength={maxLength}
            multiline
            numberOfLines={4}
            textAlignVertical='top'
            onBlur={() => {
              setHasBlurred(true);
              props.onBlur?.();
            }}
            error={props.error ?? (shouldShowRequiredError ? 'Trường này là bắt buộc' : undefined)}
            right={
              showCounter ? (
                <Text
                  fontSize={12}
                  color={counterColor || colors.textSecondary}
                  style={counterStyle}
                >
                  {characterCount}/{maxLength}
                </Text>
              ) : undefined
            }
            iconRightStyle={getCounterPositionStyle()}
            innerInputWrapper={{
              backgroundColor: backgroundColor || colors.card,
              borderRadius: 12,
              minHeight: 132,
              paddingTop: 8,
              alignItems: 'flex-start',
              paddingBottom: showCounter ? 28 : 18, // Tạo space cho counter
              ...textAreaStyle,
            }}
          />
        </Box>
      </Box>
    );
  },
);

TextAreaWithCounter.displayName = 'TextAreaWithCounter';

export default memo(TextAreaWithCounter);
