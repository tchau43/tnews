import React from "react";
import {Box} from "@/components/common/Layout/Box";
import {Text} from '@/components/common/Text/Text'
import {TouchableOpacity, StyleSheet} from "react-native";
import {FontAwesome} from "@expo/vector-icons";
import { useTheme } from '@react-navigation/native';

type HeaderProps = {
    greeting?: string;
    name: string;
    onPressNotification?: () => void;
    hasNotification?: boolean;
};

export const HeaderHome: React.FC<HeaderProps> = ({
                                                      greeting = "Good Morning!",
                                                      name,
                                                      onPressNotification,
                                                      hasNotification = false,
                                                  }) => {
    const {colors} = useTheme()
    return (
        <Box
            flexDirection={'row'}
            justifyContent={'space-between'}
            alignItems={'center'}
            paddingTop={10}
        >
            <Box>
                <Text
                    fontFamily="Inter"
                    fontSize={20}
                    style={{
                        fontWeight: 700
                    }}
                >{greeting}</Text>
                <Text
                    fontFamily={'Regular'}
                    fontSize={14}
                    style={{
                        fontWeight: 400
                    }}
                >{name}</Text>
            </Box>

            <TouchableOpacity
                style={styles.iconWrapper}
                onPress={onPressNotification}
                activeOpacity={0.7}
            >
                {/*<Bell color="black" size={22}/>*/}
                <FontAwesome name="bell" size={22} color="black"/>
                {hasNotification && <Box style={styles.badge}/>}
            </TouchableOpacity>
        </Box>
    );
};

const styles = StyleSheet.create({
    container: {
        paddingHorizontal: 16,
        paddingVertical: 12,
        backgroundColor: "#F9FAFB",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
    },
    greeting: {
        fontSize: 16,
        fontWeight: "600",
        color: "#111827",
    },
    name: {
        fontSize: 13,
        color: "#6B7280",
        marginTop: 2,
    },
    iconWrapper: {
        position: "relative",
        padding: 6,
    },
    badge: {
        position: "absolute",
        right: 4,
        top: 4,
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: "#EF4444", // đỏ
    },
});
