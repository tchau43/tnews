import React from 'react';
import { ImageBackground, Pressable, StyleSheet } from 'react-native';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import { useTheme } from '@react-navigation/native';

type Props = {
    imageUrl: string;
    category: string;
    title: string;
    timeText: string;
    readTimeText: string;
    onPress?: () => void;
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
    const { colors } = useTheme();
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
                            <Text fontSize={12}
                                  color={colors.palette.greyscale[300]}>{timeText}</Text>
                            <Box
                                width={4}
                                height={4}
                                borderRadius={2}
                                backgroundColor={colors.palette.greyscale[300]}
                            />
                            <Text fontSize={12}
                                  color={colors.palette.greyscale[300]}>{readTimeText}</Text>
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
});
