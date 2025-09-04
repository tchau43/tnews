import React from 'react';
import type { FC } from 'react';
import { ScrollView, Pressable, StyleSheet } from 'react-native';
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
    return (
        <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={{
                height: 50,
                flexGrow: 0,
                marginBottom: 16
            }}
            contentContainerStyle={styles.container}
        >
            {data.map((item, idx) => {
                const active = item.id === selectedId;
                return (
                    <Pressable
                        key={item.id}
                        onPress={() => onChange(item.id)}
                        accessibilityRole="button"
                        accessibilityState={{ selected: active }}
                        style={({ pressed }) => [
                            styles.chip,
                            active ? {
                                backgroundColor: colors.primary,
                            } : {
                                backgroundColor: colors.palette.greyscale[0]
                            },
                            pressed && { opacity: 0.85 },
                            idx === 0 && { marginLeft: 0 },
                        ]}
                    >
                        <Text
                            style={[styles.label, active && { fontWeight: '600' }]}
                            color={active ? colors.onPrimary : undefined}
                        >
                            {item.label}
                        </Text>
                    </Pressable>
                )
                    ;
            })}
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        paddingHorizontal: 16,
        gap: 10,
    },
    chip: {
        height: 34,
        paddingHorizontal: 14,
        borderRadius: 17,
        alignItems: 'center',
        justifyContent: 'center',

    },
    label: {
        fontSize: 14,

    },
    labelInactive: {
        color: '#6B7280',

    },
    labelActive: {
        color: '#ffffff',
        fontWeight: '600',

    },
});
