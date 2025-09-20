import { Box } from '@/components/common/Layout/Box';
import FloatingActionBar from '@/features/news/components/ActionBar/FloatingActionBar';
import NewsDetailDisplaySheet from '@/features/news/components/DisplaySetting/NewsDetailDisplaySheet';
import NewsDetailMenu from '@/features/news/components/Menu/NewsDetailMenu';
import ModalAuthentication from '@/features/news/components/Modal/ModalAuthentication';
import NewsDetailText from '@/features/news/components/Text/NewsDetailText';
import type { UpNextItemType } from '@/features/news/components/UpNextList/UpNextList';
import type { ExploreThemeBg, INews } from '@/features/news/types/type';
import { useNewsDetailZustand } from '@/store/newsDetailZustand';
import { darkTheme, lightTheme } from '@/theme';
import type { FontKey } from '@/types/fonts';
import type { BottomSheetBackdropProps } from '@gorhom/bottom-sheet';
import { BottomSheetBackdrop, BottomSheetModal } from '@gorhom/bottom-sheet';
import { ThemeProvider, useTheme } from '@react-navigation/native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { useTranslation } from 'react-i18next';
import Animated, { FadeInDown, FadeOutDown } from 'react-native-reanimated';

import { Header } from '@/components/common/Header/Header';
import { MoreButton } from '@/components/common/Header/HeaderMoreButton';
import { useAuth } from '@/features/auth/hooks/useAuth';
import { useRecentNews } from '@/features/home/hooks/useRecentNews';
import UpNextList from '@/features/news/components/UpNextList/UpNextList';
import { useDeleteBookmarks } from '@/features/news/hooks/useDeleteBookmarks';
import { useDeleteReactions } from '@/features/news/hooks/useDeleteReactions';
import { useGetNewsDetails } from '@/features/news/hooks/useGetNewsDetails';
import { usePostBookmark } from '@/features/news/hooks/usePostBookmarks';
import { usePostReactions } from '@/features/news/hooks/usePostReactions';
import { UiNews } from '@/features/news/types/api';
import { FontSize } from '@/theme/fonts';
import {
  Alert,
  Image,
  NativeScrollEvent,
  NativeSyntheticEvent,
  Pressable,
  ScrollView,
  Share,
  useWindowDimensions,
} from 'react-native';
import RenderHtml from 'react-native-render-html';

const NewsDetailsScreen = () => {
  const { id } = useLocalSearchParams<{
    id: string;
  }>();

  const { colorScheme, overide } = useNewsDetailZustand();
  const localTheme = useMemo(
    () => (colorScheme === 'dark' ? darkTheme : lightTheme),
    [colorScheme],
  );
  if (overide == false) {
    return <NewsDetailsContent id={id} />;
  }
  return (
    <ThemeProvider value={localTheme}>
      <NewsDetailsContent id={id} />
    </ThemeProvider>
  );
};

type Props = {
  id: string;
};

const NewsDetailsContent = ({ id }: Props) => {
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
    setOveride,
  } = useNewsDetailZustand();
  const { t } = useTranslation('newsdetails');
  // UI controls
  const [value, setValue] = useState(16 * fontScale);
  const [currentValue, setCurrentValue] = useState(value);
  const [bg, setBg] = useState<ExploreThemeBg>(backgroundColor);
  const [font, setFont] = useState<FontKey>(fontFamily);
  const [heartCount, setHeartCount] = useState(764);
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
      timeAgo: 1,
      timeRead: 6,
    },
    {
      id: 'nx-2',
      title: 'The US now considers these cartels and gangs terrorist gro...',
      image: require('@/assets/images/upNext2.png'),
      timeAgo: 11,
      timeRead: 6,
    },
    {
      id: 'nx-3',
      title: 'Barcelona player Mapi León denies ‘touching the private pa...',
      image: require('@/assets/images/upNext3.png'),
      timeAgo: 23,
      timeRead: 6,
    },
  ];
  const { user } = useAuth();

  const displaySheetRef = useRef<BottomSheetModal>(null);

  const [social, setSocial] = useState({
    react: false,
    bookmark: false,
    reactCount: 0,
  });
  // const id = '172220fd-a913-4940-9180-046cec43dc29';
  // const id = '414e40a2-6154-481a-8ccf-d87ed8a7dfd3';

  const dataAddReaction = {
    postId: id,
    type: 'like',
  };

  const { mutate: addBookmark } = usePostBookmark();
  const { mutate: deleteBookmark } = useDeleteBookmarks();
  const { mutate: addReaction } = usePostReactions();
  const { mutate: deleteReaction } = useDeleteReactions();
  const { data: recentNews } = useRecentNews();
  const { data: newsDetailsData } = useGetNewsDetails({
    postId: id,
    userId: user?.id,
  });
  const bookmarkId = newsDetailsData?.data.userBookmark?.id || '';
  // console.log('🚀 ~ NewsDetailsContent ~ bookmarkId:', bookmarkId);
  useEffect(() => {
    if (newsDetailsData?.data) {
      setSocial({
        react: newsDetailsData.data.isReacted || false,
        bookmark: newsDetailsData.data.isBookmarked || false,
        reactCount: newsDetailsData.data.reactionCount || 0,
      });
    }
  }, [newsDetailsData]);

  const handleToggleBookMark = () => {
    if (user?.id !== undefined) {
      if (!social.bookmark) {
        addBookmark(String(id), {
          onSuccess: () => setSocial(prev => ({ ...prev, bookmark: true })),
        });
      } else {
        deleteBookmark(String(bookmarkId), {
          onSuccess: () => setSocial(prev => ({ ...prev, bookmark: false })),
        });
      }
    } else {
      setShowModalLogin(true);
    }
  };

  const handleToggleReactions = () => {
    if (user?.id !== undefined) {
      if (!social.react) {
        addReaction(dataAddReaction, {
          onSuccess: () => setSocial(prev => ({ ...prev, react: true })),
        });
      } else {
        deleteReaction(dataAddReaction, {
          onSuccess: () => setSocial(prev => ({ ...prev, react: false })),
        });
      }
    } else {
      setShowModalLogin(true);
    }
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
    setShowMenu(false);
    displaySheetRef.current?.present();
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
    [colors.palette.greyscale[0]]: 'light', // Trắng → light theme
    [colors.palette.greyscale[900]]: 'dark', // Đen → dark theme
  };
  const themeToColorMap = {
    light: colors.palette.greyscale[0] as ExploreThemeBg,
    dark: colors.palette.greyscale[900] as ExploreThemeBg,
  };

  // hàm setBg yêu cầu type ExploreThemeBg =>  themToColorMap phải trả về ExploreThemBg anh à :<

  const handleApply = () => {
    setOveride(true);
    setFontFamily(font);
    setBackgroundColor(bg);
    setValue(currentValue);
    const selectedTheme = colorToThemeMap[bg];
    if (selectedTheme) {
      setColorScheme(selectedTheme as 'light' | 'dark');
    }

    closeDisplay();
  };

  useEffect(() => {
    setFontScale(value / 16);
  }, [value]);

  const newsData = {
    title: 'News Article',
    url: 'https://example.com',
  };

  const onShare = async () => {
    if (user?.id !== undefined) {
      try {
        const result = await Share.share({
          message: `Check out this news: ${newsData?.title || 'News Article'}`,
          url: newsData?.url || 'https://example.com',
          title: newsData?.title || 'News Article',
        });

        if (result.action === Share.sharedAction) {
          if (result.activityType) {
          } else {
          }
        } else if (result.action === Share.dismissedAction) {
        }
        setShowMenu(false);
      } catch (error: any) {
        Alert.alert('Error', error.message);
      }
    } else {
      setShowModalLogin(true);
    }
  };

  const [showSocial, setShowSocial] = useState(true);
  const scrollRef = useRef(0);
  const lastScrollY = useRef(0);
  const isScrolling = useRef(false);
  const scrollDirection = useRef<'up' | 'down' | null>(null);

  // const handleScroll = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
  //   const scrollY = e.nativeEvent.contentOffset.y;
  //   scrollRef.current = scrollY; // vị trí hiện tại
  // };

  // const handleMomentumEnd = () => {
  //   if (scrollRef.current < 50) {
  //     setShowSocial(true);
  //   } else {
  //     if (scrollRef.current > lastScrollY.current) {
  //       // user kéo xuống
  //       setShowSocial(false);
  //     } else {
  //       // user kéo lên
  //       setShowSocial(true);
  //     }
  //   }
  //   lastScrollY.current = scrollRef.current;
  // };

  const router = useRouter();

  const convertApiToUiNews = (apiData: INews[]): UiNews[] => {
    const data = apiData.map(item => ({
      id: item.id,
      title: item.content,
      image: item.imageUrl,
      timeAgo: 1, // fix cứng
      timeRead: 6, // fix cứng
    }));

    return data.slice(0, 3);
  };

  const upNextData = convertApiToUiNews(recentNews || []);

  const handleScrollBeginDrag = () => {
    isScrolling.current = true;
  };

  const handleScroll = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    if (!isScrolling.current) return;

    const scrollY = e.nativeEvent.contentOffset.y;
    const currentScrollY = scrollRef.current;

    // Chỉ xử lý khi đang scroll và có sự thay đổi đáng kể
    if (Math.abs(scrollY - currentScrollY) > 5) {
      if (scrollY > currentScrollY) {
        scrollDirection.current = 'down';
      } else {
        scrollDirection.current = 'up';
      }
      scrollRef.current = scrollY;
    }
  };

  const handleScrollEndDrag = () => {
    isScrolling.current = false;
    handleScrollLogic();
  };

  const handleMomentumScrollEnd = () => {
    isScrolling.current = false;
    handleScrollLogic();
  };

  const handleScrollLogic = () => {
    const currentScrollY = scrollRef.current;

    // Nếu ở đầu trang (scrollY < 50), luôn hiện social bar
    if (currentScrollY < 50) {
      setShowSocial(true);
      lastScrollY.current = currentScrollY;
      return;
    }

    // Chỉ ẩn/hiện khi có sự thay đổi hướng scroll rõ ràng
    if (
      scrollDirection.current === 'down' &&
      currentScrollY > lastScrollY.current + 20
    ) {
      setShowSocial(false);
    } else if (
      scrollDirection.current === 'up' &&
      currentScrollY < lastScrollY.current - 20
    ) {
      setShowSocial(true);
    }

    lastScrollY.current = currentScrollY;
  };

  return (
    <Box flex={1}>
      <Box backgroundColor={colors.backgroundNews}>
        {/* <Box backgroundColor={'red'}> */}
        <Header
          title={t('newsDetails')}
          showBackButton={true}
          showMore={true}
          rightComponent={<MoreButton onPressIn={handleShowMenu} />}
        />
      </Box>
      {showMenu && (
        <>
          {/* Backdrop bắt click ra ngoài */}
          <Pressable
            style={{
              position: 'absolute',
              top: 0,
              right: 0,
              bottom: 0,
              left: 0,
              zIndex: 1000,
            }}
            onPress={() => setShowMenu(false)}
          />

          {/* Menu */}
          <Box position='absolute' top={0} right={0} zIndex={1001}>
            <NewsDetailMenu
              visible
              top={menuPosition.y}
              onClose={() => setShowMenu(false)}
              onShare={onShare}
              onShowDisplay={handleShowDisplay}
              onShowReport={handleShowReport}
            />
          </Box>
        </>
      )}
      <ScrollView
        style={{ flex: 1, backgroundColor: colors.backgroundNews }}
        contentInsetAdjustmentBehavior='never'
        onScrollBeginDrag={handleScrollBeginDrag}
        onScroll={handleScroll}
        scrollEventThrottle={16}
        onScrollEndDrag={handleScrollEndDrag}
        onMomentumScrollEnd={handleMomentumScrollEnd}
      >
        <Box
          bgColor={colors.backgroundNews}
          w='100%'
          h='100%'
          px={24}
          py={20}
          position='relative'
        >
          {/* Content */}
          <Box>
            <Box marginBottom={24}>
              <Image
                source={{ uri: newsDetailsData?.data?.imageUrl }}
                style={{ width: '100%', height: 224, borderRadius: 16 }}
                resizeMode='cover'
              />
            </Box>

            <Box mb={16}>
              <Box mb={8}>
                <Box flexDirection='row' alignItems='center' mb={10}>
                  <Image
                    source={require('@/assets/images/iconNews.png')}
                    // source={
                    //   newsDetailsData?.data?.sourceUrl
                    //     ? { uri: newsDetailsData.data.sourceUrl }
                    //     : require('@/assets/images/iconNews.png')
                    // }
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
                      fontSize={FontSize.LARGE}
                      fontWeight='bold'
                      color={colors.text}
                    >
                      {newsDetailsData?.data?.source || ''}
                    </NewsDetailText>
                  </Box>
                </Box>
                <Box>
                  <NewsDetailText
                    fontSize={FontSize.HEADING}
                    fontWeight='bold'
                    color={colors.text}
                  >
                    Missing title
                  </NewsDetailText>
                </Box>
              </Box>
            </Box>
          </Box>

          <Box mb={16}>
            <RenderHtml
              contentWidth={width}
              source={{ html: newsDetailsData?.data.content || htmlContent }}
              defaultTextProps={{ selectable: true }}
              tagsStyles={{
                p: {
                  color: colors.textSecondary,
                  fontSize: FontSize.LARGE * fontScale,
                  fontFamily: font,
                  lineHeight: FontSize.LARGE * fontScale * 1.5,
                  marginBottom: 16,
                  marginTop: 0,
                  padding: 0,
                },
                a: {
                  color: colors.link,
                  textDecorationLine: 'underline',
                },
              }}
              baseStyle={{
                fontSize: FontSize.LARGE * fontScale,
                lineHeight: 16 * fontScale * 1.5,
                color: colors.textSecondary,
              }}
            />
          </Box>

          {/* List Post */}
          <Box>
            <NewsDetailText
              fontSize={FontSize.LARGE}
              fontWeight='bold'
              color={colors.text}
            >
              {t('upNext')}
            </NewsDetailText>
            <Box w='100%' mt={16}>
              <UpNextList items={upNextData} />
            </Box>
          </Box>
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
          setBg(themeToColorMap[colorScheme] as ExploreThemeBg);
        }}
        onReset={() => {
          setOveride(true);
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
      {showSocial && (
        <Animated.View entering={FadeInDown} exiting={FadeOutDown}>
          <FloatingActionBar
            onHeartPress={() => handleToggleReactions()}
            onBookmarkPress={() => handleToggleBookMark()}
            // heartCount={likeData?.data.count}
            heartCount={social.reactCount || 0}
            isLiked={social.react}
            isBookmarked={social.bookmark}
          />
        </Animated.View>
      )}
    </Box>
  );
};

export default NewsDetailsScreen;
