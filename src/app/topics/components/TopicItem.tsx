import Button from '@/components/common/Button';
import { Box } from '@/components/common/Layout/Box';
import { colors } from '@/theme/colors';
import { TopicItemProps } from '@/types/topic';
import { Text } from "react-native";

export default function TopicItem({name, postNum}: TopicItemProps) {

    const capitalizeFirstLetter = (str: string): string =>  str.charAt(0).toUpperCase() + str.slice(1);

    return (
        <Box mt={18} mx={10} flexDirection='row' justifyContent='space-between' >
            <Box flexDirection="row" justifyContent="flex-start">
                <Box 
                    w={48} 
                    h={48} 
                    borderRadius={24} 
                    bgColor={colors.greyscale[0]}
                    justifyContent="center" 
                    alignItems="center" 
                    mr={10}
                >
                <Text style={{ fontSize: 24, color: colors.greyscale[200]}}>#</Text>
                </Box>

                <Box>
                    <Text style={{ fontWeight: 'bold'}}>{capitalizeFirstLetter(name)}</Text>
                    <Text style={{ color: colors.greyscale[400] }}>{postNum} posts</Text>
                </Box>
            </Box>
            <Box>
                
            </Box>
            <Button
                text="Follow"
                size='small'
                style={{width: '20%'}}
                onPress={() => {
                    console.log('Press Follow');
                }}  
            />
        </Box>
    )
}