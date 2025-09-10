// app/(tabs)/home/news/[id].tsx
import BookMark1 from '@/assets/svg/newsDetailsSVG/BookMark1';
import ChevronLeft from '@/assets/svg/newsDetailsSVG/ChevronLeft';
import DotCircle from '@/assets/svg/newsDetailsSVG/DotCircle';
import HeartIcon from '@/assets/svg/newsDetailsSVG/HeartIcon';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import NewsDetailDisplaySheet from '@/features/news/components/DisplaySetting/NewsDetailDisplaySheet';
import NewsDetailMenu from '@/features/news/components/Menu/NewsDetailMenu';
import ModalAuthentication from '@/features/news/components/Modal/ModalAuthentication';
import NewsDetailText from '@/features/news/components/Text/NewsDetailText';
import type { UpNextItemType } from '@/features/news/components/UpNextList/UpNextList';
import UpNextList from '@/features/news/components/UpNextList/UpNextList';
import { useNewsDetailZustand } from '@/store/newsDetailZustand';
import { darkTheme, lightTheme } from '@/theme';
import type { FontKey } from '@/types/fonts';
import type { BottomSheetBackdropProps } from '@gorhom/bottom-sheet';
import { BottomSheetBackdrop, BottomSheetModal } from '@gorhom/bottom-sheet';
import {
  ThemeProvider,
  useNavigation,
  useTheme,
} from '@react-navigation/native';
import { router } from 'expo-router';
import React, {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { useTranslation } from 'react-i18next';

import {
  Alert,
  Image,
  ScrollView,
  Share,
  useWindowDimensions,
} from 'react-native';
import RenderHtml from 'react-native-render-html';
const NewsDetailsScreen = () => {
  const { colorScheme } = useNewsDetailZustand();
  const localTheme = useMemo(
    () => (colorScheme === 'dark' ? darkTheme : lightTheme),
    [colorScheme],
  );

  return (
    <ThemeProvider value={localTheme}>
      <NewsDetailsContent />
    </ThemeProvider>
  );
};

const NewsDetailsContent = () => {
  const {
    fontScale,
    setFontScale,
    fontFamily,
    setFontFamily,
    backgroundColor,
    setBackgroundColor,
    colorScheme,
    setColorScheme,
    reset,
  } = useNewsDetailZustand();
  const { t } = useTranslation('newsdetails');
  // UI controls
  const [value, setValue] = useState(16 * fontScale);
  const [currentValue, setCurrentValue] = useState(value);
  const [bg, setBg] = useState(backgroundColor);
  const [font, setFont] = useState<FontKey>(fontFamily);

  const { colors } = useTheme();
  const { width } = useWindowDimensions();

  // Thay thế dòng 37-40
  const htmlContent = `
<p>Lewis Hamilton says he feels "full of life" and "invigorated" as he prepares to start his new <a href="#">Ferrari</a> adventure <a href="#">this season</a>.</p>
<p>The seven-time world champion made the comments in front of his adoring fans at F1's official launch show in London's O2 Arena on Tuesday.</p>
<p>Hamilton received a huge cheer as he walked out on stage with teammate Charles Leclerc and Ferrari team principal Frédéric Vasseur. It was also a chance for Ferrari fans to see the new design for this season's car.</p>
<p>"If I have to choose one word, I was going to say fulfillment – fulfilling my childhood dream of becoming a Formula 1 world champion," Leclerc said when asked to choose one word for the upcoming season.</p>
<p>"But I think the one that fits better is probably honored – honored to be part of this team.</p>
<p>"It's been a dream of mine since being a child, growing up with the red dream. I'm living the dream and I'm just super honored to be part of this team. I'm really, really looking forward to hopefully writing history alongside Lewis (Hamilton)."</p>
<p>Preseason testing is set to begin in Bahrain on February 26, before the new season gets underway with the Australian Grand Prix on March 16.</p>
`;

  const navigation = useNavigation();

  useLayoutEffect(() => {
    const parent = navigation.getParent(); // Tabs navigator
    parent?.setOptions({ tabBarStyle: { display: 'none' } });
    return () => parent?.setOptions({ tabBarStyle: undefined });
  }, [navigation]);

  const isAuthentication = false;
  const [showMenu, setShowMenu] = useState(false);
  const [showModalLogin, setShowModalLogin] = useState(false);
  const [menuPosition, setMenuPosition] = useState({ x: 0, y: 0 });
  const min = 10;
  const max = 20;
  const upNextMock: UpNextItemType[] = [
    {
      id: 'nx-1',
      title: 'Elon Musk may be on the brink of achieving the impossible: S...',
      image: require('@/assets/images/upNext1.png'),
      timeAgo: '2',
      category: 'World',
      timeRead: '6',
    },
    {
      id: 'nx-2',
      title: 'The US now considers these cartels and gangs terrorist gro...',
      image: require('@/assets/images/upNext2.png'),
      timeAgo: '11',
      category: 'World',
      timeRead: '6',
    },
    {
      id: 'nx-3',
      title: 'Barcelona player Mapi León denies ‘touching the private pa...',
      image: require('@/assets/images/upNext3.png'),
      timeAgo: '23',
      category: 'World',
      timeRead: '6',
    },
  ];
  const displaySheetRef = useRef<BottomSheetModal>(null);

  const [social, setSocial] = useState({
    heart: false,
    like: false,
  });

  const handleChangeSocial = (name: keyof typeof social) => {
    setSocial(pre => ({ ...pre, [name]: !pre[name] }));
  };

  const handleBack = () => {
    router.back();
  };
  const handleShowMenu = (event: any) => {
    event.target.measure(
      (
        x: number,
        y: number,
        width: number,
        height: number,
        pageX: number,
        pageY: number,
      ) => {
        setMenuPosition({ x: pageX, y: pageY - 10 });
        setShowMenu(true);
      },
    );
  };

  const handleShowReport = () => {
    setShowMenu(false);
    if (!isAuthentication) {
      setShowModalLogin(true);
    }
  };

  const handleShowDisplay = useCallback(() => {
    // setFont(fontFamily);
    setShowMenu(false);

    displaySheetRef.current?.present();
    // ép về 65% sau khi render/interaction xong
    requestAnimationFrame(() => {
      displaySheetRef.current?.snapToIndex(0);
    });
    // dự phòng nếu máy chậm
    setTimeout(() => displaySheetRef.current?.snapToIndex(0), 65);
  }, []);

  const closeDisplay = useCallback(() => {
    displaySheetRef.current?.dismiss();
  }, []);

  const renderBackdrop = useCallback(
    (props: BottomSheetBackdropProps) => (
      <BottomSheetBackdrop
        {...props}
        appearsOnIndex={0}
        disappearsOnIndex={-1}
        pressBehavior='close'
      />
    ),
    [],
  );

  const colorToThemeMap = {
    '#FFFFFF': 'light', // Trắng → light theme
    '#0D0D12': 'dark', // Đen → dark theme
  };
  const themeToColorMap = {
    light: '#FFFFFF',
    dark: '#0D0D12',
  };

  const handleApply = () => {
    setFontFamily(font);
    setBackgroundColor(bg);
    setValue(currentValue);
    const selectedTheme = colorToThemeMap[bg as keyof typeof colorToThemeMap];
    if (selectedTheme) {
      setColorScheme(selectedTheme as 'light' | 'dark');
    }

    // closeDisplay();
  };

  useEffect(() => {
    setFontScale(value / 16);
  }, [value]);

  const newsData = {
    title: 'News Article',
    url: 'https://example.com',
  };

  const onShare = async () => {
    try {
      const result = await Share.share({
        message: `Check out this news: ${newsData?.title || 'News Article'}`,
        url: newsData?.url || 'https://example.com',
        title: newsData?.title || 'News Article',
      });

      if (result.action === Share.sharedAction) {
        if (result.activityType) {
          // shared with activity type of result.activityType
          console.log('Shared with activity type:', result.activityType);
        } else {
          // shared
          console.log('Shared successfully');
        }
      } else if (result.action === Share.dismissedAction) {
        // dismissed
        console.log('Share dismissed');
      }
      setShowMenu(false);
    } catch (error: any) {
      Alert.alert('Error', error.message);
    }
  };

  return (
    <>
      <ScrollView>
        <Box
          bgColor={colors.background}
          w='100%'
          h='100%'
          px={24}
          py={60}
          pb={20}
          position='relative'
        >
          {/* Top navigation */}
          <Box
            flexDirection='row'
            justifyContent='space-between'
            alignItems='center'
            mb={27}
            bgColor='transparent'
          >
            <Box
              onPress={handleBack}
              backgroundColor={colors.surface}
              padding={10}
              rounded={50}
            >
              <ChevronLeft width={24} height={24} color={colors.text} />
            </Box>

            {/* <NewsDetailText fontSize={25} fontWeight='bold' color={colors.text}>
              News Details
              {title}
            </NewsDetailText> */}
            <Text fontSize={25} fontWeight='bold' color={colors.text}>
              {t('newsDetails')}
            </Text>

            <Box
              onPress={handleShowMenu}
              backgroundColor={colors.surface}
              padding={10}
              rounded={50}
            >
              <DotCircle width={24} height={24} color={colors.text} />
            </Box>
          </Box>

          {/* Content */}
          <Box>
            <Box marginBottom={24}>
              <Image
                source={require('@/assets/images/newDetails1.png')}
                style={{ width: '100%', height: 224, borderRadius: 16 }}
                resizeMode='cover'
              />
            </Box>

            <Box mb={16}>
              <Box mb={8}>
                <Box flexDirection='row' alignItems='center'>
                  <Image
                    source={require('@/assets/images/iconNews.png')}
                    style={{
                      width: 24,
                      height: 24,
                      borderRadius: 50,
                      marginRight: 8,
                    }}
                    resizeMode='cover'
                  />
                  <Box mr={8}>
                    <NewsDetailText
                      fontSize={16}
                      fontWeight='bold'
                      color={colors.text}
                    >
                      BBC News
                    </NewsDetailText>
                  </Box>
                  <Box>
                    {/* <NewsDetailText
                      fontSize={16}
                      fontWeight='bold'
                      color={colors.link}
                    >
                      {t('following')}
                    </NewsDetailText> */}
                    <Text fontSize={16} fontWeight='bold' color={colors.link}>
                      {t('following')}
                    </Text>
                  </Box>
                </Box>
                <Box>
                  <NewsDetailText
                    fontSize={27}
                    fontWeight='bold'
                    color={colors.text}
                  >
                    Dưỡng Hamiltonnnn feels &apos;invigorated&apos; ahead of new
                    F1 season for Ferrari
                  </NewsDetailText>
                </Box>
              </Box>
            </Box>
          </Box>

          <Box mb={16}>
            <RenderHtml
              contentWidth={width}
              source={{ html: htmlContent }}
              defaultTextProps={{ selectable: true }}
              tagsStyles={{
                p: {
                  color: colors.textSecondary,
                  fontSize: 16 * fontScale,
                  fontFamily: font,
                  lineHeight: 16 * fontScale * 1.5,
                  marginBottom: 16,
                  marginTop: 0,
                  padding: 0,
                },
                a: {
                  color: colors.link,
                  textDecorationLine: 'underline',
                },
              }}
              // ← Thêm baseStyle để đảm bảo
              baseStyle={{
                fontSize: 16 * fontScale,
                lineHeight: 16 * fontScale * 1.5,
                color: colors.textSecondary,
              }}
            />
          </Box>

          {/* List Post */}
          <Box>
            <Box>
              <NewsDetailText
                fontSize={16}
                fontWeight='bold'
                color={colors.text}
              >
                {t('upNext')}
              </NewsDetailText>
              <Box w='100%' mt={16}>
                <UpNextList items={upNextMock} />
              </Box>
            </Box>
          </Box>

          <NewsDetailMenu
            visible={showMenu}
            top={menuPosition.y}
            onClose={() => setShowMenu(false)}
            onShare={onShare}
            onShowDisplay={handleShowDisplay}
            onShowReport={handleShowReport}
          />
        </Box>
      </ScrollView>

      <ModalAuthentication
        visible={showModalLogin}
        onClose={() => setShowModalLogin(false)}
      />

      <NewsDetailDisplaySheet
        ref={displaySheetRef}
        min={min}
        max={max}
        value={value}
        onValueCommit={setCurrentValue}
        font={font}
        onChangeFont={setFont}
        bg={bg}
        onChangeBg={setBg}
        onDismiss={() => {
          setFont(fontFamily);
          setBg(themeToColorMap[colorScheme]);
        }}
        onReset={() => {
          setFontFamily('Inter');
          setColorScheme('light');
          setFontScale(1);
          setValue(16);
          setBg('#FFFFFF');
          setFont('Inter');
          closeDisplay();
        }}
        onApply={handleApply}
        backdropComponent={renderBackdrop}
      />

      {/* Floating Action Bar */}
      <Box
        position='absolute'
        alignSelf='center'
        w='40%'
        bottom={40}
        height={60}
        flexDirection='row'
        justifyContent='space-around'
        alignItems='center'
        backgroundColor={colors.surface}
        borderTopColor={colors.separator}
        borderRadius={12}
        zIndex={50}
        style={{
          shadowColor: '#000',
          shadowOpacity: 0.12,
          shadowRadius: 12,
          shadowOffset: { width: 0, height: 4 },
          elevation: 2,
        }}
      >
        <Box
          flexDirection='row'
          justifyContent='center'
          alignItems='center'
          onPress={() => handleChangeSocial('heart')}
        >
          <Box justifyContent='center' alignItems='center' flexDirection='row'>
            <HeartIcon width={30} height={30} />
            <NewsDetailText color={colors.text}>764</NewsDetailText>
          </Box>
        </Box>
        <Box onPress={() => handleChangeSocial('like')}>
          <BookMark1
            width={24}
            height={24}
            // color={social.like ? '#F4AE0F' : colors.text}
            color={'#F4AE0F'}
          />
        </Box>
      </Box>
    </>
  );
};

export default NewsDetailsScreen;
