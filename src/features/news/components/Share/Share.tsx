// src/features/news/components/Share/Share.tsx
import { Ionicons } from '@expo/vector-icons';
import { BottomSheetScrollView } from '@gorhom/bottom-sheet';
import { useTheme } from '@react-navigation/native';
import React from 'react';
import { Image as RNImage, ScrollView as RNScrollView } from 'react-native';

import { Box } from '@/components/common/Layout/Box';
import NewsDetailText from '@/features/news/components/Text/NewsDetailText';

const appIcons = {
  messenger: require('@/assets/images/messenger.png'),
  whatsapp: require('@/assets/images/whatapp.png'),
  twitter: require('@/assets/images/twitter.png'),
  facebook: require('@/assets/images/facebook.png'),
  telegram: require('@/assets/images/telegram.png'),
  snapchat: require('@/assets/images/snapchat.png'),
} as const;

type AppKey = keyof typeof appIcons;

type ShareGridItem =
  | { label: string; imgKey: AppKey }
  | { label: string; ion: keyof typeof Ionicons.glyphMap; tint?: string };

const gridItems: ShareGridItem[] = [
  { label: 'Message', ion: 'chatbubble', tint: '#34C759' },
  { label: 'Mail', ion: 'mail', tint: '#0A84FF' },
  { label: 'Messenger', imgKey: 'messenger' },
  { label: 'Whatsapp', imgKey: 'whatsapp' },
  { label: 'Twitter', imgKey: 'twitter' },
  { label: 'Facebook', imgKey: 'facebook' },
  { label: 'Telegram', imgKey: 'telegram' },
  { label: 'Snapchat', imgKey: 'snapchat' },
];

const people = [
  { name: 'Hugo Collins', badge: appIcons.messenger },
  { name: 'Laura Scott', badge: appIcons.whatsapp },
  { name: 'Anne Frank', badge: appIcons.whatsapp },
  { name: 'Jasper Jacobs', badge: appIcons.messenger },
];

const ShareSection = () => {
  const theme = useTheme();
  const colors = {
    background: theme.colors.background,
    surface: (theme.colors as any).surface,
    text: theme.colors.text,
    textSecondary: (theme.colors as any).textSecondary,
    link: (theme.colors as any).link,
    separator: (theme.colors as any).separator,
  };

  return (
    <BottomSheetScrollView contentContainerStyle={{ padding: 16 }}>
      {/* Preview */}
      <Box
        flexDirection='row'
        alignItems='center'
        bgColor={colors.surface}
        rounded={12}
        p={12}
        mb={12}
      >
        <RNImage
          source={require('@/assets/images/newDetails1.png')}
          style={{ width: 44, height: 44, borderRadius: 8 }}
        />
        <Box flex={1} mx={12}>
          <NewsDetailText numberOfLines={1} fontSize={14} color={colors.text}>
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
          bgColor={colors.background}
        >
          <Ionicons name='close' size={18} color={colors.text} />
        </Box>
      </Box>

      {/* People horizontal */}
      <RNScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingVertical: 12 }}
      >
        {people.map((p, i) => (
          <Box key={`${p.name}-${i}`} alignItems='center' mr={20}>
            <Box position='relative'>
              <Box w={54} h={54} rounded={27} bgColor={colors.separator} />
              <Box
                position='absolute'
                right={-2}
                bottom={-2}
                w={18}
                h={18}
                rounded={9}
                bgColor={colors.background}
                alignItems='center'
                justifyContent='center'
              >
                <RNImage
                  source={p.badge}
                  style={{ width: 14, height: 14, borderRadius: 7 }}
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
      </RNScrollView>

      {/* Apps grid 4 cột */}
      <Box
        flexDirection='row'
        flexWrap='wrap'
        justifyContent='space-between'
        mb={12}
      >
        {gridItems.map(item => (
          <Box
            key={item.label}
            w='25%'
            alignItems='center'
            mb={18}
            onPress={() => {}}
          >
            <Box
              w={64}
              h={64}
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
              {'imgKey' in item ? (
                <RNImage
                  source={appIcons[item.imgKey]}
                  style={{ width: 40, height: 40, borderRadius: 8 }}
                />
              ) : (
                <Ionicons
                  name={item.ion}
                  size={28}
                  color={item.tint ?? colors.text}
                />
              )}
            </Box>
            <NewsDetailText
              fontSize={12}
              align='center'
              color={colors.text}
              style={{ marginTop: 6 }}
            >
              {item.label}
            </NewsDetailText>
          </Box>
        ))}
      </Box>

      {/* Actions */}
      <Box bgColor={colors.surface} rounded={12} overflow='hidden'>
        <Box
          flexDirection='row'
          alignItems='center'
          justifyContent='space-between'
          px={14}
          py={12}
          onPress={() => {}}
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
            bgColor={colors.background}
          >
            <Ionicons name='copy' size={16} color={colors.text} />
          </Box>
        </Box>

        <Box h={1} bgColor={colors.separator} />

        <Box
          flexDirection='row'
          alignItems='center'
          justifyContent='space-between'
          px={14}
          py={12}
          onPress={() => {}}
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
            <Ionicons name='glasses' size={16} color={colors.text} />
          </Box>
        </Box>
      </Box>
    </BottomSheetScrollView>
  );
};

export default ShareSection;
