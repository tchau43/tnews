import React from 'react';
import {
    Image,
    StyleSheet,
    FlatList,
    Pressable,
} from 'react-native';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import TrendingCard from '@/features/home/component/TrendingCard';

type TrendingItem = {
    id: string;
    rank: number;         // 1,2,3...
    author: string;
    authorAvatar: string; // url
    title: string;
    timeText: string;     // "12 hours ago"
    category: string;     // "World"
};

type Props = {
    title?: string;
    data: TrendingItem[];
    onPressItem?: (item: TrendingItem) => void;
    onPressSeeAll?: () => void;
    style?: any;
};

export function TrendingNewsSection({
                                        title = 'Trending News',
                                        data,
                                        onPressItem,
                                        onPressSeeAll,
                                        style,
                                    }: Props) {
    return (
        <Box style={[styles.section, style]}>
            <Box style={styles.header}>
                <Text style={styles.headerTitle}>{title}</Text>
                <Pressable onPress={onPressSeeAll} hitSlop={8}>
                    <Text style={styles.seeAll}>See All</Text>
                </Pressable>
            </Box>

            {/* List */}
            <FlatList
                data={data}
                keyExtractor={(it) => it.id}
                scrollEnabled={false}
                ItemSeparatorComponent={() => <Box style={{ height: 10 }}/>}
                renderItem={({ item }) => (

                    <TrendingCard item={item}/>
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
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: '#111827',
    },
    seeAll: {
        fontSize: 14,
        color: '#3B82F6',
        fontWeight: '600',
    },

    row: {
        flexDirection: 'row',
        backgroundColor: '#FFFFFF',
        borderRadius: 20,
        alignItems: 'stretch',
        gap: 10,
    },
    rankBox: {
        width: 42,
        borderRadius: 12,
        paddingTop: 12,
        alignItems: 'center',
        justifyContent: 'start',
    },
    rankText: {
        fontSize: 18,
        fontWeight: '700',
        color: '#9AA4B2',
    },

    card: {
        flex: 1,
        padding: 12,

    },
    topRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 6,
        gap: 8,
    },
    avatar: {
        width: 20,
        height: 20,
        borderRadius: 10,
        backgroundColor: '#E5E7EB',
    },
    author: {
        flex: 1,
        fontSize: 12,
        color: '#6B7280',
        fontWeight: '600',
    },
    title: {
        fontSize: 14,
        lineHeight: 18,
        color: '#111827',
        fontWeight: '600',
        marginBottom: 8,
    },
    metaRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    meta: {
        fontSize: 12,
        color: '#6B7280',
    },
    dot: {
        width: 4,
        height: 4,
        borderRadius: 2,
        backgroundColor: '#9CA3AF',
        marginHorizontal: 6,
    },
});
