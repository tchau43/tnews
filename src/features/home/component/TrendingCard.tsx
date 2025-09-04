import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import React from 'react';
import { StyleSheet, Image, Pressable } from 'react-native';
import { useTheme } from '@react-navigation/native';

const TrendingCard = ({ item, rank }) => {
    const { colors } = useTheme();
    // rankText: {
    //     fontSize: 18,
    //         fontWeight: '700',
    //         color: '#9AA4B2',
    // },
    return (
        <Pressable
            style={({ pressed }) => [styles.row, pressed && { opacity: 0.9 }]}
        >
            <Box style={styles.rankBox}>
                <Text fontSize={20}
                      color={item.rank === 1 ? colors.error : item.rank === 2 ? '#FFBE4C' : '#C1C7D0'}
                      style={{ fontWeight: '700' }}
                >
                    {item.rank.toString().padStart(2, '0')}
                </Text>
            </Box>
            <Box flex={1}
                 padding={12}>
                <Box flexDirection={'row'}
                     alignItems={'center'}
                     marginBottom={6}
                     gap={8}
                >
                    <Image source={{ uri: item.authorAvatar }} style={styles.avatar}/>
                    <Text style={styles.author} numberOfLines={1}>
                        {item.author}
                    </Text>
                </Box>

                <Text style={styles.title} numberOfLines={2}>
                    {item.title}
                </Text>

                <Box style={styles.metaRow}>
                    <Text style={styles.meta}>{item.timeText}</Text>
                    <Box style={styles.dot}/>
                    <Text style={styles.meta}>{item.category}</Text>
                </Box>
            </Box>;
        </Pressable>
    )
        ;
};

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


    card: {
        flex: 1,
        padding: 12,

    },

    avatar: {
        width: 20,
        height: 20,
        borderRadius: 10,
        backgroundColor: '#E5E7EB',
    },
    author: {
        flex: 1,
        fontSize: 13,
        color: '#6B7280',
        fontWeight: '600',
    },
    title: {
        fontSize: 16,
        lineHeight: 18,
        color: '#111827',
        fontWeight: '700',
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

export default TrendingCard;