import React from "react";
import type {FC} from 'react';
import {ScrollView, Pressable, StyleSheet, View, Text} from "react-native";
import {useTheme} from "@react-navigation/native";

export type Topic = { id: string; label: string };

type Props = {
    data: Topic[];
    selectedId: string;
    onChange: (id: string) => void;
    style?: any;
};

export const HomeTopic: FC<Props> = ({data, selectedId, onChange, style}) => {
    const {colors} = useTheme();
    return (
        <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={{
                height: 50,
                flexGrow: 0,
                marginBottom: 16
            }}
            contentContainerStyle={[styles.container, style]}
        >
            {data.map((item, idx) => {
                const active = item.id === selectedId;
                return (
                    <Pressable
                        key={item.id}
                        onPress={() => onChange(item.id)}
                        style={({pressed}) => [
                            styles.chip,
                            active ? {
                                backgroundColor: colors.primary,
                            } : {
                                backgroundColor: colors.palette.greyscale[0]
                            },
                            pressed && {opacity: 0.85},
                            idx === 0 && {marginLeft: 0},
                        ]}
                    >
                        <Text style={[styles.label, active ? styles.labelActive : styles.labelInactive]}>
                            {item.label}
                        </Text>
                    </Pressable>
                );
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
        alignItems: "center",
        justifyContent: "center",

    },
    chipInactive: {
        // backgroundColor: colors.palette.greyscale[0],
        backgroundColor: '#FFFFFF'
    },
    chipActive: {
        backgroundColor: "#77CBFF",
        borderColor: "#77CBFF",
    },
    label: {
        fontSize: 14,

    },
    labelInactive: {
        color: "#6B7280",

    },
    labelActive: {
        color: "#ffffff",
        fontWeight: "600",

    },
});
