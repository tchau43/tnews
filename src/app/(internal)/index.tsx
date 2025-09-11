import { Box } from "@/components/common/Layout/Box";
import { Text } from "@/components/common/Text/Text";
import { SafeAreaView } from "react-native-safe-area-context";

const InternalScreen = () => {
  return (
    <SafeAreaView>
    <Box>
      <Text>Internal</Text>
    </Box>
    </SafeAreaView>
  );
};

export default InternalScreen;