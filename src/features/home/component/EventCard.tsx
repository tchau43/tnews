import React from 'react';
import { ImageBackground, Pressable, StyleSheet, Text } from 'react-native';
import { Box } from '@/components/common/Layout/Box';

type Props = {
    imageUrl: string;
    category: string;
    title: string;
    timeText: string;       // ví dụ: "Just Now"
    readTimeText: string;   // ví dụ: "5 mins read"
    onPress?: () => void;
    style?: any;
};

export const EventCard: React.FC<Props> = ({
                                               imageUrl,
                                               category,
                                               title,
                                               timeText,
                                               readTimeText,
                                               onPress,
                                               style,
                                           }) => {
    return (
        <Pressable
            accessibilityRole="button"
            accessibilityLabel={title}
            onPress={onPress}
            style={({ pressed }) => [styles.card, style, pressed && { opacity: 0.92 }]}>
            <Box style={styles.imageWrap}>
                <ImageBackground source={{ uri: imageUrl }} style={styles.image} resizeMode="cover">
                    <Box style={styles.content}>
                        <Box style={styles.badge}>
                            <Text style={styles.badgeText}>{category}</Text>
                        </Box>
                        <Text numberOfLines={2} style={styles.title}>
                            {title}
                        </Text>
                        <Box style={styles.metaRow}>
                            <Text style={styles.meta}>{timeText}</Text>
                            <Box style={styles.dot}/>
                            <Text style={styles.meta}>{readTimeText}</Text>
                        </Box>
                    </Box>
                </ImageBackground>
            </Box>
        </Pressable>
    );
};

const styles = StyleSheet.create({
    card: {
        width: '100%',
    },
    imageWrap: {
        borderRadius: 16,
        overflow: 'hidden',
        backgroundColor: '#E5E7EB',
    },
    image: {
        height: 200,
        width: '100%',
        justifyContent: 'flex-end',
    },
    content: {
        padding: 14,
        gap: 8,
        flex: 1
    },
    badge: {
        alignSelf: 'flex-start',
        position: 'absolute',
        top: 20,
        left: 20,
        paddingHorizontal: 10,
        paddingVertical: 6,
        borderRadius: 12,
        backgroundColor: 'rgba(255,255,255,0.35)',
    },
    badgeText: {
        fontSize: 12,
        color: '#ffffff',
        fontWeight: '600',
    },
    title: {
        flex: 1,
        paddingTop: 100,
        fontSize: 16,
        lineHeight: 22,
        color: '#ffffff',
        fontWeight: '700',
    },
    metaRow: {
        marginTop: 2,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    meta: {
        fontSize: 12,
        color: 'rgba(255,255,255,0.85)',
    },
    dot: {
        width: 4,
        height: 4,
        borderRadius: 2,
        backgroundColor: 'rgba(255,255,255,0.85)',
    },
});
