// app/(tabs)/home/news/[id].tsx
import Button from '@/components/common/Button';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import ListBackground from '@/features/news/components/DisplaySetting/ListBackground';
import ListFont from '@/features/news/components/DisplaySetting/ListFont';
import NewsDetailText from '@/features/news/components/Text/NewsDetailText';
import type { UpNextItemType } from '@/features/news/components/UpNextList/UpNextList';
import UpNextList from '@/features/news/components/UpNextList/UpNextList';
import { useNewsDetailZustand } from '@/store/newsDetailZustand';
import { darkTheme, lightTheme } from '@/theme';
import type { FontKey } from '@/types/fonts';
import { Ionicons } from '@expo/vector-icons';
import type { BottomSheetBackdropProps } from '@gorhom/bottom-sheet';
import {
  BottomSheetBackdrop,
  BottomSheetModal,
  BottomSheetScrollView,
} from '@gorhom/bottom-sheet';
import Slider from '@react-native-community/slider';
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

  const theme = useTheme();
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

  const colors = {
    background: theme.colors.background,
    surface: theme.colors.surface,
    text: theme.colors.text,
    textSecondary: theme.colors.textSecondary,
    link: theme.colors.link,
    separator: theme.colors.separator,
    overlay: theme.colors.overlay,
  };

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
  const displaySnapPoints = useMemo(() => ['65%'], []);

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
              <Ionicons
                name='arrow-back'
                size={24}
                color={colors.text}
                fontWeight='bold'
              />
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
              <Ionicons
                name='apps'
                size={24}
                color={colors.text}
                fontWeight='bold'
              />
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

          {/* Menu popup */}
          {showMenu && (
            <>
              <Box
                position='absolute'
                top={0}
                right={0}
                left={0}
                bottom={0}
                onPress={() => setShowMenu(false)}
                backgroundColor='transparent'
              />

              <Box
                position='absolute'
                top={menuPosition.y}
                right={24}
                w={150}
                bgColor={colors.surface}
                borderRadius={12}
                p={12}
                zIndex={200}
                style={{
                  shadowColor: '#000',
                  shadowOpacity: 0.12,
                  shadowRadius: 12,
                  shadowOffset: { width: 0, height: 8 },
                  elevation: 8,
                }}
              >
                <Box
                  onPress={onShare}
                  // onPress={handleShowShare}
                  flexDirection='row'
                  alignItems='center'
                  gap={8}
                  py={8}
                  hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                >
                  <Ionicons
                    name='share-outline'
                    size={20}
                    color={colors.text}
                  />
                  <NewsDetailText fontSize={16} color={colors.text}>
                    {t('share')}
                  </NewsDetailText>
                </Box>

                <Box h={1} bgColor={colors.separator} my={4} />

                <Box
                  onPress={handleShowDisplay}
                  flexDirection='row'
                  alignItems='center'
                  gap={8}
                  py={8}
                  hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                >
                  <Ionicons
                    name='color-palette-outline'
                    size={20}
                    color={colors.text}
                  />
                  <NewsDetailText fontSize={16} color={colors.text}>
                    {t('display')}
                  </NewsDetailText>
                </Box>

                <Box h={1} bgColor={colors.separator} my={4} />

                <Box
                  onPress={handleShowReport}
                  flexDirection='row'
                  alignItems='center'
                  gap={8}
                  py={8}
                  hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                >
                  <Ionicons name='close' size={20} color={colors.text} />
                  <NewsDetailText fontSize={16} color={colors.text}>
                    {t('report')}
                  </NewsDetailText>
                </Box>
              </Box>
            </>
          )}
        </Box>
      </ScrollView>

      {/* Modal Login */}
      {showModalLogin && (
        <>
          <Box
            position='absolute'
            top={0}
            right={0}
            bottom={0}
            left={0}
            backgroundColor={colors.overlay}
            zIndex={100}
            onPress={() => setShowModalLogin(false)}
          />

          <Box
            position='absolute'
            top={0}
            right={0}
            bottom={0}
            left={0}
            zIndex={200}
            alignItems='center'
            justifyContent='center'
            pointerEvents='box-none'
          >
            <Box
              padding={24}
              borderRadius={16}
              backgroundColor={colors.surface}
              w={300}
              minH={220}
              gap={12}
              justifyContent='center'
              alignItems='center'
            >
              <NewsDetailText
                fontSize={20}
                fontWeight='bold'
                align='center'
                color={colors.text}
              >
                {t('unlockMore')}
              </NewsDetailText>
              <NewsDetailText
                color={colors.textSecondary}
                fontSize={16}
                align='center'
              >
                {t('toAccessThis')}
              </NewsDetailText>

              <Box w='100%' mt={8} gap={12}>
                <Button text={t('signIn')} />
                <Button
                  variant='secondary'
                  text={t('mayBeLater')}
                  onPress={() => setShowModalLogin(false)}
                />
              </Box>
            </Box>
          </Box>
        </>
      )}

      {/* BottomSheet Display */}
      <BottomSheetModal
        ref={displaySheetRef}
        snapPoints={displaySnapPoints}
        enablePanDownToClose
        enableOverDrag={false}
        backdropComponent={renderBackdrop}
        enableHandlePanningGesture={true}
        enableContentPanningGesture={false}
        onDismiss={() => {
          setFont(fontFamily);
          setBg(themeToColorMap[colorScheme]);
        }}
        style={{ zIndex: 1000 }}
        backgroundStyle={{ backgroundColor: colors.background }}
        handleIndicatorStyle={{ backgroundColor: colors.separator }}
      >
        <BottomSheetScrollView contentContainerStyle={{ padding: 24, gap: 24 }}>
          <Box alignItems='center'>
            <NewsDetailText fontSize={25} fontWeight='bold' color={colors.text}>
              {t('displaySettings')}
            </NewsDetailText>
          </Box>

          <Box>
            <NewsDetailText fontSize={16} fontWeight='bold' color={colors.text}>
              {t('font')}
            </NewsDetailText>
            <ListFont value={font} onChange={setFont} />
          </Box>

          <Box>
            <NewsDetailText fontSize={16} fontWeight='bold' color={colors.text}>
              {t('font')}
            </NewsDetailText>
            <Slider
              style={{ width: '100%', height: 40 }}
              minimumValue={min}
              maximumValue={max}
              step={1}
              value={value}
              minimumTrackTintColor='#56CBF5'
              maximumTrackTintColor='#E5E5E5'
              thumbTintColor='#56CBF5'
              onSlidingComplete={setCurrentValue}
            />
          </Box>

          <Box>
            <NewsDetailText fontSize={16} fontWeight='bold' color={colors.text}>
              {t('backgroundColor')}
            </NewsDetailText>
            <ListBackground value={bg} onChange={setBg} />
          </Box>

          <Box flexDirection='row' gap={16} h={48}>
            <Box flex={1}>
              <Button
                text={t('reset')}
                variant='secondary'
                onPress={() => {
                  setFontFamily('Inter');
                  setColorScheme('light');
                  setFontScale(1);
                  setBackgroundColor('#FFFFFF'); // ← Reset background color
                  setValue(16);
                  setBg('#FFFFFF');
                  setFont('Inter');
                  closeDisplay();
                }}
              />
            </Box>
            <Box flex={1}>
              <Button
                text={t('apply')}
                variant='primary'
                onPress={handleApply}
              />
            </Box>
          </Box>
        </BottomSheetScrollView>
      </BottomSheetModal>

      {/* <BottomSheetModal
        ref={shareSheetRef}
        snapPoints={shareSnapPoints}
        enablePanDownToClose
        backdropComponent={renderBackdrop}
        enableHandlePanningGesture={true}
        enableContentPanningGesture={false}
        style={{ zIndex: 1000 }}
        backgroundStyle={{ backgroundColor: colors.surface }}
        handleIndicatorStyle={{ backgroundColor: colors.separator }}
      >
        <BottomSheetScrollView contentContainerStyle={{ padding: 16 }}>
          <Box
            flexDirection='row'
            alignItems='center'
            bgColor={colors.surface}
            rounded={12}
            p={12}
            mb={12}
          >
            <Image
              source={require('@/assets/images/newDetails1.png')}
              style={{ width: 44, height: 44, borderRadius: 8 }}
            />
            <Box flex={1} mx={12}>
              <NewsDetailText
                numberOfLines={1}
                fontSize={14}
                color={colors.text}
              >
                Lewis Hamilton feels ‘invigorated’…
              </NewsDetailText>
              <NewsDetailText
                numberOfLines={1}
                fontSize={12}
                color={colors.textSecondary}
              >
                teasernews.com
              </NewsDetailText>
            </Box>
            <Box
              w={28}
              h={28}
              rounded={14}
              alignItems='center'
              justifyContent='center'
              bgColor={colors.surface}
              onPress={() => shareSheetRef.current?.dismiss()}
            >
              <Ionicons name='close' size={18} color={colors.text} />
            </Box>
          </Box>
          <Box h={1} bgColor={colors.separator} />
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingVertical: 12 }}
          >
            {[
              {
                name: 'Hugo Collins',
                badge: require('@/assets/images/messenger.png'),
              },
              {
                name: 'Laura Scott',
                badge: require('@/assets/images/whatapp.png'),
              },
              {
                name: 'Anne Frank',
                badge: require('@/assets/images/whatapp.png'),
              },
              {
                name: 'Jasper Jacobs',
                badge: require('@/assets/images/messenger.png'),
              },
              {
                name: 'Hugo Collins',
                badge: require('@/assets/images/messenger.png'),
              },
              {
                name: 'Laura Scott',
                badge: require('@/assets/images/whatapp.png'),
              },
              {
                name: 'Anne Frank',
                badge: require('@/assets/images/whatapp.png'),
              },
              {
                name: 'Jasper Jacobs',
                badge: require('@/assets/images/messenger.png'),
              },
            ].map((p, i) => (
              <Box key={`${p.name}-${i}`} alignItems='center' mr={20}>
                <Box position='relative'>
                  <Box w={54} h={54} rounded={27} bgColor={colors.separator}>
                    <Image
                      source={require('@/assets/images/newDetails1.png')}
                      style={{ width: 60, height: 60, borderRadius: 7 }}
                      borderRadius={27}
                    />
                  </Box>
                  <Box
                    position='absolute'
                    right={-10}
                    bottom={-10}
                    w={20}
                    h={20}
                    rounded={5}
                    bgColor={colors.background}
                    alignItems='center'
                    justifyContent='center'
                  >
                    <Image
                      source={p.badge}
                      style={{ width: '100%', height: '100%', borderRadius: 7 }}
                    />
                  </Box>
                </Box>
                <NewsDetailText
                  numberOfLines={1}
                  fontSize={12}
                  color={colors.textSecondary}
                  align='center'
                  style={{ width: 76, marginTop: 6 }}
                >
                  {p.name}
                </NewsDetailText>
              </Box>
            ))}
          </ScrollView>
          <Box h={1} bgColor={colors.separator} />
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingVertical: 12 }}
          >
            {[
              {
                label: 'Messenger',
                img: require('@/assets/images/messenger.png'),
              },
              {
                label: 'Whatsapp',
                img: require('@/assets/images/whatapp.png'),
              },
              {
                label: 'Twitter',
                img: require('@/assets/images/twitter.png'),
              },
              {
                label: 'Facebook',
                img: require('@/assets/images/facebook.png'),
              },
              {
                label: 'Telegram',
                img: require('@/assets/images/telegram.png'),
              },
              {
                label: 'Snapchat',
                img: require('@/assets/images/snapchat.png'),
              },
            ].map((app, i) => (
              <Box
                key={app.label}
                w={60}
                h={60}
                alignItems='center'
                mb={18}
                mr={20}
                onPress={() => {}}
              >
                <Box
                  w='100%'
                  h='100%'
                  rounded={16}
                  bgColor={colors.background}
                  alignItems='center'
                  justifyContent='center'
                  style={{
                    shadowColor: '#000',
                    shadowOpacity: 0.08,
                    shadowRadius: 8,
                    shadowOffset: { width: 0, height: 2 },
                    elevation: 2,
                  }}
                >
                  <Image
                    source={app.img}
                    style={{ width: '100%', height: '100%', borderRadius: 8 }}
                  />
                </Box>
                <NewsDetailText
                  fontSize={12}
                  align='center'
                  color={colors.text}
                  style={{ marginTop: 6 }}
                >
                  {app.label}
                </NewsDetailText>
              </Box>
            ))}
          </ScrollView>
          <Box rounded={12} overflow='hidden'>
            <Box
              flexDirection='row'
              alignItems='center'
              justifyContent='space-between'
              px={14}
              py={12}
              onPress={() => {}}
              mb={10}
              backgroundColor={colors.background}
              borderRadius={8}
            >
              <NewsDetailText fontSize={16} color={colors.text}>
                Copy
              </NewsDetailText>
              <Box
                w={28}
                h={28}
                rounded={6}
                alignItems='center'
                justifyContent='center'
              >
                <Ionicons name='copy-outline' size={20} color={colors.text} />
              </Box>
            </Box>

            <Box
              flexDirection='row'
              alignItems='center'
              justifyContent='space-between'
              px={14}
              py={12}
              onPress={() => {}}
              backgroundColor={colors.background}
              borderRadius={8}
            >
              <NewsDetailText fontSize={16} color={colors.text}>
                Add to readinglist
              </NewsDetailText>
              <Box
                w={28}
                h={28}
                rounded={6}
                alignItems='center'
                justifyContent='center'
                bgColor={colors.background}
              >
                <Ionicons
                  name='glasses-outline'
                  size={20}
                  color={colors.text}
                />
              </Box>
            </Box>
          </Box>
        </BottomSheetScrollView>
      </BottomSheetModal> */}

      {/*  */}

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
          <Ionicons
            name='heart'
            size={24}
            color={social.heart ? 'red' : colors.text}
          />
          <NewsDetailText color={colors.text}>764</NewsDetailText>
        </Box>
        <Box onPress={() => handleChangeSocial('like')}>
          <Ionicons
            name='bookmark'
            size={24}
            color={social.like ? '#F4AE0F' : colors.text}
          />
        </Box>
      </Box>
    </>
  );
};

export default NewsDetailsScreen;
