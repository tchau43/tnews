import React from "react";
import {
    Text,
    Image,
    StyleSheet,
    FlatList,
    Pressable,
    Platform, TouchableOpacity,
} from 'react-native';
import {Box} from "@/components/common/Layout/Box";
import { useRouter } from 'expo-router';

type NewsItem = {
    id: string;
    title: string;
    imageUrl: string;
    timeText: string;     // "2 hours ago"
    category: string;     // "World"
};

type SectionProps = {
    title?: string;
    data: NewsItem[];
    onPressItem?: (item: NewsItem) => void;
    onPressSeeAll?: () => void;
    style?: any;
};

export function RecentNewsSection({
                                      title = "Recent News",
                                      data,
                                      onPressItem,
                                      onPressSeeAll,
                                      style,
                                  }: SectionProps) {
    return (
        <Box style={[styles.section, style]}>
            {/* Header */}
            <Box style={styles.header}>
                <Text style={styles.headerTitle}>{title}</Text>
                <TouchableOpacity onPress={onPressSeeAll} >
                    <Text style={styles.seeAll}>See All</Text>
                </TouchableOpacity>
            </Box>

            {/* List */}
            <FlatList
                data={data}
                keyExtractor={(it) => it.id}
                scrollEnabled={false}
                ItemSeparatorComponent={() => <Box style={{ height: 12 }} />}
                renderItem={({ item }) => (
                    <Pressable
                        onPress={() => onPressItem?.(item)}
                        style={({ pressed }) => [styles.card, pressed && { opacity: 0.9 }]}
                    >
                        <Image source={{ uri: item.imageUrl }} style={styles.thumb} />
                        <Box style={styles.cardBody}>
                            <Text numberOfLines={2} style={styles.title}>
                                {item.title}
                            </Text>

                            <Box style={styles.metaRow}>
                                <Text style={styles.meta}>{item.timeText}</Text>
                                <Box style={styles.dot} />
                                <Text style={styles.meta}>{item.category}</Text>
                            </Box>
                        </Box>
                    </Pressable>
                )}
            />
        </Box>
    );
}

const styles = StyleSheet.create({
    section: {
        paddingHorizontal: 16,
        paddingTop: 8,
    },
    header: {
        marginBottom: 8,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: "700",
        color: "#111827",
    },
    seeAll: {
        fontSize: 14,
        color: "#3B82F6",
        fontWeight: "600",
    },

    card: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#FFFFFF",
        borderRadius: 14,
        height: 104,
        padding: 12,
        ...Platform.select({
            ios: {
                shadowColor: "#000",
                shadowOpacity: 0.06,
                shadowRadius: 8,
                shadowOffset: { width: 0, height: 4 },
            },
            android: { elevation: 2 },
        }),
    },
    thumb: {
        width: 80,
        height: 80,
        borderRadius: 10,
        backgroundColor: "#E5E7EB",
        marginRight: 12,
    },
    cardBody: {
        flex: 1,
    },
    title: {
        fontSize: 14,
        lineHeight: 18,
        color: "#111827",
        fontWeight: "600",
        marginBottom: 6,
    },
    metaRow: {
        flexDirection: "row",
        alignItems: "center",
    },
    meta: {
        fontSize: 12,
        color: "#6B7280",
    },
    dot: {
        width: 4,
        height: 4,
        borderRadius: 2,
        backgroundColor: "#9CA3AF",
        marginHorizontal: 6,
    },
});
