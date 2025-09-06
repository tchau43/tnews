import React from 'react';
import { View, TextInput, TouchableOpacity } from 'react-native';
import { Text } from '@/components/common/Text/Text';
import { useTheme } from '@react-navigation/native';
import { Search01 } from '@/components/common/Icons/Search01';

interface SearchBarProps {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  value,
  onChangeText,
  placeholder,
}) => {
  const { colors } = useTheme();

  return (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: colors.background,
        borderRadius: 40,
        paddingHorizontal: 16,
        paddingVertical: 4,
        marginHorizontal: 20,
        marginVertical: 16,
        borderWidth: 1,
        borderColor: colors.border,
      }}
    >
      {/* <Text
        fontSize={16}
        color={colors.textSecondary}
        style={{ marginRight: 12 }}
      >
        🔍
      </Text> */}
      <Search01
        size={20}
        color={colors.textSecondary}
        style={{ marginRight: 12 }}
      />
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={colors.textTertiary}
        returnKeyType='search'
        style={{
          flex: 1,
          fontSize: 16,
          color: colors.text,
          fontFamily: 'Inter-Regular',
        }}
      />
      {value.length > 0 && (
        <TouchableOpacity
          onPress={() => onChangeText('')}
          accessibilityRole='button'
          accessibilityLabel='Clear search'
          hitSlop={{ top: 8, right: 8, bottom: 8, left: 8 }}
          style={{ padding: 4 }}
        >
          <Text fontSize={16} color={colors.textSecondary}>
            ✕
          </Text>
        </TouchableOpacity>
      )}
    </View>
  );
};
