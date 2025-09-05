import React, { useCallback } from 'react';
import type { FC } from 'react';
import {
  FlatList,
  TouchableOpacity,
  StyleSheet,
  View,
  type ListRenderItem,
} from 'react-native';
import { useTheme } from '@react-navigation/native';
import { Text } from '@/components/common/Text/Text';

export type Topic = { id: string; label: string };

type Props = {
  data: Topic[];
  selectedId: string;
  onChange: (id: string) => void;
};

export const HomeTopic: FC<Props> = ({ data, selectedId, onChange }) => {
  const { colors } = useTheme();

  const renderItem = useCallback<ListRenderItem<Topic>>(
    ({ item }) => {
      const active = item.id === selectedId;
      return (
        <TouchableOpacity
          activeOpacity={0.85}
          onPress={() => onChange(item.id)}
          accessibilityRole='button'
          accessibilityState={{ selected: active }}
          style={[
            styles.chip,
            { backgroundColor: active ? colors.primary : colors.card },
          ]}
        >
          <Text fontSize={14} color={active ? colors.onPrimary : undefined}>
            {item.label}
          </Text>
        </TouchableOpacity>
      );
    },
    [selectedId, onChange, colors.primary, colors.card, colors.onPrimary],
  );

  return (
    <FlatList
      data={data}
      horizontal
      showsHorizontalScrollIndicator={false}
      keyExtractor={item => item.id}
      contentContainerStyle={styles.container}
      style={styles.list}
      renderItem={renderItem}
      ItemSeparatorComponent={Separator}
    />
  );
};

const Separator = () => <View style={styles.separator} />;

const styles = StyleSheet.create({
  list: {
    height: 50,
    flexGrow: 0,
    marginBottom: 16,
  },
  container: {
    paddingHorizontal: 16,
  },
  chip: {
    height: 34,
    paddingHorizontal: 14,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
  },
  separator: {
    width: 10,
  },
});
