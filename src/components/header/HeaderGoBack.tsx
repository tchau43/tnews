import { useRouter } from "expo-router";
import { TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useTheme } from '@react-navigation/native';

export function GoBackButton() {
    const router = useRouter();
    const {colors} = useTheme()

    return (
        <TouchableOpacity
            style={{
                width: 40,
                height: 40,
                borderRadius: 20,
                backgroundColor: colors.card,
                alignItems: "center",
                justifyContent: "center",
            }}
            onPress={() => router.back()}
            activeOpacity={0.7}
        >
            <Ionicons name="chevron-back" size={24} color={colors.text} />
        </TouchableOpacity>
    );
}

