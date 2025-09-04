import React from 'react';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import { TouchableOpacity } from 'react-native';
import { FontAwesome } from '@expo/vector-icons';
import { useTheme } from '@react-navigation/native';

type HeaderProps = {
    greeting?: string;
    name: string;
    onPressNotification?: () => void;
    hasNotification?: boolean;
};

export const HeaderHome: React.FC<HeaderProps> = ({
                                                      greeting = 'Good Morning!',
                                                      name,
                                                      onPressNotification,
                                                      hasNotification = false,
                                                  }) => {
    const { colors } = useTheme();
    return (
        <Box
            flexDirection={'row'}
            justifyContent={'space-between'}
            alignItems={'center'}
            paddingTop={10}
        >
            <Box>
                <Text
                    fontSize={20}
                    color={colors.text}
                    style={{
                        fontWeight: 700
                    }}
                >{greeting}</Text>
                <Text
                    fontSize={14}
                    style={{
                        fontWeight: 400
                    }}
                >{name}</Text>
            </Box>

            <TouchableOpacity
                style={{
                    position: 'relative',
                    padding: 10,
                    backgroundColor: colors.card,
                    borderRadius: 50,
                }}
                onPress={onPressNotification}
                activeOpacity={0.7}
                accessibilityRole="button"
                accessibilityLabel="Notifications"
                accessibilityHint="Opens notifications"
            >
                <FontAwesome name="bell" size={22} color={colors.text}/>
                {hasNotification && <Box
                    backgroundColor={colors.error}
                    height={10}
                    width={10}
                    position={'absolute'}
                    top={3}
                    right={3}
                    borderRadius={10}
                />}
            </TouchableOpacity>
        </Box>
    );
};


