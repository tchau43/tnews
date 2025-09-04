import React from 'react';
import {
    Image,
    StyleSheet,
    FlatList,
    Pressable,
} from 'react-native';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import { useTheme } from '@react-navigation/native';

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
    const { colors } = useTheme();
    return (
        <Box style={[styles.section, style]}>
            <Box marginBottom={8}
                 flexDirection={'row'}
                 alignItems={'center'}
                 justifyContent={'space-between'}>
                <Text fontSize={18}
                      color={colors.text}>{title}</Text>
                <Pressable onPress={onPressSeeAll} hitSlop={8}>
                    <Text fontSize={15}
                          color={colors.primaryVariant}
                          style={{
                              fontWeight: '700'
                          }}>See All</Text>
                </Pressable>
            </Box>

            {/* List */}
            <FlatList
                data={data}
                keyExtractor={(it) => it.id}
                scrollEnabled={false}
                ItemSeparatorComponent={() => <Box style={{ height: 10 }}/>}
                renderItem={({ item }) => (
                    <Pressable
                        onPress={() => onPressItem?.(item)}
                        style={{
                            flexDirection: 'row',
                            backgroundColor: colors.card,
                            borderRadius: 20,
                            alignItems: 'stretch',
                            gap: 10,
                        }}
                    >

                        <Box style={styles.rankBox}>
                            <Text style={styles.rankText}>
                                {item.rank.toString().padStart(2, '0')}
                            </Text>
                        </Box>

                        {/* Card */}
                        <Box style={styles.card}>
                            <Box style={styles.topRow}>
                                <Image source={{ uri: item.authorAvatar }} style={styles.avatar}/>
                                <Text style={styles.author} numberOfLines={1}>
                                    {item.author}
                                </Text>
                            </Box>

                            <Text style={{
                                fontSize: 14,
                                lineHeight: 18,
                                color: colors.text,
                                fontWeight: '600',
                                marginBottom: 8,
                            }} numberOfLines={2}>
                                {item.title}
                            </Text>

                            <Box style={styles.metaRow}>
                                <Text style={styles.meta}>{item.timeText}</Text>
                                <Box style={styles.dot}/>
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


    rankBox: {
        width: 42,
        borderRadius: 12,
        paddingTop: 12,
        alignItems: 'center',
        justifyContent: 'flex-start',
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
