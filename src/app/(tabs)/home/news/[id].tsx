// app/(tabs)/home/news/[id].tsx
import { useLocalSearchParams } from 'expo-router';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import { Ionicons } from '@expo/vector-icons';
import { Image } from 'react-native';
import UpNextList, { UpNextItemType } from '@/features/news/components/UpNextList/UpNextList';
import { ScrollView } from 'react-native';
import {router } from 'expo-router';
import Button from '@/components/common/Button';
const NewsDetailsScreen = () =>  {

    const upNextMock: UpNextItemType[] = [
        {
        id: 'nx-1',
        title: 'Elon Musk may be on the brink of achieving the impossible: S...',
        image: require('@/assets/images/upNext1.png'),
        timeAgo: '2 hours ago',
        category: 'World',
        },
        {
        id: 'nx-2',
        title: 'The US now considers these cartels and gangs terrorist gro...',
        image: require('@/assets/images/upNext2.png'),
        timeAgo: '11 hours ago',
        category: 'World',
        },
        {
        id: 'nx-3',
        title: 'Barcelona player Mapi León denies ‘touching the private pa...',
        image: require('@/assets/images/upNext3.png'),
        timeAgo: '23 hours ago',
        category: 'World',
        },
      ];
    const handleBack = () => {
    router.back();
    }
return (
    <ScrollView >
        <Box bgColor="#F6F8FA" w="100%" h="100%" px={24} py={60} pb={20}  >
            {/* Top navigation */}
            <Box flexDirection='row' justifyContent='space-between' alignItems='center' mb={27} bgColor="transparent">
                <Box onPress={handleBack} backgroundColor="white" padding={10} rounded={50} >
                    <Ionicons name="arrow-back" size={ 24} color={"black"} fontWeight="bold" />
                {/* <Button text="return" /> */}
                </Box>
                <Text fontSize={25} fontWeight='bold' >News Detail</Text>
                <Box backgroundColor="white" padding={10} rounded={50}>
                    <Ionicons name="apps" size={ 24} color={"black"} fontWeight="bold"/>

                </Box>
            </Box>
            {/* Content */}
            <Box>
                <Box marginBottom={24}>
                <Image
                    source={require('@/assets/images/newDetails1.png')}
                    style={{ width: "100%", height: 224, borderRadius: 16 }}

                    resizeMode="cover"
                />

                </Box>
                <Box mb={16}>
                    <Box mb={8}>
                        <Box flexDirection='row' alignItems='center'>
                            <Image
                                source={require('@/assets/images/iconNews.png')}
                                style={{ width: 24, height: 24, borderRadius: 50,marginRight:8 }}

                                resizeMode="cover"
                            />
                            <Box mr={8}>
                                <Text fontSize={16} fontWeight='bold' >BBC News</Text>
                            </Box>
                            <Box>
                                <Text fontSize={16} fontWeight='bold' color={"#40C4AA"}>Following</Text>
                            </Box>
                        </Box>
                        <Box>
                            <Text fontSize={27} fontWeight='bold'>
                                Lewis Hamilton feels ‘invigorated’ ahead of new F1 season for Ferrari
                            </Text>
                        </Box>
                    </Box>
                    <Box>
                        <Text fontSize={16} color="#818898">Lewis Hamilton says he feels “full of life” and “invigorated” as he prepares to start his new Ferrari adventure this season.</Text>
                    </Box>
                </Box>
            </Box>
            {/* List Post */}
            <Box>
                <Box >
                    <Text fontSize={16} fontWeight='bold'>
                        Up Next
                    </Text>
                    <Box w="100%" mt={16}>
                    <UpNextList
                        items={upNextMock}
                        />
                    </Box>
                </Box>


            </Box>
        </Box>
    </ScrollView>
);
}

export default  NewsDetailsScreen;