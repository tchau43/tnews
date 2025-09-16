import { DateTimePickerModal } from "@/components/common/DateTimePickerModal/DateTimePickerModal";
import { Box } from "@/components/common/Layout/Box";
import { Text } from "@/components/common/Text/Text";
import { useRouter } from "expo-router";
import { useEffect } from "react";

const InternalScreen = () => {
  const router = useRouter();
  useEffect(() => {
    // router.replace('/overtime/otRequest');
    router.replace('/overtime/otRequestHistory');
  }, []);
  return (
    <Box>
      <Text>Internal</Text>
      {/* <DateTimePickerModal visible={true} onClose={() => {}} onConfirm={() => {}} /> */}
    </Box>
  );
};

export default InternalScreen;