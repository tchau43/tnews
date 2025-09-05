import React from 'react';
import { View, TextInput, TouchableOpacity } from 'react-native';
import { Text } from '@/components/common/Text/Text';
import { useTheme } from '@react-navigation/native';
import { Feather } from '@expo/vector-icons';

interface SearchBarProps {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  value,
  onChangeText,
  placeholder = 'Search your problems',
}) => {
  const { colors } = useTheme();

  return (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: colors.surface,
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
      <Feather
        name='search'
        size={20}
        color={colors.textSecondary}
        marginRight={12}
      />
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={colors.textTertiary}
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
          style={{
            padding: 4,
          }}
        >
          <Text fontSize={16} color={colors.textSecondary}>
            ✕
          </Text>
        </TouchableOpacity>
      )}
    </View>
  );
};
